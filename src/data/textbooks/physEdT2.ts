import type { ExtraSubjectTopic } from '../../types';

export const PHYS_ED_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-phys-ed-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 9,
    title: 'Track, Field & Athletics Rules',
    summary: '400 m Standard Track Geometry, Staggered Lane Starts, Track & Field Event Classification, Officiating Signals & Disqualification Rules (World Athletics).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every Olympic sprint and Inter-House Sports afternoon runs on clean mathematical fairness! Why do outer-lane 400 m runners start noticeably further ahead than Lane 1 runners, and why does just ONE false start now trigger immediate disqualification? **Track & Field Athletics Rules** reveal the geometry, officiating roles, and fair-play codes keeping every race honest.',
    definitions: [
      { term: 'Standard 400 m Athletics Track', meaning: 'Oval outdoor running arena featuring two 84.39 m straightaways joined by two semicircular curves (radius ~36.5 m) measuring 400.00 m along Lane 1 (30 cm outside the inner curb).' },
      { term: 'Staggered Start', meaning: 'Calculated forward starting-line offsets across Lanes 2–8 in curved races (200 m, 400 m, 4×100 m, 4×400 m) compensating for wider outer turning radii so every runner covers identical distance.' },
      { term: 'Breakline', meaning: 'Curved green/white line after the first bend in 800 m and 4×400 m races where athletes may legally cut inward toward Lane 1.' },
      { term: 'Starter & Recall Official', meaning: 'Track official firing the starting gun only after “On your marks → Set” stillness, while the Recall Starter fires again immediately if any athlete breaks early or falls at the gun.' },
      { term: 'Fouling / Lane Infringement', meaning: 'Stepping ON or OVER an inside lane line along a curve (shortening distance!) or stepping past a jump/throw takeoff board edge—resulting in disqualification or invalid trial.' },
    ],
    formulas: [
      { label: 'Full-Lap Stagger Difference (Lane Width w = 1.22 m)', expression: 'Extra Circumference per Lane  =  2 × π × w  ≈  2 × 3.1416 × 1.22 m  ≈  7.67 m (Full Lap; ~7.04 m for Lane 1→2)', notes: 'Half-lap 200 m staggers use roughly half (~3.83 m per lane) so everyone hits the home straight fairly!' },
      { label: 'Finish Line Torso Rule', expression: 'Time Stops When Athlete’s TORSO (NOT Head, Neck, Arms, or Foot!) Crosses Finish Vertical Plane', notes: 'Lean smoothly with your chest rather than flinging hands forward at the tape!' },
    ],
    sections: [
      {
        heading: 'Track Geometry, Staggered Starts & Fair Lane Discipline',
        paragraphs: [
          'Running around a circle with a wider radius adds **$2\\pi \\Delta r$** to every full lap! Because standard lanes measure **1.22 m wide**, running in Lane 8 without a stagger would force that athlete to run over **53 extra metres** in a 400 m race! Therefore, **curved lane events** (200 m, 400 m, 4×100 m, and first leg + bend of 4×400 m) apply mathematically exact **staggered blocks** so every athlete completes exactly 200.00 m or 400.00 m.',
          'Meanwhile, straight events (**100 m, 100/110 m Hurdles**) line all eight blocks along one straight start line. In **800 m**, runners stay strictly inside assigned lanes only around the **first turn** until crossing the **breakline** entering the back straight, where cutting cleanly inward without jostling opponents becomes legal!',
        ],
      },
      {
        heading: 'Classification of Athletics & Officiating Flags',
        paragraphs: [
          'Modern **Athletics** splits cleanly into **Track Events** (sprints, middle distance, long distance, hurdles, relays, race walking), **Field Events** (horizontal jumps: long & triple jump; vertical jumps: high jump & pole vault; throws: shot put, discus, javelin, hammer), and **Combined/Road Events** (Decathlon for men—10 events; Heptathlon for women—7 events; Marathon—42.195 km).',
          'Under current **World Athletics** championship rules, **any confirmed false start** (leaving blocks earlier than **0.100 seconds** after the gun—faster than human ear-to-brain reaction!) brings instant disqualification (red/black card). On the field, judges raise a **White Flag** for a valid fair mark or a **Red Flag** for a foul (foot over plasticine foul board, leaving throwing circle front half, or knocking the crossbar down).',
        ],
      },
    ],
    typesList: [
      { name: 'Track Events', description: 'Races judged strictly by fastest elapsed time or crossing order across the finish line.', example: '100 m, 400 m, 1500 m, 110 m Hurdles, 4×100 m Relay.' },
      { name: 'Field Jumps', description: 'Horizontal distance from takeoff board OR vertical clearance over a raised crossbar.', example: 'Long Jump, Triple Jump, High Jump, Pole Vault.' },
      { name: 'Field Throws', description: 'Propelling regulated implements cleanly inside marked landing sectors without stepping out of circles/runways.', example: 'Shot Put (7.26 kg men / 4 kg women), Discus, Javelin.' },
    ],
    characteristics: [
      'Sprint races (≤400 m) require mandatory crouch starting blocks at championship meets.',
      'Finish order reads the TORSO—diving headfirst or throwing hands out adds zero millisecond advantage.',
      'Reaction time faster than 100 milliseconds (0.100 s) automatically registers as an electronic false start.',
      'Field throwers must exit ONLY through the rear half of the throwing circle after the implement lands.',
    ],
    advantages: [
      'Mathematical staggers guarantee every lane holds an identical 400 m running length.',
      'Clear White/Red judge flags make trackside fairness transparent to both spectators and coaches.',
      'Universal World Athletics rules enable Nigerian schoolboys and girls to qualify directly for Olympic standards.',
    ],
    disadvantages: [
      'Sloppy inner-lane boundary stepping on bends causes heartbreaking automatic disqualifications.',
      'Poorly groomed school sandpits or uneven grass lanes risk twisted ankles during takeoff.',
      'Wrongly disqualifying an athlete without recall electronic verification creates disputes.',
    ],
    table: {
      title: 'Athletics Event Categories, Distance Standards & Foul Rules',
      headers: ['Category', 'Standard Events', 'Primary Measurement', 'Common Disqualification / Foul'],
      rows: [
        ['Sprints', '100 m, 200 m, 400 m', 'Photo-finish torso time (0.01 s)', 'False start (<0.100 s) or stepping onto inside lane line on bend'],
        ['Middle / Long', '800 m, 1500 m, 5000 m, 10,000 m', 'Fastest time; breakline after turn 1 (800 m)', 'Obstructing/pushing rivals or cutting before 800 m breakline'],
        ['Horizontal Jumps', 'Long Jump, Triple Jump', 'Takeoff board front edge → nearest sand mark', 'Toe denting plasticine foul line; walking back through pit'],
        ['Throws', 'Shot Put, Discus, Javelin', 'Inner rim of circle/arc → first landing mark inside sector', 'Stepping atop iron rim or exiting front half before implement lands'],
      ],
    },
    diagram: {
      title: '400 m Track Layout & Lane Stagger Concept',
      ascii:
        '            ┌──────────── 84.39 m Back Straight ────────────┐\n' +
        '          /   Lane 8 Stagger Ahead (Compensates outer arc!)  \\\n' +
        '  (Turn) │   [L1]  L2  L3  L4 ...  [L8 Start!]                 │ (Turn)\n' +
        '          \\                                                   /\n' +
        '            └──────────── 84.39 m Home Straight [FINISH!] ────┘',
      description: 'Oval 400 m track showing two 84.39 m straights joined by curved bends with progressive lane staggers ending on one shared finish line.',
    },
    workedExamples: [
      {
        problem: 'During a 400 m Inter-House final on a track with 1.22 m lanes, an athlete in Lane 4 forgets to stagger and steps 3 paces onto the white line separating Lane 4 from Lane 3 along the top bend, then crosses first. What should the Track Referee rule?',
        steps: [
          'Running on or inside the inner lane line along a curve shortens the athlete’s radius below their staggered fair distance.',
          'Under World Athletics Rule 17.3, any curve-lane infringement (unless pushed by another runner) results in disqualification from that event.',
        ],
        answer: 'Disqualify the Lane 4 runner cleanly for inside-lane infringement on a bend, awarding first place to the highest valid finisher.',
      },
      {
        problem: 'Why is Lane 1 measured 30 cm outward from the raised metal inner curb rather than dead along the steel rim?',
        steps: [
          'No human foot can run flush on top of a raised 5 cm aluminum curb without tripping.',
          'Biomechanical runners naturally plant their inside foot roughly 30 cm clear of the curb (20 cm if painted line only with no curb).',
        ],
        answer: 'Measuring 30 cm out matches the true center-of-mass path taken by a runner hugging Lane 1 cleanly.',
      },
    ],
    keyPoints: [
      'A standard 400 m track pairs two 84.39 m straightaways with two uniform semicircular curves.',
      'Staggered starts equalize outer-lane curve distances mathematically (~7.67 m per full-lap lane at 1.22 m width).',
      'Electronic timing reads torso crossing—NOT outstretched hands or head.',
      'White Flag = clean valid field trial; Red Flag = foul trial.',
      'Exit throwing circles ONLY from the rear half after the implement touches down inside the sector.',
    ],
    topicSummary: 'Track and field rules unify mathematical lane staggers, torso photo-finish judgment, strict foul boundaries, and clear Red/White officiating signals to keep every sprint, jump, and throw fair worldwide.',
    practiceQuestions: [
      { question: 'Why are outer-lane sprinters placed staggered forward in 200 m and 400 m races?', answer: 'Because outer curves have wider turning radii; staggers equalize total distance run by every lane.', explanation: 'Every full lap adds 2π × lane width (~7.67 m) outward.' },
      { question: 'Which exact body part breaks the finish plane officially?', answer: 'The athlete’s torso (chest/trunk), excluding head, neck, arms, or legs.', explanation: 'Encourages smooth forward chest dip at the line.' },
      { question: 'Explain the meaning of White vs. Red officiating flags in Long Jump and Shot Put.', answer: 'White flag = fair valid attempt; Red flag = foul attempt (disallowed mark).', explanation: 'Instant visual verdict before tape measurement.' },
      { question: 'At what point in an 800 m race may athletes leave their assigned lanes?', answer: 'Once they cross the breakline after running the first bend in lane.', explanation: 'Prevents dangerous bunching on turn 1 while allowing strategic pack running.' },
      { question: 'State two ways a Shot Put athlete commits a foul.', answer: 'Touching the top of the stopboard/circle rim with foot, letting the shot drop below the shoulder before pushing, or exiting from the front half of the circle.', explanation: 'Must exit calmly rearward only after implement lands.' },
      { question: 'What reaction time triggers an automatic false-start alarm on pressure starting blocks?', answer: 'Faster than 0.100 seconds (100 milliseconds) after the starting gun.', explanation: 'Human auditory reaction cannot legally fire muscular push faster than 0.100 s.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 10,
    title: 'Track Athletics (Sprints, Hurdles, Relays)',
    summary: 'Crouch Start Mechanics, Drive & Top-Speed Phases, Lead/Trail Leg Hurdling Clearance, Upsweep/Downsweep Baton Passing & 20/30 m Exchange Zones.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Pure blazing track speed demands far more than pumping arms frantically! **Sprints** transform elastic calf and glute recoil into explosive forward thrust; **Hurdles** glide low over obstacles with razor-sharp **lead-leg / trail-leg** rhythm; and **Relays** win or lose Olympic gold inside a tiny **30-metre baton exchange zone** at 35 km/h without dropping a 50-gram aluminum tube!',
    definitions: [
      { term: 'Crouch Start (Bunch / Medium / Elongated)', meaning: 'Starting-block setup for sprints ≤400 m placing both hands behind the line and legs coiled across front/rear blocks for maximum horizontal launch.' },
      { term: 'Drive Phase vs. Upright Max Velocity', meaning: 'Drive phase (0–30 m): leaning body forward ~45° pushing pistons backward; Max Velocity (30–70 m+): tall relaxed upright posture, high knee lift, dorsiflexed “toe-up” foot strikes.' },
      { term: 'Lead Leg & Trail Leg (Hurdling)', meaning: 'Lead leg snaps fast forward over the hurdle slightly bent then straight; Trail leg whips cleanly sideways parallel to the crossbar keeping hips low rather than jumping high!' },
      { term: '30-Metre Relay Exchange Zone', meaning: 'Official passing zone (combining former 10 m acceleration + 20 m passing box under modern World Athletics 4×100 m rules) inside which baton handover MUST complete cleanly.' },
      { term: 'Visual vs. Non-Visual Baton Pass', meaning: 'Non-Visual (Blind): used in 4×100 m where outgoing runner sprints away looking ahead while receiving upsweep/downsweep pass on cue; Visual: used in 4×400 m where tired incoming runners require eye-contact.' },
    ],
    formulas: [
      { label: 'Sprint Speed Equation', expression: 'Running Velocity (m/s)  =  Stride Length (m)  ×  Stride Frequency (steps/s)', notes: 'Over-striding stalls horizontal braking—true speed drives straight UNDER the hips!' },
      { label: 'Why Non-Visual Exchange Wins 4×100 m', expression: 'Team Relay Time  <  Sum of 4 Individual 100 m Times  (Thanks to Flying Baton Velocity!)', notes: 'Baton moves continuously at 10 m/s without slowing down to look backward!' },
    ],
    sections: [
      {
        heading: 'Sprint Mechanics: Blocks, Commands & Relaxation at Top Speed',
        paragraphs: [
          'The Starter directs runners cleanly through three commands: **“On your marks”** (hands shoulder-width behind line, thumbs inward bridging fingers cleanly, feet planted firmly on front/rear pedals, back knee resting on track); **“Set”** (hips lift slightly HIGHER than shoulders, front knee ~90°, rear knee ~120°, eyes fixed downward ~1 m ahead—absolute stillness!); and **Gunshot** (explosive forward push driving low for the first 15–25 m rather than popping straight upright on step two!).',
          'At peak sprint velocity, stiff clenched jaws and hunched shoulders waste oxygen and tighten hamstrings; great sprinters run **fast AND relaxed**—cheeks soft, hands lightly cupped, elbows driving **90°** straight front-to-back without crossing the body midline.',
        ],
      },
      {
        heading: 'Hurdle Rhythm & Precision 4×100 m / 4×400 m Relay Passes',
        paragraphs: [
          'Good hurdlers NEVER jump—they **stride low** over hurdles! After 8 quick takeoff steps from blocks to Hurdle 1 (standard men’s 110 m high hurdles: 1.067 m tall; women’s 100 m: 0.838 m tall), the **lead leg** punches knee-first at the barrier while opposite arm swings forward to counter hip twist, and the **trail leg** snaps horizontally sideways over the rail straight into a rapid three-step sprint rhythm between barriers!',
          'In **4×100 m**, incoming runners carry left-right-left-right hand paths (e.g., Leg 1 right hand → Leg 2 left hand inside curve → Leg 3 right → Leg 4 left!) passing blind inside the **30 m zone** using **Upsweep** (baton placed upward into open inverted V-palm) or **Downsweep** (swept downward into flat upward palm). Dropping the baton allows ONLY the dropper to pick it up safely without blocking rivals; stepping outside the zone triggers automatic disqualification!',
        ],
      },
    ],
    typesList: [
      { name: 'Downsweep Baton Pass', description: 'Outgoing hand reaches back flat palm-up; incoming runner sweeps baton briskly downward into open V.', example: 'Widely favoured in 4×100 m sprints for high-speed target clarity.' },
      { name: 'Upsweep Baton Pass', description: 'Outgoing hand forms open downward V (thumb inward, fingers pointing down); baton drives upward neatly.', example: 'Preserves natural upward arm-swing follow-through.' },
      { name: 'Visual Pass (4×400 m)', description: 'Fatigued 400 m runners turn slightly watching teammate approach and grab baton cleanly.', example: 'Prevents fumbles when lactic acid slows 400 m legs sharply.' },
    ],
    characteristics: [
      'True sprint acceleration starts low ~45° torso angle and lifts gradually over 25–30 metres.',
      'Deliberately kicking down or jumping sideways around hurdles causes automatic disqualification—accidental knockdowns do NOT foul.',
      'In relays, it is the position of the **BATON itself**—not the runners’ feet—that must stay inside the 30 m zone during handover!',
      'Dorsiflexed (“toes pulled up toward shin”) ankles bounce like stiff springs on contact with Mondo tracks.',
    ],
    advantages: [
      'Proper checkmarks before acceleration cut dropped batons and wasted tenths inside relay zones.',
      'Three-step between-hurdle rhythm transforms intimidating barriers into crisp sprinting momentum.',
      'Dynamic A-skip, B-skip, and wicket drills eliminate hamstring pulls common in cold sprints.',
    ],
    disadvantages: [
      'Popping upright straight out of blocks wastes horizontal push and stalls maximum acceleration.',
      'Running flat-footed on heels brakes forward speed and triggers shin splints rapidly.',
      'Standing dead still to receive a relay baton ruins flying momentum and risks collisions.',
    ],
    table: {
      title: 'Sprints, Hurdles & Relays Technical Comparison',
      headers: ['Discipline', 'Key Technical Phase', 'Hand/Foot Cue', 'Disqualification Trigger'],
      rows: [
        ['100 m / 200 m', 'Blocks → Drive → Upright Max', 'Hands behind line; hips > shoulders at “Set”', 'False start (<0.100 s) or stepping onto curve inside line'],
        ['100/110 m Hurdles', '8-step approach + 3-step rhythm', 'Knee punches first; trail leg stays horizontal', 'Trail leg swinging beside barrier or deliberate knockdown'],
        ['4×100 m Relay', 'Non-visual upsweep/downsweep', 'Alternate R→L→R→L hands along inside/outside lane', 'Baton passed OUTSIDE 30 m zone or obstructing rivals'],
        ['4×400 m Relay', 'Visual pass + Breakline cut', 'Lane 1 run after Lap 1 breakline', 'Cut-off interference or dropped baton retrieved by wrong runner'],
      ],
    },
    diagram: {
      title: '30-Metre 4×100 m Relay Checkmark & Exchange Flow',
      ascii:
        '  ──[Checkmark!]────────┬──────────── 30 m Exchange Zone ────────────┬──▶\n' +
        '  Incoming hits mark ─▶ │ Outgoing accelerates blind! ─▶ HANDOVER! ──│──▶ Full Speed!\n' +
        '                        └─ (Wait for "HAND!" call, never look back) ─┘',
      description: 'Precision checkmark spacing enabling outgoing sprinter to reach near-top speed before receiving blind baton cleanly inside the 30 m zone.',
    },
    workedExamples: [
      {
        problem: 'In a school 4×100 m heat, Leg 2 steps out onto the track early and receives the baton cleanly when BOTH his feet stand INSIDE the 30 m zone, even though the incoming teammate’s hand stretched backward just outside the entry triangle. Valid or Foul?',
        steps: [
          'World Athletics rules measure the **position of the BATON**, NOT the athletes’ bodies or feet!',
          'If the baton completed handover while crossing inside the 30 m zone lines (after entering the start boundary and before crossing the end boundary), the pass stands valid; if handover finished BEFORE the baton crossed the start line of the zone, it is a foul!',
        ],
        answer: 'Judge solely on where the **baton itself** changed hands: inside the 30 m lines = VALID; completed outside the entry/exit lines = DISQUALIFIED.',
      },
      {
        problem: 'Four boys run individual 100 m splits of 11.40 s, 11.30 s, 11.50 s, and 11.20 s (sum = 45.40 s), yet their relay team runs 44.10 s cleanly. How is that 1.30 s faster?',
        steps: [
          'In individual 100 m races, all four start from zero velocity out of blocks.',
          'In 4×100 m relay, Legs 2, 3, and 4 receive flying handovers already sprinting near 9–10 m/s, eliminating three stationary block accelerations (~0.4–0.5 s saved per exchange!).',
        ],
        answer: 'Flying non-visual exchanges eliminate three standing starts, routinely saving ~1.0–1.5 seconds over four solo 100 m times.',
      },
    ],
    keyPoints: [
      'Crouch start “Set” elevates hips slightly above shoulders for smooth forward ~45° drive.',
      'Sprint velocity equals Stride Length × Stride Frequency—with foot strikes landing directly underneath hips.',
      'Hurdling relies on low horizontal clearance (lead leg forward, trail leg flat sideways) over a steady 3-step rhythm.',
      'Modern 4×100 m baton handovers must occur inside the 30-metre exchange zone via non-visual upsweep or downsweep.',
      'Alternating Right → Left → Right → Left relay hands lets runners stay smoothly inside curved lanes.',
    ],
    topicSummary: 'Mastering track athletics turns explosive crouch-block starts, tall relaxed sprint mechanics, smooth low hurdle rhythm, and pinpoint non-visual 30 m relay baton exchanges into fast legal times.',
    practiceQuestions: [
      { question: 'Write the exact velocity equation governing sprinting speed.', answer: 'Speed = Stride Length × Stride Frequency.', explanation: 'Increasing frequency without shortening natural elastic stride creates maximum acceleration.' },
      { question: 'Distinguish between Upsweep and Downsweep baton passes.', answer: 'Upsweep drives the baton upward into an inverted-V downward palm; Downsweep pushes the baton downward onto an open palm facing up.', explanation: 'Both let the outgoing sprinter keep eyes fixed forward.' },
      { question: 'Why is the 4×100 m relay pass non-visual while 4×400 m uses a visual pass?', answer: 'Looking backward slows peak 4×100 m sprint velocity; fatigued 4×400 m runners vary arrival speed sharply so eye contact prevents drops.', explanation: 'Tactical trade-off between speed and fatigue precision.' },
      { question: 'What happens if a relay baton drops cleanly onto the track during an exchange?', answer: 'Only the athlete who dropped it (or the incoming/outgoing responsible without leaving lane/obstructing) may pick it up cleanly—must be inside legal exchange rules without shortening distance.', explanation: 'Wait until safe from tripping opponents before retrieving.' },
      { question: 'Explain the proper roles of the Lead Leg and Trail Leg in clearing hurdles.', answer: 'Lead leg snaps forward over the crossbar smoothly into swift ground contact; trail leg folds knee-out parallel to hurdle rail to snap straight forward for Step 1.', explanation: 'Minimizes airtime so sprinting resumes instantly.' },
      { question: 'How wide and how long is the modern 4×100 m relay exchange zone?', answer: '30 metres long across each 1.22 m wide running lane.', explanation: 'World Athletics merged the former 10 m fly zone + 20 m passing box into one unified 30 m exchange zone.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 11,
    title: 'Field Athletics (Jumps & Throws)',
    summary: 'Biomechanics of Long Jump (Hang/Hitch-Kick), Triple Jump (Hop-Step-Jump), Fosbury Flop High Jump, Shot Put Glide/Spin & Javelin/Discus Sector Safety.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Throwing a heavy steel shot or flying backwards headfirst over a two-metre crossbar looks pure magic—yet every **Field Event** obeys clear **projectile physics**! Whether locking your ankle at **18°–22° takeoff** in Long Jump or launching a **40°–42° optimal release angle** in Shot Put, smart technique effortlessly outperforms raw brute strength.',
    definitions: [
      { term: 'Long Jump Phases (4)', meaning: 'Approach Run (maximal controllable speed) → Takeoff (penultimate dip + explosive vertical-forward push off board) → Flight (Sail, Hang, or Hitch-Kick) → Landing (feet extended forward, hips folding past heels!).' },
      { term: 'Triple Jump Sequence', meaning: 'Three continuous linked phases off the takeoff board: **Hop** (takeoff and land on SAME leg) → **Step** (switch onto OPPOSITE leg) → **Jump** (land on BOTH feet cleanly in sandpit!).' },
      { term: 'Fosbury Flop (High Jump)', meaning: 'Dominant modern vertical clearance technique where the jumper runs a J-shaped curve, takes off from the outside foot, and arches backwards shoulder-first over the bar.' },
      { term: 'Optimal Release Angle (Throws)', meaning: 'Ideal launch inclination balancing horizontal reach and vertical hang time (~40°–42° for Shot Put from shoulder height; ~34°–38° for Discus/Javelin aerodynamic lift).' },
      { term: 'Landing Sector & Plasticine Foul Board', meaning: '34.92° (Shot/Discus) or ~29° (Javelin) fan-shaped safe landing zone; in horizontal jumps, the soft clay plasticine strip beside the takeoff board detects tiny toe fouls.' },
    ],
    formulas: [
      { label: 'Triple Jump Foot Cadence', expression: 'SAME (Left)  ──[HOP]──▶  SAME (Left)  ──[STEP]──▶  OPPOSITE (Right)  ──[JUMP]──▶  BOTH FEET in Sand!', notes: 'Touching the inactive foot on grass (“scraping”) during Hop or Step triggers a Red Flag foul!' },
      { label: 'Projectile Range Pillars', expression: 'Throw Distance  =  f (Release Speed²,  Release Height,  Release Angle ≈ 35°–42°)', notes: 'Speed at release squares range—explosive hip rotation beats stiff heavy arm muscles every time!' },
    ],
    sections: [
      {
        heading: 'Horizontal & Vertical Jumps: Turning Speed into Flight',
        paragraphs: [
          'Champions win **Long Jump** on the **runway and last two steps**, NOT by stretching arms wildly mid-air! The jumper builds crisp controllable sprint speed, lowers hips subtly on the penultimate stride (**penultimate step**), plants the takeoff foot flat underneath centre of mass, and drives the free knee upward into **Sail** (beginners), **Hang** (extended chest stopping forward rotation), or **Hitch-Kick** (mid-air cycling legs!). Upon sand landing, driving heels forward while sweeping arms down prevents falling backward onto hands—because officials measure from the **closest sand mark**, even a trailing buttock or hand!',
          'In **High Jump**, older Straddle and Scissor kicks gave way almost universally to **Dick Fosbury’s J-Curve Backwards Flop**: running an accelerating curve tilts the body inward naturally so driving the inside knee up spins the jumper smoothly onto their upper shoulders over the bar onto thick foam crash mats!',
        ],
      },
      {
        heading: 'Throws Biomechanics: Ground-Up Kinetic Chain & Safety Rules',
        paragraphs: [
          'All throws build power from the **ground upward** through a kinetic whip: **Legs push → Hips snap around → Chest twists open → Arm/Wrist flicks last!** In **Shot Put** (7.26 kg men / 4.00 kg women), the metal sphere sits pressed strictly **against the neck below the jaw**—pulling the shot behind the shoulder like a baseball pitcher is an illegal **throw** foul! Both **O’Brien linear glide** and modern **rotational spin** launch over the front stopboard cleanly.',
          '**Javelin** flights require sharp **grip alignment** (American, Finnish, or V-grip), smooth 5-step crossover rhythm, blocking the front left brace leg like a pole-vaulter, and sticking the metal tip **first** cleanly inside the 29° grass sector—whereas **Discus** spins out cleanly off the index finger edge like a flat aerodynamic wing!',
        ],
      },
    ],
    typesList: [
      { name: 'Long & Triple Jump Flight Styles', description: 'Sail (tucked knees), Hang (arched chest counter-rotation), Hitch-Kick (mid-air running strides).', example: 'Hitch-kick preserves upright balance on huge 8-metre elite jumps.' },
      { name: 'High Jump Techniques', description: 'Scissors (school foam-free basics), Straddle, and Fosbury Flop (curved run + back clearance).', example: 'Fosbury Flop lowers centre of gravity right UNDER the bar while arching!' },
      { name: 'Shot Put Styles (Glide vs. Spin)', description: 'Linear backward hop-push (O’Brien Glide) vs. 1½-turn rotational spin inside the 2.135 m circle.', example: 'Both obey the strict neck-touch rule and rear-exit protocol.' },
    ],
    characteristics: [
      'Takeoff angles in Long Jump stay low (~18°–22°) because preserving horizontal approach speed beats high slow leaps.',
      'In High Jump, jumpers MUST take off strictly from ONE foot—never a two-foot springboard leap!',
      'Triple jump rhythm goes Left–Left–Right–Both (or Right–Right–Left–Both) cleanly.',
      'Safety comes FIRST in field throws: athletes NEVER pick up throws or turn backs while a sector thrower holds an implement!',
    ],
    advantages: [
      'Proper ground-up hip-to-shoulder rotation maximizes throw distance without wrenching elbows or backs.',
      'Consistent checkmark measurement along runways eliminates looking down at the takeoff board (which ruins posture!).',
      'Javelin front-leg bracing converts horizontal run-up momentum into towering flight speed.',
    ],
    disadvantages: [
      'Looking down while hunting the takeoff board drops sprint speed and kills takeoff height.',
      'Putting the shot with a dropped elbow causes painful shoulder/elbow tendinitis and instant Red Flag.',
      'Careless javelin retrieval or walking across discus sectors causes catastrophic penetrating trauma.',
    ],
    table: {
      title: 'Field Events Technical Standards & Measurement Reference',
      headers: ['Event', 'Key Phase Sequence', 'Measured From → To', 'Top Foul / Safety Rule'],
      rows: [
        ['Long Jump', 'Run → Takeoff → Flight → Sand Slide', 'Front edge of board → nearest sand break', 'Foot indenting plasticine foul strip'],
        ['Triple Jump', 'Hop (Same) → Step (Other) → Jump (Both)', 'Board front edge → nearest sand break', 'Dragging inactive foot (“sleeping/scraping”)'],
        ['High Jump', 'J-Approach → 1-Foot Plant → Back Arch', 'Top edge of lowest cleared crossbar height', 'Knocking bar off pegs OR 2-foot takeoff'],
        ['Shot Put', 'Preparation → Glide/Spin → Delivery → Reverse', 'Inner stopboard rim → nearest crater edge', 'Dropping shot away from neck; front circle exit'],
        ['Javelin', 'Approach → Crossover → Block & Whip', 'Inner throwing arc → metal tip landing mark', 'Flat belly landing (tip MUST hit/mark first!)'],
      ],
    },
    diagram: {
      title: 'Triple Jump Foot Pattern & Fosbury J-Curve',
      ascii:
        '  TRIPLE JUMP:  [Board: L] ──HOP──▶ [L] ──STEP──▶ [R] ──JUMP──▶ [BOTH in Sand]\n\n' +
        '  HIGH JUMP (Fosbury J-Curve):\n' +
        '         Run straight ──╮\n' +
        '                         ╰─Curve!──▶ [1-Foot Plant] ──(Back over Bar)──▶ [Mat!]',
      description: 'Footfall rhythm for Triple Jump alongside the J-shaped curved run enabling backwards Fosbury Flop bar clearance.',
    },
    workedExamples: [
      {
        problem: 'A Long Jumper flies 6.45 m with her heels, cleanly clear of all foul marks, yet leans backward so her left palm touches the sand behind her at 5.98 m as she stands up. What official mark goes onto the scorecard?',
        steps: [
          'Long Jump measures from the front takeoff board line straight back to the **nearest impression in the sandpit** made by ANY part of the body (including hands, shorts, or back)—even on walking exit if stepping backward!',
          'Her left palm break at 5.98 m sits closer to the board than her 6.45 m heel marks.',
        ],
        answer: '5.98 m! Always thrust arms forward and collapse knees smoothly sideways out the front of the pit rather than touching hands behind.',
      },
      {
        problem: 'During a school Javelin competition, an athlete throws 44 metres inside the 29° sector, and the tail end hits the turf slightly BEFORE the metal point leaves a shallow scratch. Fair throw or foul?',
        steps: [
          'World Athletics Rule 38 requires the metal head/tip of the javelin to strike the ground **before any other part** of the shaft.',
          'A flat tail-first or belly landing inside the sector automatically draws a Red Flag foul.',
        ],
        answer: 'Red Flag FOUL—the metal point must contact the turf ahead of the shaft.',
      },
    ],
    keyPoints: [
      'Long Jump preserves horizontal runway speed with an ~18°–22° takeoff and forward-collapsing sand landing.',
      'Triple Jump demands strict Hop (same leg) → Step (other leg) → Jump (both feet) balance.',
      'High Jump permits ONLY a one-foot takeoff; the Fosbury Flop arches shoulders backward over the bar.',
      'All field throws generate force via a legs-hips-chest-arm kinetic chain rather than arm muscle alone.',
      'Keep field throwing sectors strictly clear with zero crossing while implements fly.',
    ],
    topicSummary: 'Field athletics harnesses projectile geometry, J-curved approach physics, hop-step-jump elastic transitions, and ground-up rotational chains under rigid circle, board, and sector safety rules.',
    practiceQuestions: [
      { question: 'Name the four standard phases of a Long Jump in exact sequence.', answer: 'Approach run, Takeoff, Flight, and Landing.', explanation: 'Speed built in approach converts into trajectory at takeoff.' },
      { question: 'Write out the exact left/right foot pattern of a valid Triple Jump starting on the Left leg.', answer: 'Left (Takeoff) → Left (Hop) → Right (Step) → Both Feet (Jump landing).', explanation: 'Hop lands same leg; Step switches to opposite leg.' },
      { question: 'Why is the Fosbury Flop superior biomechanically to the old Scissor high jump?', answer: 'Arching backward bends the body around the bar so the centre of gravity actually passes close to or slightly underneath the bar!', explanation: 'Requires less vertical lift to clear the same height.' },
      { question: 'What happens legally if a Shot Put athlete lets the ball drop away from her neck behind the shoulder?', answer: 'It constitutes a throwing foul (Red Flag) because shot put must be pushed strictly from near the chin/neck.', explanation: 'Prevents dangerous baseball-style shoulder tears and keeps event rules pure.' },
      { question: 'Which sand mark determines a Long Jumper’s official distance?', answer: 'The mark closest to the takeoff board made by ANY part of the jumper’s body or limbs inside the pit.', explanation: 'Trailing hands or backward exits cost huge centimetres.' },
      { question: 'State two vital field-safety protocols during Discus and Javelin practice.', answer: 'Never turn your back toward active throwers; carry javelins vertically (never horizontally run-tilted); wait until all implements land before retrieving.', explanation: 'Heavy discs and steel javelin tips cause severe injuries if neglected.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 12,
    title: 'Football Tactics, Laws & Refereeing',
    summary: 'IFAB 17 Laws of the Game, Pitch Dimensions, Offside Law Nuances, Direct vs Indirect Free Kicks, Formations (4-4-2, 4-3-3, 3-5-2) & Referee Signals.',
    readMinutes: 17,
    notes: [],
    introduction:
      'More than half a continent cheers every time the Super Eagles step onto the turf! Yet heated living-room arguments over **Offside calls**, **Handball vs natural silhouette**, and **Direct vs Indirect Free Kicks** arise because fans rarely read the **17 Laws of the Game (IFAB)**. Mastering exact rules alongside tactical formations (**4-4-2**, **4-3-3**, **3-5-2**) turns casual players into disciplined footballers and fair school referees.',
    definitions: [
      { term: 'IFAB Laws of the Game (17 Laws)', meaning: 'Official global rulebook governing association football—spanning Law 1 (Field) through Law 17 (Corner Kick)—under which FIFA and NFF matches operate.' },
      { term: 'Offside Position vs. Offside Offence', meaning: 'Being in the opponent’s half nearer their goal line than BOTH the ball AND the second-last opponent when played by a teammate is merely a *position*; it becomes an *offence* ONLY upon interfering with play, an opponent, or gaining advantage!' },
      { term: 'Direct vs. Indirect Free Kick', meaning: 'Direct FK may score straight into opponent’s net (e.g., tripping, pushing, deliberate handball); Indirect FK (referee raises ONE arm vertically!) requires touching a second player before crossing goal.' },
      { term: 'Caution (Yellow Card) vs. Sending-Off (Red Card)', meaning: 'Yellow warns unsporting behaviour, dissent, persistent fouls, or delaying restart; Red expels a player permanently (two yellows, violent conduct, denying obvious goal-scoring opportunity—DOGSO).' },
      { term: 'Tactical Formation', meaning: 'Organized outfield alignment of 10 outfielders + 1 goalkeeper—such as 4-4-2, 4-3-3, or 3-5-2—balancing defensive compactness and attacking width.' },
    ],
    formulas: [
      { label: 'No-Offside Three Safe Restarts', expression: 'Goal Kick  ·  Throw-In  ·  Corner Kick   =   IMPOSSIBLE to Be Offside Directly!', notes: 'Attackers can stand right beside the goalkeeper on a throw-in—zero offside flag!' },
      { label: '11-Player Formation Sum Rule', expression: 'Goalkeeper (1)  +  Defenders + Midfielders + Forwards  =  11 Players Total!', notes: 'Classic 4-4-2 = 4 Defenders + 4 Midfielders + 2 Strikers (+ 1 GK).' },
    ],
    sections: [
      {
        heading: 'Mastering Law 11 (Offside), Law 12 (Fouls) & Restart Signals',
        paragraphs: [
          'The **Offside Law (Law 11)** remains football’s cleverest tactical rule: an attacker is ONLY in an **offside position** if ANY scoring body part (head, torso, or feet—**NEVER hands or arms!**) lies inside the opponents’ half, ahead of the ball, AND ahead of the **second-last opponent** (usually the last outfield defender, since the goalkeeper is typically the deepest opponent!) at the exact millisecond a teammate touches/passes the ball. Critically, no offside offence can occur on a **throw-in, corner kick, or goal kick**, or when receiving a deliberate play from a defender (not a panicked deflection)!',
          '**Law 12 (Fouls & Misconduct)** separates careless/reckless **Direct Free Kick fouls** (kicking, tripping, pushing, holding, spitting, deliberate handball inside box = **Penalty Kick!**) from **Indirect Free Kick fouls** (dangerous high kick without contact, impeding without contact, goalkeeper handling a teammate’s deliberate foot back-pass or holding ball too long).',
        ],
      },
      {
        heading: 'Core Football Systems: 4-4-2, 4-3-3 & 3-5-2 Tactical Trade-Offs',
        paragraphs: [
          'In **4-4-2**, two balanced banks of four defend compactly side-to-side while twin strikers link quick counterattacks—ideal for school teams seeking crisp positional discipline, though three-man central midfields can outnumber its two central midfielders! **4-3-3** packs three agile midfielders (one holding destroyer + two creative #8s) feeding wide wingers who stretch opponent fullbacks relentlessly.',
          '**3-5-2** fields three central defenders plus soaring wingbacks who cover entire touchlines up and down—dominating midfield possession with five players while demanding elite stamina from both wingbacks!',
        ],
      },
    ],
    typesList: [
      { name: '4-4-2 Formation', description: '4 defenders, 4 midfielders, 2 strikers—clean two-bank defensive discipline + twin strike partners.', example: 'Classic disciplined counter-attacking school setup.' },
      { name: '4-3-3 Formation', description: '4 defenders, 3 central midfielders, 2 wide wingers + 1 central striker.', example: 'Dominates high pressing and wide wing 1v1 isolation.' },
      { name: '3-5-2 Formation', description: '3 centre-backs, 2 energetic wingbacks, 3 central midfielders, 2 forwards.', example: 'Outnumbers 2-man midfields cleanly during possession buildup.' },
    ],
    characteristics: [
      'A standard adult pitch measures 90–120 m long by 45–90 m wide (100–110 × 64–75 m international); goals sit 7.32 m wide × 2.44 m high.',
      'Penalty spot sits 11 m (12 yards) straight ahead of the goal midpoint; defenders stay ≥9.15 m (10 yards) back on free kicks.',
      'Offside checks hands/arms OUT—only head, body, and feet count toward offside lines.',
      'A goalkeeper touching a teammate’s deliberate pass-back with hands concedes an Indirect Free Kick right from the spot (or 6-yard box line)!',
    ],
    advantages: [
      'Understanding offside traps trains coordinated defensive stepping up rather than chaotic ball-watching.',
      'Fair referee signals (arm straight up for Indirect FK; pointing firmly to spot for Penalty) calm match tempers immediately.',
      'Choosing 4-4-2 vs 4-3-3 matches squad stamina and wing pace smartly.',
    ],
    disadvantages: [
      'Mistakenly raising flags on throw-ins or own-half runs ruins clean legal breakaways.',
      'Overcommitting wingbacks in 3-5-2 without covering midfielders leaves dangerous three-against-three counter gaps.',
      'Reckless two-footed sliding tackles cause severe ankle fractures and instant Red Cards.',
    ],
    table: {
      title: 'Referee Restarts, Signals & Key Law 11/12 Distinctions',
      headers: ['Decision', 'Triggering Action', 'Referee Arm Signal', 'Can Score Directly?'],
      rows: [
        ['Direct Free Kick', 'Tripping, pushing, holding, deliberate handball outside box', 'One arm horizontal toward attacking goal', 'YES (straight into opponent goal)'],
        ['Indirect Free Kick', 'High boot, GK back-pass handle, obstruction without contact', 'One arm held STRAIGHT UP overhead until second touch', 'NO (must touch another player first!)'],
        ['Penalty Kick', 'Direct-FK foul committed by defender inside own penalty area', 'Points firmly straight down at the 11 m penalty spot', 'YES (1v1 vs GK on goal line)'],
        ['Offside Offence', 'Interfering ahead of ball & 2nd-last opponent in opp. half', 'Assistant horizontal flag; Ref Indirect FK arm up', 'NO (restarts via Indirect FK to defenders)'],
      ],
    },
    diagram: {
      title: 'Offside Line & Standard Tactical Alignment',
      ascii:
        '  [GOAL]  GK   D1  D2  D3(2nd-last!) │◄── OFFSIDE LINE!     [Opp. Halfway Line]\n' +
        '                          │        [Attacker A] ✗ OFFSIDE if played now!\n' +
        '           [Attacker B] ✓ ONSIDE (Behind 2nd-last defender D3)',
      description: 'Schematic showing the second-last opponent boundary (with goalkeeper deepest) dividing onside Attacker B from offside Attacker A.',
    },
    workedExamples: [
      {
        problem: 'During a chaotic corner kick, a quick-thinking forward lingers 2 metres past EVERY defender right beside the goalkeeper as his teammate whips a long low throw-in straight to his feet, and he scores! Valid goal or offside?',
        steps: [
          'Check Law 11 exceptions: players CANNOT be called offside directly from a **Throw-In**, **Corner Kick**, or **Goal Kick**.',
          'Since the ball arrived directly from a legal Throw-In (with both feet on/behind touchline and hands throwing from behind/over head), offside does not apply!',
        ],
        answer: 'VALID GOAL! No offside offence exists directly from a throw-in, corner kick, or goal kick.',
      },
      {
        problem: 'Under heavy pressure, a defender intentionally passes the ball neatly with his boot back to his own goalkeeper inside the penalty box, and the keeper scoops it up cleanly with both hands. State the exact referee sanction.',
        steps: [
          'Law 12 prohibits a goalkeeper from handling a ball deliberately kicked to him by a teammate.',
          'Sanction: Indirect Free Kick (NOT a Penalty!) awarded to the attacking team right where the keeper handled it (or moved outward onto the 6-yard goal-area line parallel to goal line if handled inside the 6-yard box!).',
        ],
        answer: 'Indirect Free Kick (arm straight up!) to the attacking team from the handling point (or 6-yard line if inside goal area). No card unless breaking an obvious goal.',
      },
    ],
    keyPoints: [
      'IFAB divides football rules into 17 clear Laws—memorizing Law 11 (Offside) and Law 12 (Fouls) transforms match IQ.',
      'No offside occurs in your own half, behind the ball, behind the 2nd-last opponent, or directly on Throw-Ins, Corners, and Goal Kicks.',
      'Direct Free Kick fouls inside the penalty box become Penalty Kicks (11 m); Indirect fouls inside the box remain Indirect Free Kicks.',
      'Referee’s arm straight up overhead signals an Indirect Free Kick requiring a second touch before scoring.',
      '4-4-2 favours compact two-bank balance; 4-3-3 maximizes central midfield + wings; 3-5-2 packs midfield with wingbacks.',
    ],
    topicSummary: 'Football excellence joins tactical team organization (4-4-2, 4-3-3, 3-5-2) with fair mastery of IFAB Laws—especially offside positioning boundaries, restart signals, and Direct vs Indirect foul distinctions.',
    practiceQuestions: [
      { question: 'Name the three restarts directly from which a player CANNOT be penalised for offside.', answer: 'Throw-in, Corner kick, and Goal kick.', explanation: 'Law 11 explicitly exempts these three restarts.' },
      { question: 'Which body parts count when judging an attacker’s offside position?', answer: 'Head, body/torso, and feet/legs—hands and arms NEVER count for offside!', explanation: 'Only parts that can legally score a goal determine offside alignment.' },
      { question: 'How can spectators tell instantly that a referee awarded an Indirect Free Kick rather than Direct?', answer: 'The referee holds one arm straight vertically above their head until the ball touches a second player or goes out.', explanation: 'If kicked straight into net without touching anyone else, a Goal Kick is awarded instead!' },
      { question: 'State the penalty if a defender trips a striker inside the penalty box vs. a goalkeeper picking up a back-pass inside the box.', answer: 'Defender trip = Penalty Kick (Direct foul); Goalkeeper back-pass handle = Indirect Free Kick.', explanation: 'Only Direct-FK fouls convert into Penalties inside the 18-yard box.' },
      { question: 'Give one tactical strength and one vulnerability of the 3-5-2 formation.', answer: 'Strength: dominates central midfield with 5 midfield players; Vulnerability: leaves wide flank spaces exposed if wingbacks fail to sprint back cleanly.', explanation: 'Wingbacks carry huge aerobic demand.' },
      { question: 'State the standard international goal frame width and height.', answer: '7.32 metres (8 yards) wide by 2.44 metres (8 feet) high.', explanation: 'Standardized globally under IFAB Law 1.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 13,
    title: 'Basketball & Handball Rules',
    summary: 'Court Zones, Dribbling/Passing/Shooting Skills, 3/5/8/24-Second Clock Violations in Basketball & Handball 3-Step/Goal-Area (6 m) Rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'High-scoring indoor court action doesn’t wait around lazily! Both **Basketball** (5v5 vertical hoops) and **Team Handball** (7v7 blistering fast-break shots past a 6-metre crease) pack strict anti-stall shot clocks, clean footwork limits (**travelling / 3-step limits**), and exact foul boundaries that reward athletic coordination and relentless defensive hustle.',
    definitions: [
      { term: 'Double Dribble & Travelling (Basketball)', meaning: 'Double Dribble: bouncing the ball with both hands simultaneously OR picking up a live dribble and starting a second bounce; Travelling: moving pivot foot illegally without bouncing the ball.' },
      { term: '24-Second Shot Clock (Basketball)', meaning: 'Maximum time (24 s under FIBA rules) a possessing team has to shoot a field goal hitting the rim—resetting to 14 s on offensive rebounds.' },
      { term: '3-Second / 8-Second / Backcourt Rules', meaning: 'Offensive players cannot camp inside the opponent paint >3 seconds; team must cross half-court within 8 seconds and NEVER return the ball across half-court afterward (Backcourt Violation).' },
      { term: 'Handball 3-Step & 3-Second Limit', meaning: 'Handball player holding the ball may take at most **3 steps** without dribbling and hold possession at most **3 seconds** before passing, bouncing, or shooting.' },
      { term: '6-Metre Goal-Area Crease (Handball)', meaning: 'Solid semicircular 6 m D-zone belonging exclusively to the defending goalkeeper—outfield players may jump OVER the line to shoot ONLY if they release the ball BEFORE landing inside!' },
    ],
    formulas: [
      { label: 'Basketball Scoring Values', expression: 'Free Throw = 1 pt   |   Inside Arc Field Goal = 2 pts   |   Beyond 6.75 m Arc = 3 pts', notes: 'Wait until BOTH feet stand cleanly behind the 3-point arc before jumping to earn 3 points!' },
      { label: 'Handball Triple-Three Rule', expression: 'Max 3 Steps Unbounced  +  Max 3 Seconds Held Stationary  +  Clear Outside 6 m Crease Line', notes: 'Jump-shooting forward INTO the 6 m space is legal PROVIDED the ball leaves fingers mid-air!' },
    ],
    sections: [
      {
        heading: 'Basketball Fundamentals, Violations vs. Personal Fouls',
        paragraphs: [
          'Basketball separates non-contact technical **Violations** (awarding opponents a side/baseline throw-in) cleanly from physical **Personal Fouls** (recorded against a player; **5 fouls** under FIBA ejects a player!). Key skills start with the **triple-threat stance** (ready to pass, dribble, or shoot cleanly), **B.E.E.F. shooting mechanics** (**B**alance, **E**yes on rim, **E**lbow tucked under ball, **F**ollow-through gooseneck!), chest/bounce passes, and wide low defensive slides.',
          'Time limits keep basketball electric: **5 seconds** to inbound or pass under tight pressure, **8 seconds** to advance past half-court, **3 seconds** inside the opponent key/paint, and **24 seconds** on the shot clock! Note **Team Fouls**: once a team reaches 5 fouls in a 10-minute FIBA quarter (**Bonus**), every subsequent non-shooting foul awards opponents 2 free throws automatically.',
        ],
      },
      {
        heading: 'Team Handball: Fast-Break Flow, 6 m Crease & Progressive Punishments',
        paragraphs: [
          'Played between two teams of **7 players** (6 court + 1 goalkeeper) over two 30-minute halves on a **40 × 20 m** court, **Handball** explodes with speed: players bounce with one hand or execute rapid wrist passes, advancing at most **3 steps** before and **3 steps** after a single dribble (**zero double-dribble!**), never kicking the ball below the knee (only the goalkeeper may block shots with feet inside the 6 m zone!).',
          'Defenders stand strictly outside the **6-metre arc**; jumping over the arc by attackers is legal **only if** release precedes landing! Rough fouls earn **Progressive Sanctions**: **Yellow Card** warning → **2-Minute Suspension** (team plays short-handed!) → **Red Card** direct disqualification (after 3 two-minute suspensions or dangerous foul!).',
        ],
      },
    ],
    typesList: [
      { name: 'Basketball Violations (Turnover)', description: 'Travelling, double dribble, carrying/palming, backcourt return, 3s/8s/24s clock expiry.', example: 'Taking 3 steps before putting the ball onto the floor = Travelling turnover.' },
      { name: 'Basketball Fouls (Count Toward 5)', description: 'Blocking, charging, reaching/slapping wrist, pushing rebounders, technical unsporting dissent.', example: 'Defenders standing still with feet set draw an offensive “charging” foul!' },
      { name: 'Handball Progressive Sanctions', description: 'Warning (Yellow) → 2-Minute Exclusion → Red Card (+ Blue Card written report for severe violence).', example: 'Pulling an airborne fast-break shooter’s arm triggers an instant 2-min suspension or Red Card + 7 m Penalty!' },
    ],
    characteristics: [
      'FIBA Basketball runs four 10-minute quarters (stop-clock) with 5 players per side and 5 personal fouls before foul-out.',
      'Handball runs two 30-minute halves (7 players per side) with unlimited rolling substitutions via the substitution zone.',
      'In Handball, a defender deliberately stepping inside their own 6 m area to stop an attacker gives a **7-metre Penalty Throw**!',
      'B.E.E.F. shooting alignment keeps basketball shots straight on rim instead of veering sideways.',
    ],
    advantages: [
      'Strict shot clocks and 3-second limits eliminate boring stall tactics.',
      'Handball’s rolling substitutions keep explosive high-intensity sprinting and upper-body passing crisp.',
      'Both sports forge spatial vision, peripheral passing, and fearless teamwork on compact school courts.',
    ],
    disadvantages: [
      'Reaching sloppily with hands instead of moving feet puts teams straight into early foul trouble.',
      'Tackling mid-air handball jump-shooters inside the crease risks nasty neck and shoulder concussions.',
      'Ignoring pivot-foot discipline causes constant travelling turnovers under press defence.',
    ],
    table: {
      title: 'Basketball (FIBA) vs. Team Handball Core Rule Matrix',
      headers: ['Rule Element', 'Basketball (FIBA)', 'Team Handball (IHF)'],
      rows: [
        ['Team / Duration', '5v5 · Four 10-min quarters', '7v7 · Two 30-min halves'],
        ['Court / Goal', '28 × 15 m · Hoop height 3.05 m', '40 × 20 m · Goal 3 m wide × 2 m high'],
        ['Step / Time Limit', 'Pivot only without dribble · 3s/5s/8s/24s clocks', 'Max 3 steps unbounced · Max 3 seconds held'],
        ['Restricted Zone', '3-second offensive paint rule', '6 m Goalkeeper-only crease (jump release OK!)'],
        ['Foul Sanctions', '5 personal fouls = foul-out; 7/8 = Free Throws (1 pt)', 'Yellow → 2-min suspension (×3) → Red Card; 7 m Penalty'],
      ],
    },
    diagram: {
      title: 'Handball 6 m Crease, 7 m Penalty & 9 m Free-Throw Lines',
      ascii:
        '       ┌────[GOAL 3x2m]────┐\n' +
        '      /   (6 m Crease)      \\  <-- Goalkeeper ONLY inside solid 6 m D!\n' +
        '     │       [7m Mark]       │ <-- 7 m Penalty Throw vs GK alone\n' +
        '      \\ · · · (9 m Arc) · · /  <-- Dashed Free-Throw Line (Defenders 3 m back!)\n' +
        '       └───────────────────┘',
      description: 'Goal-end zoning in Team Handball showing the solid 6 m goalkeeper area, 7 m penalty line, and dashed 9 m free-throw arc.',
    },
    workedExamples: [
      {
        problem: 'A Handball winger sprints along the sideline, jumps forward high over the solid 6 m line, and releases a wrist shot into the top corner BEFORE his feet land flat inside the goalkeeper’s 6 m crease. Valid goal or crease violation?',
        steps: [
          'Outfield players cannot *step inside* the 6 m line while still holding the ball.',
          'However, taking off outside the 6 m line and releasing the ball **completely mid-air prior to landing inside the zone** is 100% legal and standard handball wing technique!',
        ],
        answer: 'VALID GOAL! Releasing before ground contact inside 6 m is legal.',
      },
      {
        problem: 'With 20 seconds left in Q4 of a close Basketball match, an attacker steps behind the 6.75 m arc with her left heel touching the arc line and sinks a clean jump shot. Award 2 points or 3 points?',
        steps: [
          'The 3-point arc boundary belongs to the **2-point zone**!',
          'Both feet must sit completely clear behind the 6.75 m line at takeoff—if ANY toe or heel touches the line, it scores only 2 points.',
        ],
        answer: '2 POINTS only—touching the arc line places the shot inside the 2-point area.',
      },
    ],
    keyPoints: [
      'Basketball operates strict 3s (key), 5s (inbound), 8s (half-court), and 24s (shot clock) deadlines.',
      'Touching the 3-point line at takeoff scores 2 points, not 3; 5 personal fouls under FIBA remove a player.',
      'Handball allows maximum 3 steps unbounced and 3 seconds stationary hold before pass/bounce/shot.',
      'Handball jump-shooters may soar over the 6 m crease only if the ball leaves hands BEFORE touching floor.',
      'Handball fouls escalate cleanly: Yellow warning → 2-Minute exclusion → Red Card disqualification.',
    ],
    topicSummary: 'Basketball and Handball blend rapid ball-handling, structured defensive rotations, tight anti-stall rules (3s/8s/24s and 3-step limits), and crystal-clear crease/foul discipline for exhilarating court play.',
    practiceQuestions: [
      { question: 'Differentiate between Travelling and Double Dribble in Basketball.', answer: 'Travelling is moving the pivot foot illegally without dribbling; Double Dribble is bouncing with two hands together or restarting a dribble after catching the ball.', explanation: 'Both hand possession directly to opponents.' },
      { question: 'What do the 3-second, 8-second, and 24-second rules govern in FIBA Basketball?', answer: '3 s = offensive stay inside paint; 8 s = crossing half-court from backcourt; 24 s = shooting to touch the rim.', explanation: 'Forces dynamic continuous play.' },
      { question: 'What does B.E.E.F. stand for in proper basketball shooting?', answer: 'Balance, Eyes on target, Elbow tucked under ball, Follow-through wrist snap.', explanation: 'Repeatable arc and backspin.' },
      { question: 'State the 3-step and 3-second rules in Team Handball.', answer: 'A player holding the ball may take at most 3 steps without bouncing and hold it at most 3 seconds stationary.', explanation: 'Zero kicking below knee allowed for outfielders.' },
      { question: 'When does a foul inside Handball award a 7-metre Penalty Throw instead of a 9-metre Free Throw?', answer: 'Whenever a foul destroys a clear goal-scoring chance anywhere on court OR a defender enters the 6 m goal area intentionally to gain defensive advantage.', explanation: '1-on-1 shot from the 7 m mark.' },
      { question: 'How many 2-minute suspensions trigger an automatic Red Card in Handball?', answer: 'A third 2-minute suspension disqualifies the player permanently for that match.', explanation: 'Substitute may re-enter for the team after those 2 minutes expire.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 14,
    title: 'Volleyball, Tennis & Badminton',
    summary: 'Net/Racket Sports Rules & Skills: Volleyball Rotation & 3-Hit Rally Scoring, Tennis Deuce/Tiebreak Scoring & Grips, Badminton Feather-Shuttle Service Courts.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Unlike contact sports where bodies collide at full sprint, **Net & Racket Games**—**Volleyball**, **Lawn Tennis**, and **Badminton**—separate opponents cleanly across a raised net, turning split-second **footwork, wrist deception, spin, and tactical placement** into high-speed chess! Learning exact rotation order, rally scoring, and service-court geometry eliminates confusion immediately.',
    definitions: [
      { term: 'Volleyball Clockwise Rotation', meaning: 'Mandatory one-spot clockwise shift across court zones (1→6→5→4→3→2→1) every time a team wins back the right to serve (side-out!).' },
      { term: 'Libero (Volleyball)', meaning: 'Specialized defensive back-row player wearing a contrasting jersey who swaps freely for back-row teammates without counting as a regular sub—banned from serving (except select leagues), blocking, or attacking above net height!' },
      { term: 'Deuce & Advantage (Tennis)', meaning: 'When game score ties at 40–40 (**Deuce**), a player must win **two consecutive points** (Advantage → Game) to capture the game.' },
      { term: 'Let Service', meaning: 'Legal replay in Tennis/Table Tennis when a serve clips the top net tape yet lands inside the correct service box; in Badminton, a legal net-clip serve landing inside stays LIVE (no let!).' },
      { term: 'Clear, Drop Shot & Smash (Badminton)', meaning: 'Core badminton strokes: Clear sends shuttle deep to back boundary; Drop taps gently right over the net; Smash drives steep downward velocity straight past defenders.' },
    ],
    formulas: [
      { label: 'Volleyball Three-Touch Build Formula', expression: 'Pass (Dig/Forearm)  ──▶  Set (Overhead Fingertips)  ──▶  Spike / Attack (Max 3 Hits!)', notes: 'A Block touch at the net does NOT count as one of the team’s 3 allowed hits!' },
      { label: 'Tennis Weird Historic Scoring Sequence', expression: '0 (Love)  →  15  →  30  →  40  →  Game   (Tie 40–40 = Deuce → Ad → Game)', notes: 'Winning 6 games by ≥2-game lead wins a Set (or 7–6 via a 7-point Tiebreak!).' },
    ],
    sections: [
      {
        heading: 'Volleyball: Six Zones, Rotation Order & Rally Point Rules',
        paragraphs: [
          'Played on an **18 × 9 m** court split by a net (**2.43 m men / 2.24 m women**), each **6-player Volleyball team** gets at most **3 touches** (plus a legal **block**!) to return the ball without **catching, lifting/carrying**, or hitting twice consecutively (**double contact**—except on the very first hard-driven receive!). Modern **Rally Scoring** awards **1 point on EVERY rally** regardless of who served: first 4 sets run to **25 points** (win by 2), deciding Set 5 runs to **15 points**!',
          'Crucially, remember the rotation rule: players **rotate CLOCKWISE** (Zone 2 moves into Zone 1 Server!) only upon winning **side-out** back from the opponent—NOT while holding serve! Back-row players (Zones 1, 6, 5) may NEVER jump inside the **3 m attack line** to spike above net height.',
        ],
      },
      {
        heading: 'Lawn Tennis vs. Badminton: Service Boxes, Grips & Shot Geometry',
        paragraphs: [
          '**Lawn Tennis** matches progress **Points → Games → Sets** using the **Eastern/Semi-Western Forehand** or **Continental Serve/Volley grip**: players receive **two service tries** diagonal from deuce/ad sides without stepping onto the baseline (**foot fault!**), balls touching ANY outer boundary line count **IN** (100% good!), and best-of-3 sets crown most tournaments.',
          '**Badminton** rockets the world’s fastest racket projectile (**shuttlecock**) across a **13.4 × 6.1 m** court (5.18 m wide singles!): unlike tennis, serves MUST strike **underhand below the server’s waist/1.15 m** diagonally into the short-service/long-service boundary (Singles = **Long & Narrow**; Doubles = **Short & Wide** on serve, then full outer lines in rally!). Modern **Badminton scoring** uses **3 × 21 Rally Points** cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Volleyball Specialized Hits', description: 'Forearm Dig/Bump, Overhead Set, Three-Step Approach Spike, and Two-Hand Net Block.', example: 'Setter cleanly redirecting a tough bump high onto Zone 4 outside hitter.' },
      { name: 'Tennis Grips & Spins', description: 'Topspin (low-to-high brush dipping ball sharply), Backspin/Slice (floating low skid), Continental serve grip.', example: 'Heavy topspin clearing the net high yet dropping safely inside the baseline!' },
      { name: 'Badminton Deception Matrix', description: 'Disguising overhead Clears, Drops, and Smashes from identical shoulder preparation.', example: 'High backcourt clear pushing opponent deep before feathering a tight net drop!' },
    ],
    characteristics: [
      'Balls/shuttles landing ON a boundary line in Volleyball, Tennis, and Badminton count strictly IN!',
      'Volleyball antennae flanking the net define legal crossing space—touching net tape cleanly in play is legal unless touching the top net/interfering with play!',
      'Badminton singles court is narrower on sidelines (5.18 m vs 6.10 m) than doubles; doubles service is shorter at the back line!',
      'Never serve overhand in Badminton—waist-up illegal height triggers an instant service fault!',
    ],
    advantages: [
      'Zero bodily collisions make net/racket sports lifelong safe games from age 8 through 70+.',
      'Sharp directional change trains lightning agility, hand-eye tracking, and wrist deceleration.',
      'Compact badminton courts easily set up inside school assembly halls without wind interference.',
    ],
    disadvantages: [
      'Forgetting Volleyball clockwise rotation order forfeits immediate fault points to opponents.',
      'Poor forehand wrist flicking instead of continental forearm pronation causes “tennis elbow” tendon strain.',
      'Ignoring foot-fault discipline on tennis baselines gifts away free double-fault points.',
    ],
    table: {
      title: 'Volleyball, Tennis & Badminton Quick Rule Comparison',
      headers: ['Feature', 'Volleyball', 'Lawn Tennis', 'Badminton'],
      rows: [
        ['Scoring Format', 'Best-of-5 sets to 25 (Set 5 to 15), win by 2', 'Points (15-30-40-Deuce) → 6 Games → Sets', 'Best-of-3 games to 21 Rally Points (cap 30)'],
        ['Serve Style', 'Behind back line; under/overhand/jump', '2 tries; overhand diagonal; 1 bounce allow', '1 try ONLY; strict underhand below 1.15 m!'],
        ['Net-Touch on Serve', 'Live play if crosses cleanly inside antennae!', '“LET” replay (must still land inside box!)', 'Live play if shuttle lands inside service box!'],
        ['Hits per Side', 'Max 3 (plus block)', '1 hit immediately (before 2nd bounce)', '1 hit immediately BEFORE shuttle hits floor!'],
      ],
    },
    diagram: {
      title: 'Volleyball Zones (Clockwise Rotation) & Badminton Service Boxes',
      ascii:
        '  VOLLEYBALL ROTATION (Clockwise!):       BADMINTON DOUBLES vs SINGLES SERVICE:\n' +
        '  ┌─────── Net ───────┐                   Singles Serve = LONG & NARROW (Back line!)\n' +
        '  │ [Z4]  [Z3]  [Z2]  │  (Front Row)      Doubles Serve = SHORT & WIDE (Inner back line!)\n' +
        '  │  ▲           │    │                   * Once rally starts, Doubles uses FULL outer lines!',
      description: 'Volleyball clockwise 1-to-6 shift contrasted against Badminton’s distinct singles vs doubles service boundaries.',
    },
    workedExamples: [
      {
        problem: 'In a tight Volleyball set, Team A blocks an opponent spike right at the net cleanly with both hands; the ball bounces high up into Team A’s court where their setter sets it cleanly and their outside hitter spikes it down! Is that 3 legal hits or a 4-hit foul?',
        steps: [
          'By FIVB official rules, a **block contact** at the net **does NOT count** as one of the team’s three allowed touches.',
          'Therefore Team A still used only 2 of 3 touches (Set = 1, Spike = 2)!',
        ],
        answer: '100% LEGAL! The block does not count toward the 3-hit limit, and the blocker may even make the very next touch legally.',
      },
      {
        problem: 'A Tennis server’s first ball clips the white net cord cleanly and drops right inside the correct diagonal service box. How does the chair umpire call it?',
        steps: [
          'In Tennis, a serve clipping the net AND landing inside the correct service box is a **“Let”**—it replays without costing a fault!',
          'Contrast this with Badminton or Volleyball, where a net-clipping serve that clears legally stays **live** with zero replay.',
        ],
        answer: 'Call “LET — First Service!”; the server replays her first serve with zero penalty.',
      },
    ],
    keyPoints: [
      'Volleyball teams rotate CLOCKWISE upon winning side-out, never exceeding 3 hits (block doesn’t count!).',
      'Volleyball rally scoring awards a point on every exchange up to 25 (Set 5 = 15, win by 2).',
      'Tennis follows 0 (Love)–15–30–40–Deuce–Ad–Game toward 6-game sets, giving two service tries.',
      'Badminton serves MUST strike underhand below 1.15 m diagonally; Singles uses long-narrow serve bounds, Doubles uses short-wide.',
      'Boundary lines belong IN across all three net/racket sports.',
    ],
    topicSummary: 'Volleyball, Lawn Tennis, and Badminton reward clean footwork, rotational discipline, exact service-box rules, and non-contact tactical deception across three contrasting net scoring systems.',
    practiceQuestions: [
      { question: 'In which direction do Volleyball players rotate on court, and when exactly do they rotate?', answer: 'Clockwise (Zone 2 moves to Zone 1 Server); ONLY when winning back the serve (side-out).', explanation: 'Continuous server streaks keep current court positions.' },
      { question: 'Does touching a spiked ball while blocking at the net count as Hit #1 of Volleyball’s 3-hit limit?', answer: 'No—a block touch does NOT count against the team’s three allowed contacts.', explanation: 'Gives defenders a fair sequence to dig, set, and counter.' },
      { question: 'State the three key restrictions placed on a Volleyball Libero.', answer: 'May NOT serve (under standard FIVB rules), block/attempt to block, or attack-hit any ball completely above top net height.', explanation: 'Strictly a back-row receive & defensive specialist.' },
      { question: 'Explain the Tennis difference between Deuce and Tiebreak.', answer: 'Deuce occurs at 40–40 inside a single game (need 2 straight points to win game); Tiebreak occurs at 6–6 games in a set (first to 7 points by 2 wins the set 7–6).', explanation: 'Different scale within game vs set.' },
      { question: 'Why is a badminton serve different from a tennis serve mechanically?', answer: 'Badminton allows only 1 try and must hit strictly underhand below 1.15 m waist level; Tennis allows 2 overhand tries.', explanation: 'Prevents overpowering short badminton courts with 300 km/h smashes from hand.' },
      { question: 'If a volleyball touches the side boundary line on impact, is it IN or OUT?', answer: 'IN—all boundary lines are part of the valid court surface.', explanation: 'Applies equally to Tennis and Badminton lines.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 15,
    title: 'Gymnastics & Rhythmic Movement',
    summary: 'Floor Stunts (Forward/Backward Rolls, Handstand, Cartwheel, Vaulting), Gymnastics Safety Spotting & Creative Rhythmic Dance Expression.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Before any sprinter or footballer masters tight aerial body awareness, **Gymnastics** builds the foundation: total **kinesthetic control** over rolling, balancing upside down, vaulting safely, and expressing rhythm! With calm **mat layout**, tucked chin rules, and attentive **partner spotting**, even beginners conquer handstands and cartwheels fearlessly without neck or wrist strain.',
    definitions: [
      { term: 'Gymnastics', meaning: 'System of floor stunts, vaulting, apparatus balances, and acrobatic movements developing strength, flexibility, spatial orientation, balance, and graceful coordination.' },
      { term: 'Spotting (Gymnastics Safety)', meaning: 'Trained manual assistance standing right beside a gymnast’s hips/shoulders during learning drills to guide momentum safely and break any awkward fall.' },
      { term: 'Forward & Backward Roll', meaning: 'Basic rounded-spine tumbling rotations tucking the chin tightly onto the chest so weight rolls smoothly across upper shoulders—NEVER onto the crown of the head!' },
      { term: 'Cartwheel & Arabesque / Balances', meaning: 'Static vs dynamic control: Arabesque holds balanced 1-leg extension; Cartwheel rotates sideways cleanly through **hand–hand–foot–foot** straight alignment.' },
      { term: 'Rhythmic Movement & Dance', meaning: 'Coordinated locomotor/non-locomotor steps, ribbons, hoops, or cultural drums timed to steady beat, tempo, and expressive space.' },
    ],
    formulas: [
      { label: 'Chin-Tuck Spine Protection Rule', expression: 'Chin Pressed to Chest + Rounded Cat-Back + Hands Shoulder-Width  =  Zero Cervical Neck Jam!', notes: 'Rolling onto the flat crown of the head compresses neck vertebrae—tuck chin ALWAYS!' },
      { label: 'Cartwheel Exact 4-Beat Rhythm', expression: 'Lunge  →  Hand 1  →  Hand 2  →  (Inverted Straight Line!)  →  Foot 1  →  Foot 2', notes: 'Visualize walking hands and feet straight down a single painted beam line!' },
    ],
    sections: [
      {
        heading: 'Core Floor Stunts, Vaulting Progression & Non-Negotiable Spotting',
        paragraphs: [
          'Every safe gymnastics floor routine starts with wrist/ankle mobility warm-ups, barefoot or soft gymnastic slippers on firm linked crash mats, and **tucked chin alignment**! In a **Forward Roll**, start crouched with hands flat shoulder-width, tuck chin tight to chest, push evenly off BOTH toes, roll silently across rounded upper back (keeping knees tucked smoothly!), and stand cleanly without hands pressing behind. A **Backward Roll** places palms flat **beside ears facing backward** (“pizza hands!”) to push weight gently off the neck while hips flip over.',
          'Inverted stills (**Headstand Tripod**, **Handstand** kicking smoothly up to a padded wall) and **Vaulting** (Two-foot punch off springboard onto hands over vault box → **Through Vault / Astride Vault**) require a watchful **spotter** kneeling side-on supporting waist/upper arm until confidence locks in cleanly!',
        ],
      },
      {
        heading: 'Rhythmic Gymnastics, Apparatus & Cultural Nigerian Dance Fusion',
        paragraphs: [
          'Alongside acrobatic power, **Rhythmic Movement** pairs grace, musicality, and flowing apparatus (**ribbons, hoops, balls, skipping ropes**). Athletes execute continuous figure-eights, leaps, and pivots seamlessly matching slow **adagio** vs brisk **allegro** music beats without dropping or knotting satin ribbons.',
          'In Nigerian PE classes, vibrant traditional dances (e.g., *Atilogwu* acrobatic steps, *Bata* crisp foot percussion, *Koroso* rhythmic formations) showcase world-class aerobic stamina, core control, and communal cultural pride!',
        ],
      },
    ],
    typesList: [
      { name: 'Locomotor Tumbling Stunts', description: 'Forward/backward rolls, cartwheels, round-offs, and vaulting clears.', example: 'Continuous forward roll straight into a crisp Cartwheel!' },
      { name: 'Static Balances & Inversions', description: 'Hold control ≥3 seconds: V-sit, Scales/Arabesque, Tripod Headstand, Handstand.', example: 'Straight vertical handstand locking ribcage flat with pushed-out shoulders.' },
      { name: 'Rhythmic & Cultural Movement', description: 'Beat-timed leaps, pivots, ribbon spirals, hoops, and Nigerian heritage choreography.', example: 'Coordinated group Atilogwu floor routine synchronized to talking drum tempo.' },
    ],
    characteristics: [
      'True gymnastics rewards smooth aesthetic extension—pointed toes, straight knees, calm landings (“sticking the landing”).',
      'Spotters NEVER grab arms clumsily from behind—stand side-on supporting hips/shoulders cleanly.',
      'Mat joins must sit flush with zero gaps; jewellery, wristwatches, and sharp hairpins come OFF before tumbling!',
      'Always stick landings softly with slightly bent knees (absorbing shock) rather than stiff locked-knee jolts.',
    ],
    advantages: [
      'Builds extraordinary relative upper-body strength, flexibility, and spatial “air sense” benefitting divers, keepers, and jumpers.',
      'Teaches vital lifelong safe falling skills (“tuck and roll” rather than snapping outstretched wrists!).',
      'Rhythmic choreography boosts musical timing, posture confidence, and cardiovascular health.',
    ],
    disadvantages: [
      'Attempting back-flips or tall box vaults without mats and progressive spots risks severe spinal neck trauma.',
      'Skipping wrist warm-ups triggers painful sprains during heavy handstands and pommel drills.',
      'Hard concrete assembly floors without crash mats cause bruised tailbones and scraped ankles.',
    ],
    table: {
      title: 'Gymnastics Fundamental Skills: Execution Cues & Spot Position',
      headers: ['Skill', 'Key Body Alignment Cue', 'Critical Safety / Spotter Role'],
      rows: [
        ['Forward Roll', 'Chin tucked to chest; roll on upper back/shoulders', 'Mat laid flat; guide back of neck gently onto shoulders'],
        ['Backward Roll', 'Palms flat beside ears pushing hard off floor', 'Lift hips slightly at ear-level to spare cervical neck'],
        ['Handstand', 'Hands shoulder-width, fingers spread, tight hollow core', 'Stand side-on catching thigh cleanly before over-arch'],
        ['Cartwheel', 'Hand–Hand–Foot–Foot on one straight line; straight legs', 'Stand on back/hip side guiding waist safely overhead'],
        ['Astride Vault', 'Two-foot springboard punch → push off horse → straddle', 'Stand in front/side ready to catch hips cleanly on landing'],
      ],
    },
    diagram: {
      title: 'Cartwheel Straight-Line Footwork & Forward Roll Chin Tuck',
      ascii:
        '  CARTWHEEL LINE:  [Front Foot] ─▶ [Hand 1] ─▶ [Hand 2] ─▶ [Back Foot 1] ─▶ [Foot 2]\n' +
        '                   (Straight painted beam—hips completely vertical at mid-point!)\n\n' +
        '  FORWARD ROLL:    (Chin LOCKED to chest!) ─▶ Round back rolls softly ─▶ Stand hands-free!',
      description: 'Visual alignment cues preventing twisted cartwheel landings and neck compression during rolls.',
    },
    workedExamples: [
      {
        problem: 'While practising Forward Rolls, a nervous JSS/SSS beginner stares straight forward at the wall instead of tucking her chin down, slamming the top of her skull onto the mat. Correct her posture clearly.',
        steps: [
          'Looking forward curves the neck backward and places hard direct load right onto the skull crown/cervical spine!',
          'Fix: Press chin firmly down toward chest (“hold an imaginary orange under your chin!”), look toward knees/navel, lift hips high over rounded upper shoulders, and let the curved back glide seamlessly.',
        ],
        answer: 'Tuck chin tightly onto chest looking at knees so shoulder blades—not top of head—contact the mat smoothly.',
      },
      {
        problem: 'During a Backward Roll, a student tucks his fingers inward under his ears and screams from sore wrists as his hips fail to clear. What hand position unlocks the roll?',
        steps: [
          'Inward-facing fingers collapse backward easily and block upward push.',
          'Place hands early beside ears with **palms facing UPWARD and fingers pointing straight backward toward shoulders**, then push arms straight powerfully as hips pass overhead!',
        ],
        answer: 'Use “pizza hands” flat beside ears (fingers pointing toward shoulders) and extend arms sharply to lift neck pressure clear.',
      },
    ],
    keyPoints: [
      'Always remove watches, rings, and sharp hairpins and inspect thick flush mats before tumbling.',
      'Chin tucked firmly to chest protects the neck in every forward roll; strong “pizza hands” protect it in backward rolls.',
      'Cartwheels travel along one clean straight line in crisp 4-beat Hand–Hand–Foot–Foot order.',
      'Progress safely from floor drills → partner-spotted wall drills → full skills; never rush unspotted flips!',
      'Rhythmic movement blends musical tempo, graceful apparatus control, and heritage Nigerian dance fitness.',
    ],
    topicSummary: 'Gymnastics and rhythmic movement build extraordinary core power, flexibility, spatial awareness, and graceful timing when anchored by chin-tuck safety, progressive vault/balance drills, and alert spotting.',
    practiceQuestions: [
      { question: 'Why is tucking the chin firmly onto the chest essential during a Forward Roll?', answer: 'It rounds the upper back so weight rolls smoothly over shoulder blades rather than crushing the skull crown and neck.', explanation: 'Prevents cervical spine compression.' },
      { question: 'State the exact 4-count rhythm of limbs hitting the floor in a classic Cartwheel.', answer: 'Hand 1, Hand 2, Foot 1, Foot 2 along a single straight line.', explanation: 'Separate even rhythm proves controlled inversion.' },
      { question: 'List three non-negotiable gymnastics safety rules before starting floor routines.', answer: 'Remove all jewellery/watches, warm up wrists/ankles thoroughly, lay mats flush without gaps, and ensure alert spotters.', explanation: 'Prevention eliminates almost all mat accidents.' },
      { question: 'What is “spotting” and where does a spotter stand during a handstand learn?', answer: 'Hands-on guided safety assistance; stand to the side (not straight in front of kick path!) catching thigh/hips cleanly.', explanation: 'Allows guiding vertical stop safely without getting kicked.' },
      { question: 'Distinguish between static and dynamic balances with one gymnastics example each.', answer: 'Static balance holds posture still ≥3 s (e.g., Arabesque/V-sit); Dynamic balance maintains control while moving (e.g., Cartwheel/Beam walk).', explanation: 'Both require core stabilization.' },
      { question: 'How do traditional dances like Atilogwu support Physical Education goals?', answer: 'They build cardiovascular stamina, rhythmic coordination, explosive leg power, and cultural heritage appreciation simultaneously.', explanation: 'Joyful whole-body rhythmic conditioning.' },
    ],
  },
  {
    id: 'sss-phys-ed-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Second Term',
    order: 16,
    title: 'Swimming & Lifesaving Techniques',
    summary: 'Four Competitive Strokes (Freestyle, Backstroke, Breaststroke, Butterfly), Buoyancy & Breathing, Safe Reach-Throw-Row Rescue Sequence & Pool Hygiene.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Water covers over two-thirds of Earth—yet drowning remains a silent top killer of energetic youths around coastal lagoons, pools, and flooded rivers! Learning **Swimming** builds supreme joint-friendly full-body fitness across all four Olympic strokes, while mastering **“Reach, Throw, Row, Go—Tow!”** keeps would-be rescuers from becoming double drowning victims!',
    definitions: [
      { term: 'Buoyancy & Streamlining', meaning: 'Archimedes upward buoyant force floating relaxed horizontal swimmers near the water surface, paired with pencil-tight narrow alignment slicing cleanly with minimum drag.' },
      { term: 'Front Crawl (Freestyle)', meaning: 'Fastest competitive swimming stroke pairing alternating over-water windmill arm pulls with a continuous narrow **flutter kick** and calm side-turn inhalation.' },
      { term: 'Breaststroke & Butterfly', meaning: 'Symmetric simultaneous strokes: Breaststroke glides calmly underwater with frog whip-kick (head lifts cleanly to breathe!); Butterfly sweeps both arms forward together with sweeping two-beat **dolphin kick**.' },
      { term: 'Water Safety Rescue Sequence', meaning: 'Strict escalating rescue ladder prioritizing rescuer safety first: **Shout → Reach (pole/towel) → Throw (ring/bottle) → Row (boat) → Go/Tow (trained lifeguard only!)**.' },
      { term: 'Treading Water', meaning: 'Staying safely afloat upright head-above-water in deep pools using gentle eggbeater/scissor kicks and horizontal “sculling” hand sweeps.' },
    ],
    formulas: [
      { label: 'Lifesaving Priority Ladder (Dry First!)', expression: '1. REACH (Stick/Towel)  →  2. THROW (Buoy/Jerrycan)  →  3. ROW (Boat)  →  4. TOW (Trained ONLY!)', notes: 'NEVER dive blindly into deep rushing water to rescue a panicking swimmer—a panicking victim will pull untrained rescuers underwater!' },
      { label: 'Calm Aquatic Breathing Rhythm', expression: 'Exhale Gently Underwater (Nose/Mouth Bubbles!)  →  Turn / Lift Smoothly to INHALE Quickly Above Surface', notes: 'Holding stale CO₂-filled lungs under water causes panic—steady slow exhalation makes side breathing effortless!' },
    ],
    sections: [
      {
        heading: 'Comparing the Four Competitive Strokes & Breathing Control',
        paragraphs: [
          'Every efficient swimmer starts with **Exhalation under water and floating relaxation**: submerging the face calmly while blowing gentle bubbles relieves tension immediately and keeps legs high near the surface! **Front Crawl (Freestyle)** produces top speed because alternating arms deliver continuous propulsion while a tight straight-leg **flutter kick** balances hips—turning **only one cheek** smoothly into the bow-wave pocket to inhale without lifting the heavy head!',
          '**Backstroke** mirrors crawl upside down—ears tucked half-submerged, eyes watching roof flags (**5 m backstroke flags** warn of impending turns!), kicking cleanly upward; **Breaststroke** combines gentle underwater frog whip-kicks with symmetrical heart-shaped sweeps (used widely in lifesaving because eyes stay forward!); while **Butterfly** unleashes mighty simultaneous double-arm pulls driven by rhythmic chest-to-toe **dolphin waves**.',
        ],
      },
      {
        heading: 'Lifesaving Ethics: Non-Contact Rescues Before Entering Water',
        paragraphs: [
          'Panicking drowning victims enter **Instinctive Drowning Response**: they CANNOT wave or shout cleanly—they bob silently slapping surface water and instinctively climb atop anyone who swims close! Therefore, safe school and riverside citizens obey **Dry Rescues First**: **1. Reach** flat on your stomach (low centre of gravity!) extending a broom, bamboo pole, or knotted towel while braced securely; **2. Throw** a lifebuoy, rope, or sealed empty **plastic jerrycan** right beside their chest; **3. Row** out in a stable craft.',
          'Only **certified trained lifeguards** enter deep water—carrying an inflatable **rescue tube** pushed cleanly **between** rescuer and victim, OR approaching from **behind** using a calm **Cross-Chest / Chin Tow** keeping the victim’s mouth clear!',
        ],
      },
    ],
    typesList: [
      { name: 'Front Crawl & Backstroke', description: 'Alternating long-axis strokes driven by steady continuous flutter kicks.', example: '50 m Freestyle sprint; 100 m Backstroke reading overhead turn flags.' },
      { name: 'Breaststroke & Butterfly', description: 'Simultaneous short-axis strokes: frog whip-kick vs undulating dolphin kick.', example: 'Breaststroke gliding cleanly through rough lake rescues.' },
      { name: 'Dry vs Contact Water Rescue', description: 'Reach/Throw/Row from shore before ever attempting trained behind-approach Cross-Chest Tow.', example: 'Tossing a sealed 5-litre floating empty plastic jerrycan tied to rope!' },
    ],
    characteristics: [
      'Freestyle allows swimmers total freedom, yet Front Crawl consistently reigns fastest.',
      'Breaststroke and Butterfly require BOTH hands to touch the pool wall simultaneously at turns and finishes!',
      'Drowning people look eerily silent with head tilted back—NOT waving noisily like movie actors!',
      'Always shower before entering chlorinated pools, never dive into shallow ends (<1.5 m), and never swim solo!',
    ],
    advantages: [
      'Zero-impact water buoyancy builds elite heart-lung fitness safely while sparing knees and ankles.',
      'Knowing how to tread water calmly and perform back-float rescues turns coastal trips into safe joy.',
      'Sealed empty plastic water jerrycans make instant effective rural flood throwing buoys.',
    ],
    disadvantages: [
      'Diving headfirst into shallow murky rivers or shallow pool ends fractures cervical necks permanently.',
      'Panicked untrained heroes jumping in without flotation trigger frequent double drownings.',
      'Unclean unchlorinated water breeds swimmer’s ear infections and gastroenteritis.',
    ],
    table: {
      title: 'The Four Olympic Swimming Strokes Compared',
      headers: ['Stroke', 'Arm Action', 'Leg Kick', 'Turn / Finish Touch Rule'],
      rows: [
        ['Freestyle (Crawl)', 'Alternating over-water recovery + underwater catch', 'Continuous flutter kick', 'Any single body part touches wall (often flip turn)'],
        ['Backstroke', 'Alternating backward windmill sweep', 'Upward-driving flutter kick', 'Must finish cleanly ON BACK (no rolling past vertical onto chest!)'],
        ['Breaststroke', 'Symmetrical underwater heart sweep', 'Simultaneous frog whip-kick', 'BOTH hands must touch wall simultaneously at turn & finish'],
        ['Butterfly', 'Simultaneous double-arm clear & pull', 'Rhythmic 2-beat dolphin kick', 'BOTH hands must touch wall simultaneously at turn & finish'],
      ],
    },
    diagram: {
      title: 'Lifesaving Escalation Ladder (Dry Before Wet!)',
      ascii:
        '  [1. REACH!] (Lie flat on bank + extend pole/towel — ZERO water entry!)\n' +
        '       ▼ (Too far?)\n' +
        '  [2. THROW!] (Toss lifebuoy / tied sealed empty jerrycan near chest!)\n' +
        '       ▼ (Farther?)\n' +
        '  [3. ROW!]   (Approach calmly via stable boat wearing lifejackets)\n' +
        '       ▼ (Trained Lifeguard ONLY!)\n' +
        '  [4. TOW!]   (Bring buoyancy aid + approach from BEHIND into Cross-Chest Tow!)',
      description: 'Gold-standard aquatic rescue hierarchy preventing brave bystanders from being pulled under by panicking victims.',
    },
    workedExamples: [
      {
        problem: 'While fishing beside a deep pond, a non-swimming friend notices his mate slip off a wet rock 3 metres from shore, thrashing silently. Should he jump straight in? Explain the right immediate action.',
        steps: [
          'Jumping in as a non-swimmer (or even an average swimmer without flotation) guarantees two victims if the thrashing boy grabs him!',
          'Lie flat on the dry bank to anchor weight, yell loudly for help, and **REACH** out a sturdy bamboo pole, jacket, or tied shirt—or **THROW** a floating empty sealed plastic gallon container immediately!',
        ],
        answer: 'Do NOT jump in! Shout for help, lie low on bank, and Reach (pole/jacket) or Throw a sealed floating plastic bottle immediately.',
      },
      {
        problem: 'A fast school Breaststroker surges into the finishing wall, stretches hard, and touches the touchpad purely with her left hand alone a split second ahead of her right. Valid win or disqualification?',
        steps: [
          'FINA/World Aquatics rules for **Breaststroke** and **Butterfly** mandate a strict **simultaneous two-hand touch** at both turns and finish.',
          'A clean single-hand touch is legal in Freestyle, NOT in Breaststroke.',
        ],
        answer: 'Disqualification—both hands must contact the wall simultaneously on every Breaststroke and Butterfly turn/finish.',
      },
    ],
    keyPoints: [
      'Calm rhythmic underwater exhalation relaxes swimmers and prevents breath-holding panic.',
      'Front Crawl (Freestyle) is fastest; Breaststroke and Butterfly demand simultaneous two-hand wall touches.',
      'Follow Reach → Throw → Row → Go-Tow strictly—dry rescues protect bystanders from double drowning.',
      'Never dive into shallow (<1.5 m) or murky unknown water; never swim alone or right after heavy alcohol.',
      'Shower pre-swim, wear goggles/caps where required, and obey certified lifeguard whistles immediately.',
    ],
    topicSummary: 'Swimming combines buoyant streamlining, calm aquatic exhalation, and four distinct Olympic stroke mechanics with strict non-contact Reach-Throw-Row lifesaving priorities that prevent drowning tragedies.',
    practiceQuestions: [
      { question: 'Write the four-step lifesaving rescue priority sequence from safest to highest risk.', answer: 'Reach, Throw, Row, Go/Tow (trained lifeguard only).', explanation: 'Keeping rescuers dry eliminates double drownings.' },
      { question: 'Name the four Olympic swimming strokes and identify which is fastest.', answer: 'Freestyle (Front Crawl — fastest), Backstroke, Breaststroke, and Butterfly.', explanation: 'Continuous alternating propulsive sweep minimizes dead glide gaps in Crawl.' },
      { question: 'What wall-touch mistake disqualifies Breaststroke and Butterfly finishers even if ahead?', answer: 'Touching the wall with only ONE hand instead of BOTH hands simultaneously.', explanation: 'Symmetrical short-axis strokes require simultaneous two-hand wall contact.' },
      { question: 'Why is an empty, tightly capped plastic 5-litre jerrycan valuable beside rivers or flooded roads?', answer: 'Sealed trapped air turns it into a buoyant emergency throwing float that keeps drowning victims’ heads above water.', explanation: 'Zero specialist pool gear needed.' },
      { question: 'Explain how a freestyle swimmer breathes smoothly without slowing down.', answer: 'Exhale steadily underwater, then rotate head smoothly sideways to the cheek along the low bow-wave trough rather than lifting the head straight forward.', explanation: 'Lifting head straight up drops hips and creates huge drag.' },
      { question: 'Why must diving NEVER occur into unfamiliar murky rivers or shallow pool ends?', answer: 'Hidden submerged rocks, logs, or shallow bottoms fracture cervical neck vertebrae causing permanent paralysis.', explanation: 'Always enter feet-first calmly in unfamiliar water.' },
    ],
  },
];
