import type {ExtraSubjectTopic} from '../../types';

export const PHE_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-phe-t2-s9',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 9,
    title: 'Ball Games & First Aid',
    summary: 'Connecting popular team ball games—football, basketball, volleyball, and handball—with injury awareness and immediate pitchside first aid.',
    readMinutes: 9,
    introduction:
      'Team ball games pack non-stop sprints, jumps, passes, and thrilling comebacks—which also means occasional **twisted ankles, scraped knees, or knocked-out breath**! Smart players master BOTH **game skills** and **pitchside first aid**.',
    definitions: [
      { term: 'Ball Game', meaning: 'Organized competitive sport played with an inflated or solid ball using feet, hands, or rackets under fixed rules.' },
      { term: 'Invasion Game', meaning: 'Team game entering the opponent’s territory to score goals/baskets while defending one’s own (football, basketball, handball).' },
      { term: 'Net / Wall Game', meaning: 'Game separated by a net where opponents rally without physical tackling (volleyball, tennis, badminton).' },
      { term: 'Muscle Cramp', meaning: 'Sudden tight painful involuntary muscle spasm caused by fatigue, dehydration, or low salts.' },
      { term: 'Grazes / Abrasions', meaning: 'Shallow skin scrapes from falling onto rough turf or concrete—clean gently and cover cleanly.' },
      { term: 'Concussion', meaning: 'Head/brain jarring injury from hard impact or collision; player MUST **stop playing immediately** and see a doctor.' },
    ],
    formulas: [
      { label: 'Immediate Muscle Cramp Relief', expression: 'Stop Play  →  Gentle Opposite Stretch  →  Massage Lightly  →  Sip Water', notes: 'Never force a sharp kick straight after a severe calf cramp!' },
    ],
    notes: [
      'A strict safety rule: **“If in doubt, sit them out!”** Any player hit hard on the head who feels dizzy or confused must NEVER return to the match that day.',
    ],
    sections: [
      {
        heading: 'Preventing Injuries in Fast Ball Games',
        paragraphs: [
          'Master **clean legal footwork**, keep eyes up when dribbling to avoid blind collisions, wear trimmed nails in volleyball/basketball so fingers do not jam, and keep benches well back from boundary sidelines.',
        ],
      },
      {
        heading: 'Pitchside First Aid Workflow',
        paragraphs: [
          'Keep a **stocked first-aid kit, clean water, ice packs, and whistle** at every school match. Clean scrapes with saline/antiseptic wearing gloves, apply **R.I.C.E.** to sprains, and arrange prompt adult/clinic referral for serious pain.',
        ],
      },
    ],
    typesList: [
      { name: 'Invasion Games', description: 'Football, basketball, handball, netball—high teamwork and spatial passing.' },
      { name: 'Net Games', description: 'Volleyball, table tennis, badminton—zero body tackling, fast reflexes.' },
      { name: 'Striking & Fielding', description: 'Cricket, baseball, rounders—hitting, running bases, sharp catching.' },
      { name: 'Common Ball Injuries', description: 'Sprained ankles, jammed fingers, grazes, calf cramps, muscle bruises.' },
    ],
    characteristics: [
      'Sharpens passing accuracy, spatial vision, and communication.',
      'Encourages fair teamwork over selfish solo play.',
      'Benefits greatly from pitchside hydration and first-aid readiness.',
      'Separates attack and defence cleanly through organized positions.',
    ],
    advantages: [
      'Builds joyful lifelong friendships and heart-pumping cardio.',
      'Teaches fast strategic thinking under pressure.',
      'First-aid readiness protects classmates swiftly during tournaments.',
    ],
    disadvantages: [
      'Reckless sliding tackles or elbows cause avoidable fractures.',
      'Hard concrete courts amplify fall scrapes without proper shoes.',
    ],
    table: {
      title: 'Ball Game Injuries & Immediate First Aid',
      headers: ['Injury', 'Common Cause', 'First-Aid Action'],
      rows: [
        ['Grazed knee', 'Slide/fall on rough ground', 'Gloves on → rinse clean → sterile dressing'],
        ['Twisted ankle', 'Bad jump landing', 'R.I.C.E. (Rest, wrapped Ice, Compression, Elevate)'],
        ['Calf cramp', 'Sweating & fatigue', 'Gentle stretch + light massage + water'],
        ['Head bump / dizziness', 'Collision', 'STOP play immediately → medical check'],
      ],
    },
    diagram: {
      title: 'Categories of Team Ball Games',
      ascii: '                  [BALL GAMES]\n           /           |           \\\n     [INVASION]      [NET]      [STRIKING]\n      Football     Volleyball      Cricket\n     Basketball    Table Tennis   Rounders',
      description: 'Knowing the game category reveals its tactics—space invasion, net rallying, or base striking.',
    },
    workedExamples: [
      {
        problem: 'During an inter-class basketball match, a player catches a bad pass, bends their finger sharply backward, and it swells quickly. What should the teacher/first aider do?',
        steps: [
          'Remove the player calmly from the court (**Rest**).',
          'Do **NOT** yank or pull the finger hard (could worsen a fracture!).',
          'Apply a **cloth-wrapped ice pack** for 15 minutes and send for clinic/X-ray check if crooked or very painful.',
        ],
        answer: 'Stop play, apply wrapped ice (R.I.C.E.), never pull the joint, and seek medical evaluation if severely swollen or deformed.',
      },
    ],
    keyPoints: [
      'Ball games group into Invasion, Net/Wall, and Striking/Fielding categories.',
      'Relieve cramps with gentle stretch and water; manage sprains with R.I.C.E.',
      'Never pull suspected fractures or return a dizzy player with head injury to play.',
    ],
    topicSummary: 'Combining sharp ball-game teamwork with quick, calm pitchside first aid keeps every school tournament safe and exciting.',
    practiceQuestions: [
      { question: 'Football, basketball, and handball are examples of:', options: ['Net games', 'Invasion games', 'Track sprints', 'Aquatic sports'], answer: 'Invasion games', explanation: 'Teams enter opponents’ territory to score goals or baskets.' },
      { question: 'What should happen if a player suffers a head knock and feels dizzy?', options: ['Keep running', 'Stop play immediately and seek medical assessment', 'Drink soda only', 'Head the ball gently'], answer: 'Stop play immediately and seek medical assessment', explanation: 'Possible concussions require immediate rest and medical review.' },
      { question: 'Which action helps relieve a sudden calf muscle cramp?', options: ['Sprint harder', 'Gentle opposite stretch, light massage, and water', 'Ignore it', 'Hit the leg'], answer: 'Gentle opposite stretch, light massage, and water', explanation: 'Stretching relaxes the cramped spasm while water helps rehydrate.' },
      { question: 'Which ball game uses a net separating opposing teams?', options: ['Football', 'Volleyball', 'Handball', 'Rugby'], answer: 'Volleyball', explanation: 'Volleyball teams rally over a high central net without tackling.' },
      { question: 'When a jammed finger swells severely after catching a ball, you should:', options: ['Yank it straight hard', 'Rest, wrap ice gently, and get medical check', 'Keep dribbling', 'Tie wire around it'], answer: 'Rest, wrap ice gently, and get medical check', explanation: 'Pulling an injured finger risks worsening bone or tendon damage.' },
      { question: 'Shallow skin scrapes from falling on turf are called:', options: ['Abrasions / Grazes', 'Concussions', 'Dislocations', 'Fractures'], answer: 'Abrasions / Grazes', explanation: 'Abrasions affect outer skin layers and need clean rinsing and dressing.' },
    ],
  },
  {
    id: 'ng-phe-t2-s10',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 10,
    title: 'Track Events: Sprints & Relays',
    summary: 'Mastering crouch-start commands, lane discipline, acceleration mechanics, and smooth baton exchanges in 4×100 m and 4×400 m relay races.',
    readMinutes: 9,
    introduction:
      'Watch a clean **4×100 m relay** exchange at full sprint—one crisp handoff inside the **takeover zone** can win gold even against faster individuals! **Track sprints and relays** reward explosive reaction, upright form, and razor-sharp teamwork.',
    definitions: [
      { term: 'Sprint', meaning: 'Short maximum-speed race run flat-out from start to finish (100 m, 200 m, 400 m).' },
      { term: 'Crouch Start', meaning: 'Explosive four-point starting posture (hands behind line, knees on ground/blocks) mandatory in sprints up to 400 m.' },
      { term: 'False Start', meaning: 'Moving off the starting blocks **before** the starter’s gun fires or whistle blows.' },
      { term: 'Relay Race', meaning: 'Team race where **four runners** each complete one leg passing a hollow **baton** cleanly.' },
      { term: 'Takeover (Exchange) Zone', meaning: 'Marked **20 m or 30 m track zone** (under modern World Athletics rules, 30 m for 4×100 m!) where the baton MUST pass from outgoing to incoming runner.' },
      { term: 'Staggered Start', meaning: 'Curved start positions giving outer-lane runners fair equal distance around oval bends.' },
    ],
    formulas: [
      { label: 'Three Official Sprint Start Commands', expression: '“On Your Marks!”  →  “Set!” (hips rise slightly)  →  [GUN / WHISTLE — GO!]', notes: 'Drive low for the first 20–30 m, then rise smoothly into tall upright running!' },
    ],
    notes: [
      'Remember **upsweep** vs **downsweep** baton passes—in modern 4×100 m relays, the incoming runner receives WITHOUT looking back (**non-visual exchange**) inside the zone!',
    ],
    sections: [
      {
        heading: 'Running Form for Maximum Sprint Speed',
        paragraphs: [
          'Drive elbows straight **forward and backward** (90° bent arms—never swinging across your chest!), keep jaw and hands relaxed, pump knees high, push off the **balls of the feet**, and lean chest gently through the finish tape!',
        ],
      },
      {
        heading: 'Relay Discipline & Disqualification Traps',
        paragraphs: [
          'Teams are **disqualified** if they pass the baton **outside the takeover zone**, **throw** the baton across the line, drop it and obstruct another lane, or step inside a neighbouring lane around curves.',
        ],
      },
    ],
    typesList: [
      { name: '100 m / 200 m / 400 m', description: 'Individual sprints—100 m straight; 200 m & 400 m include curves with staggered starts.' },
      { name: '4×100 m Relay', description: '4 runners × 100 m using blind **non-visual** baton exchange.' },
      { name: '4×400 m Relay', description: '4 runners × 400 m using **visual** exchange (receiver glances back briefly).' },
      { name: 'Baton Exchange Styles', description: 'Visual (4×400 m) vs Non-Visual (4×100 m); Upsweep vs Downsweep handoff.' },
    ],
    characteristics: [
      'Every sprint finishes cleanly past the tape—never slow down 5 m early!',
      'Stay strictly inside your assigned lane in 100 m–400 m races.',
      'Relay teams alternate hands (Right → Left → Right → Left) smoothly.',
      'Baton is a smooth hollow tube (~28–30 cm long, ≥50 g).',
    ],
    advantages: [
      'Builds explosive power, fast reaction time, and cardiovascular strength.',
      'Relays teach supreme trust, timing, and shared team celebration.',
      'Minimal equipment needed—just marked grass/track and one baton.',
    ],
    disadvantages: [
      'Poor handoff communication drops batons and disqualifies fast teams.',
      'Insufficient warm-up invites sudden hamstring pulls.',
    ],
    table: {
      title: '4×100 m vs 4×400 m Relay',
      headers: ['Feature', '4×100 m Relay', '4×400 m Relay'],
      rows: [
        ['Total Distance', '400 m (1 full lap)', '1,600 m (4 full laps)'],
        ['Exchange Type', 'Non-visual (no looking back)', 'Visual (quick look back)'],
        ['Lane Rule', 'Strict lane all race', 'Break to inside lane after curve 1 (lap 2)'],
        ['Key Skill', 'Explosive blind timing', 'Speed endurance + smart pacing'],
      ],
    },
    diagram: {
      title: 'Relay Takeover Zone Concept',
      ascii: '====[ Runner A sprints in ]====> |==== TAKEOVER ZONE ====| ===> [Runner B sprints out]\n                                 ^  Pass baton INSIDE!  ^',
      description: 'Passing before the entry line or after the exit line causes instant team disqualification.',
    },
    workedExamples: [
      {
        problem: 'In a 4×100 m relay, Runner 2 passes the baton safely while Runner 3 stands just 1 metre PAST the exit line of the takeover zone. What happens?',
        steps: [
          'Check World Athletics relay rule: the **baton itself** must complete transfer **inside** the marked zone.',
          'Transferring 1 m beyond the end mark breaks the zone boundary.',
        ],
        answer: 'The team is disqualified (DQ) for passing outside the takeover zone.',
      },
    ],
    keyPoints: [
      'Sprint commands: “On your marks!” → “Set!” → Gun/Whistle.',
      '4×100 m uses non-visual exchanges; 4×400 m uses visual exchanges.',
      'Run all the way through the finish line and keep baton transfers strictly inside the zone.',
    ],
    topicSummary: 'Explosive crouch starts, relaxed arm drive, lane discipline, and crisp inside-zone baton handoffs drive winning sprints and relays.',
    practiceQuestions: [
      { question: 'What are the three official sprint start commands in order?', options: ['Go, Wait, Stop', 'On your marks, Set, Gun/Whistle', 'Ready, Run, Walk', 'Stand, Jump, Sprint'], answer: 'On your marks, Set, Gun/Whistle', explanation: 'Starters settle athletes first, raise hips at Set, then fire.' },
      { question: 'Moving before the starter’s gun fires is called a:', options: ['Photo finish', 'False start', 'Blind pass', 'Stagger'], answer: 'False start', explanation: 'A false start breaks fair start rules.' },
      { question: 'Which relay uses a NON-VISUAL (blind) baton exchange?', options: ['4×100 m', '4×400 m', '3,000 m', 'Marathon'], answer: '4×100 m', explanation: 'Speed in 4×100 m requires outgoing runners not to turn and slow down.' },
      { question: 'Why do 200 m and 400 m races use staggered starts?', options: ['For decoration', 'So outer-lane runners cover the exact same distance around curves', 'To slow winners down', 'Shorter grass'], answer: 'So outer-lane runners cover the exact same distance around curves', explanation: 'Outer curves have larger radii, so starts stagger forward fairly.' },
      { question: 'What happens if a baton is handed over outside the takeover zone?', options: ['Bonus points', 'Team disqualification', 'Extra lap', 'Replay next week'], answer: 'Team disqualification', explanation: 'Transfers must occur completely inside the marked takeover zone.' },
      { question: 'How should sprinters swing their arms for top speed?', options: ['Wildly across the chest', 'Straight forward and backward bent ~90°', 'Hanging straight down', 'Held overhead'], answer: 'Straight forward and backward bent ~90°', explanation: 'Forward-back driving arms counterbalance rapid leg strides cleanly.' },
    ],
  },
  {
    id: 'ng-phe-t2-s11',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 11,
    title: 'Field Events: Long Jump & Shot Put',
    summary: 'Breaking down approach run, take-off, flight, and landing in Long Jump alongside grip, neck placement, glide, and release in Shot Put.',
    readMinutes: 9,
    introduction:
      'Raw muscle alone never wins field events—**technique multiplies power!** Whether soaring over a **Long Jump sand pit** or driving a steel **Shot Put** across the throwing sector, mastering clean phases adds metres effortlessly.',
    definitions: [
      { term: 'Long Jump', meaning: 'Horizontal field jump measuring distance from the **take-off board** edge to the nearest body mark left in the sand pit.' },
      { term: 'Foul Jump', meaning: 'Invalid jump caused by stepping **over** the take-off board plasticine line or walking **backward** through the sand pit.' },
      { term: 'Shot Put', meaning: 'Field throwing event **pushing (“putting”)** a heavy spherical metal shot away from the neck inside a concrete circle.' },
      { term: 'Putting Sector', meaning: 'V-shaped landing area (~34.92°) inside which the shot must strike cleanly to count.' },
      { term: 'Stop Board (Toe Board)', meaning: 'Curved raised edge at the front of the Shot Put circle preventing athletes’ feet from slipping out.' },
      { term: 'Clean Exit Rule', meaning: 'After throwing, the putter must exit steadily from the **rear half** of the circle only after the shot hits the ground.' },
    ],
    formulas: [
      { label: 'Four Phases of Long Jump & Shot Put', expression: 'Long Jump: Approach → Take-off → Flight → Landing  |  Shot Put: Hold → Glide/Prep → Put → Follow-through', notes: 'In Long Jump, drive **both knees and arms FORWARD** on landing so you fall forward, NOT backward!' },
    ],
    notes: [
      'A classic Shot Put rule: the shot must be **PUSHED cleanly from beneath the jaw/neck**—throwing it behind the shoulder like a cricket ball or baseball is an instant **FOUL**!',
    ],
    sections: [
      {
        heading: 'Scoring Long Jump Fairly',
        paragraphs: [
          'Officials rake the sand pit completely flat before every jump. After landing, the tape measures perpendicularly from the **front scratch edge of the take-off board** back to the **CLOSEST mark** in the sand (even if a hand touches behind the heels!).',
        ],
      },
      {
        heading: 'Safety Rules Around Throwing Sectors',
        paragraphs: [
          'Never walk across the landing sector while throws are underway! Always wait for the official’s whistle, **carry** the shot back calmly (**never roll/toss it toward friends**), and keep wet metal shots wiped dry for safe grip.',
        ],
      },
    ],
    typesList: [
      { name: 'Long Jump Flight Styles', description: 'Sail (beginner), Hang (intermediate), and Hitch-Kick (advanced).' },
      { name: 'Shot Put Styles', description: 'Standing put (beginner), O’Brien Glide (linear back drive), and Rotational spin.' },
      { name: 'Shot Hold Grip', description: 'Rest shot on the **base of fingers** (not flat inside the palm) wedged snugly beneath the jaw.' },
      { name: 'Common Fouls', description: 'Overstepping take-off line; exiting front half of Shot Put circle; dropping shot behind shoulder.' },
    ],
    characteristics: [
      'Long Jump blends sprint speed with explosive upward-forward take-off.',
      'Optimal Shot Put release angle sits near ~40–42° upward and outward.',
      'Smooth follow-through prevents tripping over the stop board.',
      'Measured accurately to the nearest centimetre.',
    ],
    advantages: [
      'Develops explosive leg power, core stability, and coordination.',
      'Rewards technical smarts alongside physical strength.',
      'Easy to track steady personal-best metre improvements.',
    ],
    disadvantages: [
      'Neglected raking leaves hidden rocks or holes inside jump pits.',
      'Careless bystanders in throwing sectors face severe impact injury.',
    ],
    table: {
      title: 'Long Jump vs Shot Put Essentials',
      headers: ['Feature', 'Long Jump', 'Shot Put'],
      rows: [
        ['Event Type', 'Horizontal Jump', 'Heavy Put / Throw'],
        ['Main Phases', 'Approach, Take-off, Flight, Landing', 'Grip, Neck Hold, Glide, Put, Recovery'],
        ['Measured From', 'Take-off board → nearest sand mark', 'Inside circle front → shot landing mark'],
        ['Top Foul Mistake', 'Toes past board / falling backward exit', 'Throwing from behind shoulder / front exit'],
      ],
    },
    diagram: {
      title: 'Long Jump Measuring Rule',
      ascii: 'Runway ---> [BOARD|==]   (Flight)   [=== H  *Foot* ===]\n                  |<--- Measured to H (NEAREST mark!) ---|',
      description: 'If a jumper’s hand falls back behind their feet at H, officials measure to H—so always pitch forward!',
    },
    workedExamples: [
      {
        problem: 'Ada lands her Long Jump feet at 4.60 m, then leans backward and plants her right palm in the sand at 4.15 m. Which distance counts?',
        steps: [
          'Official rule measures from the scratch line of the board to the **nearest impression** made by any body part.',
          'Her palm mark (4.15 m) sits closer to the board than her heels (4.60 m).',
        ],
        answer: '4.15 m counts — always drive your knees and chest forward on landing!',
      },
    ],
    keyPoints: [
      'Long Jump phases: Approach → Take-off → Flight → Landing; measure to nearest mark.',
      'Shot Put must be pushed from the neck/jaw, never thrown like a ball.',
      'Always exit the Shot Put circle through the **rear half** after the shot lands.',
    ],
    topicSummary: 'Clean take-off, forward landing, proper neck-cradled putting, and strict sector safety turn athletic power into legal distance.',
    practiceQuestions: [
      { question: 'In Long Jump, distance is measured from the take-off board to the:', options: ['Furthest toe mark', 'Nearest body mark in the sand pit', 'Back fence', 'Start of runway'], answer: 'Nearest body mark in the sand pit', explanation: 'Even a hand or seat touching behind the feet sets the official mark.' },
      { question: 'Where is the steel Shot Put held right before pushing forward?', options: ['Behind the back', 'Snugly against the neck beneath the jaw', 'Over the belly', 'At knee height'], answer: 'Snugly against the neck beneath the jaw', explanation: 'Keeping the shot tucked by the jaw ensures a legal “put,” not a throw.' },
      { question: 'After releasing the shot, which half of the circle must the athlete exit from?', options: ['Front half over toe board', 'Rear half', 'Any corner quickly', 'Sideways mid-flight'], answer: 'Rear half', explanation: 'Stepping out the front half makes the throw a foul.' },
      { question: 'Which factor causes an instant foul in Long Jump?', options: ['Running fast', 'Stepping past the take-off board scratch line', 'Swinging arms forward', 'Landing on both feet'], answer: 'Stepping past the take-off board scratch line', explanation: 'Toes crossing the front edge of the board invalidate the jump.' },
      { question: 'How should athletes carry the metal shot back after retrieval?', options: ['Toss it across the field toward others', 'Walk and carry it safely down at the side', 'Kick it', 'Roll it through players'], answer: 'Walk and carry it safely down at the side', explanation: 'Never toss heavy metal implements toward teammates.' },
      { question: 'What is the raised curved wooden rim at the front of a Shot Put circle?', options: ['Hurdle', 'Stop board (toe board)', 'Take-off pad', 'Finish tape'], answer: 'Stop board (toe board)', explanation: 'The stop board braces the front foot during explosive putting.' },
    ],
  },
  {
    id: 'ng-phe-t2-s12',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 12,
    title: 'Football (Soccer): Rules & Skills',
    summary: 'Mastering core football skills—passing, trapping, dribbling, shooting, heading, throw-ins—alongside pitch players, fouls, cards, and key rules.',
    readMinutes: 9,
    introduction:
      'From dusty school fields to packed stadiums watching the **Super Eagles and Super Falcons**, football unites every corner of Nigeria! Knowing **clean ball skills and official FIFA Laws** turns energetic play into smart, fair mastery.',
    definitions: [
      { term: 'Football (Soccer)', meaning: 'Team sport played by **two teams of 11 players** (1 goalkeeper + 10 outfielders) across **two 45-minute halves**.' },
      { term: 'Passing & Trapping', meaning: '**Passing** moves the ball accurately (inside foot); **trapping/controlling** cushions it softly at your feet.' },
      { term: 'Dribbling', meaning: 'Moving the ball smoothly past opponents using gentle close touches while keeping your **head up**.' },
      { term: 'Offside', meaning: 'Attacking player positioned nearer the opponent’s goal line than both the **ball and second-last opponent** when the ball is played (cannot score from own half).' },
      { term: 'Yellow / Red Card', meaning: '**Yellow** = formal caution/warning; **Two yellows or 1 Red** = immediate sending-off (ejection).' },
      { term: 'Penalty Kick', meaning: 'Direct free kick awarded from the **11 m / 12-yard spot** after a foul inside the penalty area.' },
    ],
    formulas: [
      { label: 'Core Match Facts', expression: '11 vs 11 Players  |  90 Minutes (45 + 45)  |  1 Referee + 2 Assistant Referees', notes: 'Only the goalkeeper may handle the ball—and ONLY inside their own penalty box!' },
    ],
    notes: [
      'A classic throw-in rule: **BOTH feet** must stay on or behind the touchline, and the ball must be thrown with **both hands from behind and over the head**!',
    ],
    sections: [
      {
        heading: 'Core Fundamental Football Skills',
        paragraphs: [
          'Use the **inside of the foot** for crisp accurate short passes; **laces (instep)** for powerful driven shots; **cushioned thigh/chest/foot** to trap lofted balls; **both feet** during controlled dribbling; and **clean side throw-ins** to restart play quickly.',
        ],
      },
      {
        heading: 'Common Restarts Explained',
        paragraphs: [
          'Ball exits over the **touchline (side)** → **Throw-in**. Defender kicks past their own **goal line** → **Corner kick**. Attacker kicks past opponent’s **goal line** → **Goal kick**. Serious foul → **Direct/Indirect Free Kick** or **Penalty**.',
        ],
      },
    ],
    typesList: [
      { name: 'Goalkeeper (1)', description: 'Guards goal; may catch/punch inside own penalty box.' },
      { name: 'Defenders', description: 'Centre-backs and full-backs intercepting attacks cleanly.' },
      { name: 'Midfielders', description: 'Engine room linking defence and attack with smart passing and stamina.' },
      { name: 'Forwards / Strikers', description: 'Lead goal threats timing runs cleanly to beat the offside line.' },
    ],
    characteristics: [
      'Encourages constant teamwork, spatial awareness, and endurance.',
      'Simple accessible equipment—just a ball, flat field, and safe goals.',
      'Strict respect for referee decisions promotes fair sportsmanship.',
      'Rewards vision and quick one-touch passing over selfish hogging.',
    ],
    advantages: [
      'Unrivalled cardiovascular workout and agility training.',
      'Builds deep national pride and lifelong friendships across Nigeria.',
      'Offers clear grassroots, academy, coaching, and officiating paths.',
    ],
    disadvantages: [
      'High-contact sliding tackles cause ankle sprains and shin bruises.',
      'Rough aggressive play leads to cards and needless arguments.',
    ],
    table: {
      title: 'Key Football Restarts & Quick Rules',
      headers: ['Situation', 'Restart Awarded', 'Key Rule'],
      rows: [
        ['Ball crosses side touchline', 'Throw-in', 'Both feet on ground; overhead 2 hands'],
        ['Defender hits over own goal line', 'Corner kick', 'Kicked from corner arc; no offside'],
        ['Attacker hits over opp. goal line', 'Goal kick', 'Taken from goal area by defender/GK'],
        ['Foul inside penalty area', 'Penalty kick', 'One-on-one vs GK from 11 m spot'],
      ],
    },
    diagram: {
      title: 'Simplified Football Pitch Zones',
      ascii: '+-------------------------------------------+\n| [Box]                               [Box] |\n| [GK ]      (--- Halfway ---)        [GK ] |\n| [   ]             O                 [   ] |\n+-------------------------------------------+\n   Penalty Area (11m spot)  Touchline (Throw-in)',
      description: 'Only the goalkeeper handles the ball inside their own penalty box; boundary lines decide throw-ins, corners, and goal kicks.',
    },
    workedExamples: [
      {
        problem: 'During a throw-in, a defender lifts his back heel completely off the ground while flinging the ball one-handed. Is it legal?',
        steps: [
          'Law 15 requires **part of BOTH feet** touching the ground on or behind the touchline.',
          'Ball must travel cleanly from **behind/over the head using BOTH hands**.',
        ],
        answer: 'No — it is a foul throw! Possession transfers to the opposing team for a throw-in.',
      },
    ],
    keyPoints: [
      'Football matches field 11 players per side for two 45-minute halves.',
      'Use inside foot for accurate passes and instep (laces) for powerful shots.',
      'Proper throw-ins keep both feet on the ground and use both hands overhead.',
    ],
    topicSummary: 'Clean passing, trapping, dribbling, fair tackling, and clear knowledge of FIFA restarts build joyful, smart football play.',
    practiceQuestions: [
      { question: 'How many players per team start on the field in standard football?', options: ['7', '9', '11', '15'], answer: '11', explanation: 'Each side plays with 10 outfield players plus 1 goalkeeper.' },
      { question: 'How long is a standard regulation adult football match (excluding stoppage time)?', options: ['60 min', '80 min', '90 min (2 × 45)', '120 min'], answer: '90 min (2 × 45)', explanation: 'Matches run two 45-minute halves with a 15-minute halftime break.' },
      { question: 'Which restart applies when a defender kicks the ball past their own goal line?', options: ['Throw-in', 'Corner kick', 'Goal kick', 'Penalty'], answer: 'Corner kick', explanation: 'Attackers earn a corner kick from the near corner quadrant.' },
      { question: 'Which part of the foot gives the MOST accurate short pass?', options: ['Tip of toe', 'Inside of the foot', 'Heel', 'Shin'], answer: 'Inside of the foot', explanation: 'The wide flat inner foot offers maximum control and accuracy.' },
      { question: 'A foul inside the defending team’s penalty area results in a:', options: ['Throw-in', 'Corner kick', 'Penalty kick', 'Goal kick'], answer: 'Penalty kick', explanation: 'Direct fouls inside the box award a penalty from the 11 m spot.' },
      { question: 'Two yellow cards given to the same player in one match equal:', options: ['Free corner', 'A red card (sending-off)', 'Extra goal', 'Warning only'], answer: 'A red card (sending-off)', explanation: 'Second yellow triggers an automatic red card ejection.' },
    ],
  },
  {
    id: 'ng-phe-t2-s13',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 13,
    title: 'Basketball & Volleyball Basics',
    summary: 'Learning player counts, court layouts, core skills, and key violations in both basketball (dribble, chest pass, lay-up) and volleyball (dig, volley, serve).',
    readMinutes: 9,
    introduction:
      'Step indoors off the grass and you meet two lightning-fast court sports: **Basketball** (soaring dunks, crisp passes, bouncing dribbles) and **Volleyball** (explosive spikes, diving digs, silent teamwork without holding the ball!).',
    definitions: [
      { term: 'Basketball', meaning: 'Court invasion game played **5 vs 5** aiming to shoot the ball through the opponent’s **3.05 m high hoop**.' },
      { term: 'Travelling', meaning: 'Basketball violation: taking **more than two steps** without dribbling while holding the ball.' },
      { term: 'Double Dribble', meaning: 'Dribbling with **both hands simultaneously** OR stopping a dribble and starting to dribble again.' },
      { term: 'Volleyball', meaning: 'Non-contact net game played **6 vs 6** sending the ball over the net in **maximum 3 team touches**.' },
      { term: 'Forearm Pass (Dig)', meaning: 'Bumping a low hard serve upward cleanly using flat joined forearms.' },
      { term: 'Set (Overhead Volley)', meaning: 'Using soft cupped fingertips above the forehead to lift the ball smoothly for an attacker’s spike.' },
    ],
    formulas: [
      { label: 'Volleyball 3-Touch Team Rhythm', expression: 'Touch 1: DIG (Pass)  →  Touch 2: SET (Volley)  →  Touch 3: SPIKE (Attack Over Net)', notes: 'One player may NEVER hit the ball twice in a row (except after a block)!' },
    ],
    notes: [
      'A quick scoring guide in **Basketball**: Free throw = **1 pt**, normal field goal = **2 pts**, shot behind the arc = **3 pts**!',
    ],
    sections: [
      {
        heading: 'Core Basketball Skills & Court Discipline',
        paragraphs: [
          'Master **low controlled dribbling** (fingertips, never slapping flat palms!), crisp **chest pass**, **bounce pass**, **overhead pass**, **set shot**, and **lay-up**. Avoid pushing, grabbing, or hacking shooters (**personal fouls**).',
        ],
      },
      {
        heading: 'Volleyball Rotation & Service Basics',
        paragraphs: [
          'Serve cleanly underhand or overhand behind the end line. Every time a team wins back the serve (**side-out**), all six players rotate **clockwise** one position so everyone learns both front-row spiking and back-row defence!',
        ],
      },
    ],
    typesList: [
      { name: 'Basketball Passes', description: 'Chest pass (fast direct), Bounce pass (past tall defenders), Overhead pass (long outlet).' },
      { name: 'Basketball Scoring', description: '1 pt free throw; 2 pts inside arc; 3 pts outside three-point arc.' },
      { name: 'Volleyball Core Touches', description: 'Serve, Forearm Dig, Overhead Set, Spike, and Two-Hand Block.' },
      { name: 'Volleyball Sets', description: 'Rally-point scoring—matches usually first to 25 points (win by 2).' },
    ],
    characteristics: [
      'Basketball demands relentless stamina, quick hands, and agile footwork.',
      'Volleyball develops explosive jumping, calm communication, and fingertip touch.',
      'Both teach seamless non-selfish passing under pressure.',
      'Neither allows violent tackling or tripping.',
    ],
    advantages: [
      'Compact courts fit neatly into urban school compounds.',
      'Fast scores keep crowds energized and players fully engaged.',
      'Builds ambidextrous hand-eye coordination and teamwork.',
    ],
    disadvantages: [
      'Unguarded concrete outdoor courts cause harsh scrapes on falls.',
      'Poor landing form under nets causes ankle sprains.',
    ],
    table: {
      title: 'Basketball vs Volleyball Snapshot',
      headers: ['Feature', 'Basketball', 'Volleyball'],
      rows: [
        ['Players On Court', '5 per team', '6 per team'],
        ['Contact Allowed?', 'Limited (no fouling)', 'Zero contact (net separates)'],
        ['Max Touches', 'Unlimited team touches (dribble)', 'Max 3 touches per side'],
        ['Key Violation', 'Travelling / Double dribble', 'Carry / 4 hits / Net touch'],
        ['Scoring', '1, 2, or 3 points', 'Rally point to 25 (lead by 2)'],
      ],
    },
    diagram: {
      title: 'Volleyball 3-Hit Attack Pattern',
      ascii: 'Opponent Serve ---> [1. DIG (Back)] ---> [2. SET (Front)] ---> [3. SPIKE ===> OVER NET]',
      description: 'Controlled teamwork turns a hard incoming serve into an unstoppable three-touch counterattack.',
    },
    workedExamples: [
      {
        problem: 'During a basketball game, Tobi stops dribbling, picks up the ball to look around, decides nobody is open, and starts dribbling again. What violation is this?',
        steps: [
          'Once a player **stops dribbling and holds the ball**, they may only **pass or shoot**.',
          'Resuming a dribble violates the **Double Dribble** rule.',
        ],
        answer: 'Double Dribble — possession turns over to the opposing team.',
      },
    ],
    keyPoints: [
      'Basketball: 5 players/side; scoring 1/2/3 pts; avoid travelling & double dribble.',
      'Volleyball: 6 players/side; max 3 hits/side; rotate clockwise when winning serve.',
      'Call “MINE!” loudly in volleyball to prevent teammate collisions.',
    ],
    topicSummary: 'Basketball and volleyball reward crisp passing, agile footwork, disciplined rules, and constant team communication.',
    practiceQuestions: [
      { question: 'How many players per team play on court at once in Basketball?', options: ['4', '5', '6', '11'], answer: '5', explanation: 'Basketball is strictly 5 vs 5 on the court.' },
      { question: 'How many maximum team hits are allowed to return a Volleyball over the net?', options: ['1', '2', '3', '5'], answer: '3', explanation: 'Sides get up to 3 touches (not including a legal block).' },
      { question: 'Taking more than two steps in Basketball without dribbling is called:', options: ['Travelling', 'Rebound', 'Lay-up', 'Spike'], answer: 'Travelling', explanation: 'Travelling hands possession immediately to the opponent.' },
      { question: 'How many points is a successful Basketball shot behind the arc worth?', options: ['1 pt', '2 pts', '3 pts', '5 pts'], answer: '3 pts', explanation: 'Long-range arc shots earn 3 points.' },
      { question: 'Which direction do Volleyball players rotate when winning back the serve?', options: ['Counter-clockwise', 'Clockwise', 'Randomly', 'Never rotate'], answer: 'Clockwise', explanation: 'All six players shift one spot clockwise.' },
      { question: 'Passing a low incoming serve off joined flat forearms is called a:', options: ['Spike', 'Dig / Forearm pass', 'Dribble', 'Serve'], answer: 'Dig / Forearm pass', explanation: 'The forearm bump/dig stabilizes fast low balls safely.' },
    ],
  },
  {
    id: 'ng-phe-t2-s14',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 14,
    title: 'Table Tennis & Badminton',
    summary: 'Exploring lightning-fast racket sports—equipment, grips, serves, scoring rules, and footwork in Table Tennis and Badminton.',
    readMinutes: 9,
    introduction:
      'Think Nigeria’s **Aruna Quadri** spinning lightning forehands across a blue ping-pong table! **Table tennis** and **badminton** sharpen reflex speed, wrist precision, and tactical placement far faster than almost any other sport.',
    definitions: [
      { term: 'Table Tennis (Ping-Pong)', meaning: 'Indoor racket sport using lightweight paddles and a hollow 40 mm plastic ball across a divided table net.' },
      { term: 'Badminton', meaning: 'Net racket sport striking a feathered or nylon **shuttlecock** across a high net without letting it touch the ground.' },
      { term: 'Shakehand Grip', meaning: 'Most popular Table Tennis grip held naturally like shaking someone’s hand with index finger supporting the back blade.' },
      { term: 'Let', meaning: 'Replay point called in Table Tennis when a legal serve **clips the net** and still lands safely on the opponent’s court.' },
      { term: 'Smash', meaning: 'Explosive overhead downward strike in Badminton aiming to end the rally immediately.' },
      { term: 'Deuce', meaning: 'Tied endgame score (10–10 in Table Tennis; 20–20 in Badminton) requiring a **2-point lead** to win.' },
    ],
    formulas: [
      { label: 'Modern Game Scoring', expression: 'Table Tennis: First to 11 pts (2 serves each)  |  Badminton: First to 21 pts (lead by 2)', notes: 'Both sports use **rally scoring**—a point is awarded on every single rally!' },
    ],
    notes: [
      'A classic **Table Tennis serve rule**: toss the ball **open-palmed straight UP at least 16 cm** before striking it so the receiver clearly sees the toss!',
    ],
    sections: [
      {
        heading: 'Mastering Basic Strokes',
        paragraphs: [
          'In **Table Tennis**, combine **push** (under-spin control), **forehand drive**, **backhand block**, and **topspin loop**. In **Badminton**, alternate high deep **clear**, soft gentle **drop shot** near the net, **net lift**, and sharp **overhead smash**.',
        ],
      },
      {
        heading: 'Why Footwork Beats Arm Speed Alone',
        paragraphs: [
          'Always return quickly to the **ready base position** on the balls of your feet between shots—staying flat-footed forces awkward stretched lunges and unforced errors!',
        ],
      },
    ],
    typesList: [
      { name: 'Table Tennis Grips', description: 'Shakehand (balanced forehand/backhand) and Penhold (agile close wrist).' },
      { name: 'Badminton Strokes', description: 'Clear (deep back), Drop (soft front), Smash (steep attack), Drive (flat fast).' },
      { name: 'Singles vs Doubles', description: '1 vs 1 or 2 vs 2 alternating hits in Table Tennis doubles.' },
      { name: 'Shuttlecock Types', description: 'Feather shuttles (pro indoor speed) vs durable plastic nylon shuttles (school practice).' },
    ],
    characteristics: [
      'Zero physical body contact—pure skill, deception, and reflexes.',
      'Playable cleanly indoors unaffected by rain or mud.',
      'Safe fun across all ages and genders.',
      'Rapid rally points reward calm focus on every serve.',
    ],
    advantages: [
      'Sharpens eye–hand coordination and split-second decision making.',
      'Low injury rate compared to heavy tackling sports.',
      'Accessible year-round in compact halls or verandas.',
    ],
    disadvantages: [
      'Outdoor wind blows light plastic balls and badminton shuttles wildly.',
      'Cheap brittle paddles lose rubber spin quickly.',
    ],
    table: {
      title: 'Table Tennis vs Badminton Rules',
      headers: ['Feature', 'Table Tennis', 'Badminton'],
      rows: [
        ['Projectile', '40 mm hollow plastic ball', 'Feather / nylon shuttlecock'],
        ['Ball Bounce?', 'YES (once on table)', 'NO (must hit before landing)'],
        ['Game Winning Score', '11 points (win by 2)', '21 points (win by 2, cap 30)'],
        ['Serve Rotation', 'Every 2 points', 'Winner of rally serves next'],
        ['Net Clip on Serve', '“Let” — replay serve', 'Play continues if it lands in!'],
      ],
    },
    diagram: {
      title: 'Tactical Badminton Shot Placement',
      ascii: '   [DROP]   (softly just over net)\n  === NET ===\n   [CLEAR]  (deep high corner forcing opponent back)\n   [SMASH]  (steep fast attack downward!)',
      description: 'Mixing deep clears with gentle net drops forces opponents to run continuously until an opening opens for a smash.',
    },
    workedExamples: [
      {
        problem: 'In a Table Tennis singles match, the score is tied at 10–10. Player A wins the next point (11–10). Does Player A win the game immediately?',
        steps: [
          'Check **Deuce rule**: at 10–10, a player must lead by **2 clear points**.',
          'Score is 11–10 (only a 1-point lead), so play continues with **1 serve each** until someone leads by 2 (e.g., 12–10).',
        ],
        answer: 'No — play continues until one player wins by 2 clear points (e.g., 12–10).',
      },
    ],
    keyPoints: [
      'Table Tennis plays to 11 points (switches serve every 2 points); Badminton plays to 21.',
      'Never let a badminton shuttlecock touch the floor; table tennis balls bounce once.',
      'A net-clipping legal Table Tennis serve is replayed as a “let.”',
    ],
    topicSummary: 'Table tennis and badminton build dazzling reflexes, tactical placement, fair sportsmanship, and lifelong indoor fitness.',
    practiceQuestions: [
      { question: 'How many points win a standard Table Tennis game (minimum 2-pt lead)?', options: ['7', '11', '15', '25'], answer: '11', explanation: 'Modern Table Tennis games run first to 11 points.' },
      { question: 'What is the feathered or nylon projectile used in Badminton called?', options: ['Puck', 'Shuttlecock', 'Baton', 'Javelin'], answer: 'Shuttlecock', explanation: 'Badminton uses a lightweight conical shuttlecock.' },
      { question: 'A legal Table Tennis serve that clips the net and lands in is called a:', options: ['Fault', 'Let (replay)', 'Smash', 'Deuce'], answer: 'Let (replay)', explanation: 'Net-touching good serves are replayed with no penalty.' },
      { question: 'Which Badminton stroke sends the shuttle steeply downward to win fast?', options: ['Drop', 'Smash', 'Clear', 'Lob'], answer: 'Smash', explanation: 'A smash delivers maximum downward attacking speed.' },
      { question: 'Which grip is the MOST common in modern Table Tennis?', options: ['Two-hand bat', 'Shakehand grip', 'Fist hold', 'Overhead pinch'], answer: 'Shakehand grip', explanation: 'Shakehand balances strong forehands and backhands equally.' },
      { question: 'How many points win a standard Badminton game (unless deuce)?', options: ['11', '15', '21', '30'], answer: '21', explanation: 'Badminton uses rally-point scoring to 21 (lead by 2, capped at 30).' },
    ],
  },
  {
    id: 'ng-phe-t2-s15',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 15,
    title: 'Gymnastics & Floor Exercises',
    summary: 'Practising safe foundational gymnastics—forward roll, backward roll, balances, cartwheel, flexibility stretches, mats, and responsible spotting.',
    readMinutes: 9,
    introduction:
      'Gymnastics trains **total body control**—blending strength, grace, flexibility, and courage! Even simple school floor exercises like a smooth **forward roll** or balanced **arabesque** build rock-solid coordination for every other sport.',
    definitions: [
      { term: 'Gymnastics', meaning: 'Athletic discipline performing controlled strength, balance, flexibility, and tumbling routines on floor mats or apparatus.' },
      { term: 'Floor Exercise', meaning: 'Linked sequence of rolls, balances, leaps, and turns performed across padded **floor mats**.' },
      { term: 'Forward Roll', meaning: 'Tucked somersault rolling smoothly over the **rounded shoulders/upper back**—NEVER resting weight directly on the top of the head!' },
      { term: 'Spotting', meaning: 'Attentive safety assistance by a trained teacher or partner ready to catch or guide a learner safely.' },
      { term: 'Static Balance', meaning: 'Holding a steady artistic pose completely still for **3–5 seconds** (e.g., V-sit, stork balance, headstand).' },
      { term: 'Cartwheel', meaning: 'Sideways tumbling turn cycling cleanly: **Hand → Hand → Foot → Foot** along one straight line.' },
    ],
    formulas: [
      { label: 'Safe Forward Roll Golden Rule', expression: 'Squat Low  →  Hands Flat  →  Tuck Chin Tight to Chest  →  Roll on Upper Back  →  Stand Without Hands', notes: 'Tucking your chin protects your delicate neck bones from impact!' },
    ],
    notes: [
      'ALWAYS perform tumbling and rolls on **thick clean gymnastics mats**—never attempt backward rolls or handstands on bare concrete!',
    ],
    sections: [
      {
        heading: 'Linking Moves Into a Neat Routine',
        paragraphs: [
          'Good gymnastics looks effortless: **Start with a crisp salute/pose** → add a **forward roll** → rise smoothly into a **stork balance** (hold 3 sec) → transition to a **cartwheel** → **finish tall with arms raised and smile!**',
        ],
      },
      {
        heading: 'Safety and Warm-Up Checklist',
        paragraphs: [
          'Remove watches, belts, glasses (if safe), and loose coins; tie back long hair; warm wrists, neck, ankles, and back thoroughly; space mats well clear of walls and desks; and **never try advanced flips without qualified spotting**.',
        ],
      },
    ],
    typesList: [
      { name: 'Locomotor Rolls', description: 'Log roll, forward roll, backward roll, shoulder roll.' },
      { name: 'Balances', description: 'Stork stand (1 leg), arabesque/scale, V-sit, bridge, supported tripod.' },
      { name: 'Agility Skills', description: 'Bunny hops, cartwheel, frog jump, straight stretch jump.' },
      { name: 'Vaulting & Apparatus (Advanced)', description: 'Vaulting box, parallel bars, balance beam—always supervised.' },
    ],
    characteristics: [
      'Combines flexibility, explosive core strength, and aesthetic poise.',
      'Demands razor-sharp focus and calm breathing during balances.',
      'Clean straight toes and extended fingertips polish every pose.',
      'Progressive training moves strictly from simple to advanced.',
    ],
    advantages: [
      'Develops unmatched spatial awareness (knowing where your body is in air).',
      'Builds core strength protecting spines against future back pain.',
      'Boosts courage, self-discipline, and body control across sports.',
    ],
    disadvantages: [
      'Performing on hard unpadded floors risks wrist and head injuries.',
      'Unsupervised flips or neck rolls carry severe spinal injury risk.',
    ],
    table: {
      title: 'Key Foundational Floor Exercises',
      headers: ['Exercise', 'Main Skill Tested', 'Top Safety Cue'],
      rows: [
        ['Forward Roll', 'Tumbling & tuck control', 'Tuck chin tightly; roll over upper back'],
        ['Backward Roll', 'Momentum & arm push', 'Push firmly off palms beside ears'],
        ['Stork / Scale Balance', 'Static equilibrium', 'Fix eyes steadily on one floor spot'],
        ['Cartwheel', 'Hand–foot timing', 'Straight line: Hand-Hand-Foot-Foot'],
      ],
    },
    diagram: {
      title: 'Cartwheel Straight-Line Footwork',
      ascii: 'Start Facing -> [H1] -> [H2] -> [F1] -> [F2] -> Finish Tall!\n                 (All four touches line up straight!)',
      description: 'Steady straight placement keeps a cartwheel balanced, crisp, and graceful.',
    },
    workedExamples: [
      {
        problem: 'A student feels sharp discomfort on the top of their head whenever trying a forward roll. Which technique mistake are they making?',
        steps: [
          'Their chin is lifted forward, placing body weight onto the **crown of the skull and neck**.',
          'Fix: look straight down at the belly button (**tuck chin tightly**), push lightly off hands, and land smoothly across the **broad curved upper back/shoulders**.',
        ],
        answer: 'Failing to tuck the chin — keep chin pressed to chest so weight rolls over the upper back, never the head.',
      },
    ],
    keyPoints: [
      'Tuck your chin tightly to your chest during every forward roll to protect the neck.',
      'Always practise gymnastics on clean padded mats with qualified spotting.',
      'Stare steadily at one still point to hold balances smoothly for 3–5 seconds.',
    ],
    topicSummary: 'Foundational gymnastics floor exercises build supreme agility, balance, core strength, and grace when performed safely on mats.',
    practiceQuestions: [
      { question: 'Why MUST you tuck your chin to your chest during a forward roll?', options: ['To look shorter', 'To protect the neck and roll smoothly over the upper back', 'To spin sideways', 'To stop breathing'], answer: 'To protect the neck and roll smoothly over the upper back', explanation: 'Tucking prevents body weight from landing dangerously on top of the head.' },
      { question: 'Assisting a gymnast safely during learning is called:', options: ['Dribbling', 'Spotting', 'Vaulting', 'Serving'], answer: 'Spotting', explanation: 'Spotters guide balance and prevent sudden falls.' },
      { question: 'What is the clean touch sequence in a Cartwheel?', options: ['Foot–Foot–Hand–Hand', 'Hand–Hand–Foot–Foot', 'Head–Knee–Foot', 'Jump–Roll–Sit'], answer: 'Hand–Hand–Foot–Foot', explanation: 'Hands land sequentially followed cleanly by both feet.' },
      { question: 'Holding a still balanced pose on one leg for 3–5 seconds is a:', options: ['Dynamic sprint', 'Static balance', 'False start', 'Relay'], answer: 'Static balance', explanation: 'Static balance maintains steady equilibrium without moving.' },
      { question: 'Which surface is SAFE for school floor exercises?', options: ['Bare concrete courtyard', 'Padded clean gymnastics mats', 'Stony gravel', 'Wet slippery tiles'], answer: 'Padded clean gymnastics mats', explanation: 'Mats cushion impacts and safeguard joints and spines.' },
      { question: 'Which simple trick steadies balance during a stork stand?', options: ['Closing both eyes', 'Fixing gaze on one still spot ahead', 'Waving wildly', 'Holding breath'], answer: 'Fixing gaze on one still spot ahead', explanation: 'Visual anchoring greatly improves inner-ear balance.' },
    ],
  },
  {
    id: 'ng-phe-t2-s16',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Second Term',
    order: 16,
    title: 'Traditional Nigerian Games',
    summary: 'Celebrating joyful heritage games—Ayo (Oware), Dambe, Kokawa wrestling, Suwe, Boju-Boju, and Ten-Ten—and their rich physical, mental, and social value.',
    readMinutes: 8,
    introduction:
      'Long before smartphones and consoles arrived, Nigerian compounds echoed with joyful laughter over **Ayo boards, Suwe squares, Ten-Ten claps, Boju-Boju chase, and Kokawa wrestling rings**! These heritage games sharpen BOTH quick minds and strong bodies.',
    definitions: [
      { term: 'Traditional Games', meaning: 'Indigenous play activities passed across generations using minimal local items while building fitness, wits, and unity.' },
      { term: 'Ayo / Oware (Mancala)', meaning: 'Strategic carved wooden board game (12 pits + 48 seeds) sharpening mental counting, planning, and patience.' },
      { term: 'Suwe (Hopscotch)', meaning: 'Chalk-grid hopping game improving **one-leg balance, accuracy, and leg strength**.' },
      { term: 'Ten-Ten', meaning: 'Lively clapping/foot-matching game testing **speed, rhythm, anticipation, and coordination**.' },
      { term: 'Kokawa / Mgba', meaning: 'Traditional northern (**Kokawa**) and eastern Igbo (**Mgba**) grappling/wrestling celebrating strength, agility, and honour.' },
      { term: 'Boju-Boju', meaning: 'Yoruba moonlight hide-and-seek song game building observation, stealth, and sprint reaction.' },
    ],
    formulas: [
      { label: 'Core Value of Heritage Games', expression: 'Low / Zero Cost  +  High Movement / Brain Strategy  +  Community Bonding  =  Timeless Wellness', notes: 'No electricity, Wi-Fi, or expensive gear required!' },
    ],
    notes: [
      'Traditional games enforce **strict honour**: in **Mgba / Kokawa**, wrestlers immediately respect the referee and shake hands cleanly after a fair fall!',
    ],
    sections: [
      {
        heading: 'Physical vs Mental Traditional Games',
        paragraphs: [
          'Games like **Ayo, Whot, and Draft** sharpen memory, arithmetic, and strategic patience (**mental games**), while **Suwe, Ten-Ten, Kokawa, Boat Regattas, and Langa** build cardio stamina, leg power, balance, and sharp reflexes (**physical games**).',
        ],
      },
      {
        heading: 'Why We Must Preserve Nigerian Games',
        paragraphs: [
          'Modern screen habits leave too many teenagers inactive indoors. Reviving traditional games at school sports days reconnects youth with grandparents, trims screen addiction, and celebrates Nigeria’s rich cultural unity.',
        ],
      },
    ],
    typesList: [
      { name: 'Ayo Olopon (South-West)', description: 'Classic 2-player seed-sowing strategy game demanding rapid mental subtraction.' },
      { name: 'Suwe & Ten-Ten', description: 'Agile childhood playground favourites needing only chalk, stone, hands, and feet.' },
      { name: 'Kokawa / Mgba Wrestling', description: 'Athletic cultural wrestling arenas supervised strictly on soft sand rings.' },
      { name: 'Langa (North)', description: 'Hopping balancing game competing on one tucked leg inside marked bounds.' },
    ],
    characteristics: [
      'Uses free or local handcrafted items (wood, seeds, chalk, soft sand).',
      'Accompanied often by rhythmic singing, drumming, and clapping.',
      'Teaches honest turn-taking, counting, and gracious losing.',
      'Easily adaptable for inclusive mixed-age neighbourhood play.',
    ],
    advantages: [
      'Zero cost—playable anywhere in villages or cities.',
      'Combats sedentary lifestyles and promotes real-world friendships.',
      'Preserves proud indigenous languages, chants, and heritage.',
    ],
    disadvantages: [
      'Hard rough ground or unpadded wrestling risks avoidable scrapes.',
      'Older generations risk forgetting rules if youth stop playing them.',
    ],
    table: {
      title: 'Famous Traditional Nigerian Games Guide',
      headers: ['Game', 'Region / Popularity', 'Type', 'Key Skill Built'],
      rows: [
        ['Ayo / Oware', 'Yoruba / West Africa', 'Board strategy', 'Mental math & foresight'],
        ['Suwe', 'Nationwide', 'Hopscotch physical', 'Single-leg balance & precision'],
        ['Ten-Ten', 'Nationwide', 'Rhythm / reflex', 'Coordination & anticipation'],
        ['Boju-Boju', 'Yoruba / Nationwide', 'Hide & seek', 'Observation & sprinting'],
        ['Kokawa / Mgba', 'Hausa / Igbo', 'Sand wrestling', 'Core strength & sportsmanship'],
      ],
    },
    diagram: {
      title: 'Two Benefits of Traditional Games',
      ascii: '   [STRATEGIC GAMES: Ayo] ---> Sharp Math, Memory & Patience\n   [ACTIVE GAMES: Suwe / Langa / Ten-Ten] ---> Balance & Stamina',
      description: 'Traditional play trains BOTH agile bodies and sharp tactical brains without screens or heavy expense.',
    },
    workedExamples: [
      {
        problem: 'A PE teacher wants an engaging 20-minute recess game requiring zero balls or money that boosts leg balance. Suggest two Nigerian traditional games.',
        steps: [
          'Draw chalk boxes on flat soil for **Suwe (hopscotch)** — single-leg hopping balance.',
          'Run **Ten-Ten** or **Langa** (one-leg hopping balance game) in safe pairs/teams.',
        ],
        answer: 'Suwe (hopscotch) and Langa — both require almost zero equipment and sharpen single-leg balance and agility.',
      },
    ],
    keyPoints: [
      'Ayo sharpens arithmetic and strategy; Suwe, Langa, and Ten-Ten boost balance and agility.',
      'Traditional wrestling (Kokawa / Mgba) must take place safely on soft sand under supervision.',
      'Heritage games promote zero-cost fitness, laughter, and cultural pride.',
    ],
    topicSummary: 'Traditional Nigerian games unite timeless fun, sharp minds, agile bodies, and cultural heritage at zero cost.',
    practiceQuestions: [
      { question: 'Which carved wooden Nigerian board game uses 12 pits and 48 seeds?', options: ['Suwe', 'Ayo / Oware', 'Langa', 'Ten-Ten'], answer: 'Ayo / Oware', explanation: 'Ayo is a celebrated African counting and strategy board game.' },
      { question: 'Suwe is the Nigerian name for which balance-building game?', options: ['Football', 'Hopscotch', 'Badminton', 'Wrestling'], answer: 'Hopscotch', explanation: 'Suwe hops cleanly through chalk-drawn grid squares.' },
      { question: 'Traditional wrestling in northern and Igbo cultures is called:', options: ['Kokawa and Mgba', 'Ayo and Draft', 'Boju-Boju', 'Whot'], answer: 'Kokawa and Mgba', explanation: 'Kokawa (north) and Mgba (Igbo) honour strength and fair play.' },
      { question: 'Which active game pairs rhythmic hand-clapping with quick foot matching?', options: ['Ten-Ten', 'Chess', 'Ayo', 'Table tennis'], answer: 'Ten-Ten', explanation: 'Ten-Ten trains anticipation, rhythm, and rapid footwork.' },
      { question: 'Boju-Boju is a lively traditional version of:', options: ['Hide-and-seek', 'Swimming', 'Shot put', 'Table tennis'], answer: 'Hide-and-seek', explanation: 'Players hide silently while the seeker chants and hunts.' },
      { question: 'Why should traditional games be encouraged in schools today?', options: ['Uses heavy electricity', 'Builds low-cost fitness, mental wits, and cultural pride', 'Causes screen fatigue', 'Eliminates teamwork'], answer: 'Builds low-cost fitness, mental wits, and cultural pride', explanation: 'Heritage play strengthens body, brain, friendships, and identity.' },
    ],
  },
];
