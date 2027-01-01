import type { ExtraSubjectTopic } from '../../types';

export const ICT_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-ict-t3-s1',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 17,
    title: 'Computer Networks (LAN, MAN, WAN)',
    summary:
      'Networking benefits, geographic scales (PAN, LAN, MAN, WAN), network topologies (Star, Bus, Ring, Mesh), media (UTP, Fibre-Optic, Wi-Fi), and hardware (Router, Switch, NIC).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Sending an email across Lagos or sharing one laser printer among thirty desktops inside your school ICT lab works ONLY because independent computers talk along structured Computer Networks! Understanding PAN, LAN, MAN, and WAN—alongside Switches, Routers, Fibre-Optic glass cables, and Star topologies—reveals the physical backbone holding the digital world together.',
    definitions: [
      { term: 'Computer Network', meaning: 'Two or more interconnected computing devices linked via cable or wireless waves to share data, printers, storage, and internet access.' },
      { term: 'LAN (Local Area Network)', meaning: 'High-speed private network spanning one building, school lab, or office floor using Ethernet switches and Wi-Fi.' },
      { term: 'MAN vs WAN', meaning: 'A MAN (Metropolitan Area Network) links campuses across one city; a WAN (Wide Area Network) connects cities, countries, and continents (the Internet is the ultimate WAN!).' },
      { term: 'Network Topology', meaning: 'Physical or logical layout pattern arranging devices and cables—principally Star, Bus, Ring, and Mesh.' },
      { term: 'Switch vs Router', meaning: 'A Switch connects computers cleanly inside ONE LAN using MAC addresses; a Router forwards packets BETWEEN separate networks/LANs and the Internet using IP addresses.' },
    ],
    formulas: [
      { label: 'Network Scale Progression', expression: 'PAN (~10 m Bluetooth)  <  LAN (School/Office)  <  MAN (Citywide)  <  WAN (National/Global Internet)', notes: 'Wait: PAN = Personal Area Network (earbuds to phone); LAN stays inside one home/campus!' },
      { label: 'Essential Hardware Roles', expression: 'NIC (Network Card on PC)  -->  Switch (Links PCs Inside LAN)  -->  Router/Modem (Links LAN to External ISP WAN)', notes: 'Replace an ancient dumb Hub (broadcasts to everyone) with an intelligent Switch (sends privately to target port!).' },
    ],
    sections: [
      {
        heading: 'Network Scales (PAN, LAN, MAN, WAN) and Transmission Media',
        paragraphs: [
          'Every network runs across Wired or Wireless media: UTP Ethernet copper cables (cheap, up to 100 m inside labs), Coaxial cable, and hair-thin Fibre-Optic glass strands carrying blazing light pulses over kilometres immune to electrical interference! Wireless links include short-range Bluetooth (PAN), campus Wi-Fi radio, and long-range 4G/5G cellular & satellite beams.',
          'Organizations network machines to share expensive laser printers, maintain one central secure student database, cut software licensing hassle, and collaborate instantaneously across rooms or continents.',
        ],
      },
      {
        heading: 'Network Topologies: Star, Bus, Ring, and Mesh',
        paragraphs: [
          'In a Bus topology, every PC taps one shared backbone cable with terminators at both ends—cheap initially, yet one broken main cable kills the ENTIRE lab! In a Ring topology, signals travel one direction computer-to-computer cleanly, yet any cut PC or cord breaks the circle unless dual-ring redundancy exists.',
          'Modern schools overwhelmingly use Star topology: every workstation plugs straight into one central Switch. If Workstation 12’s cable snaps, Stations 1–11 and 13–30 keep working without interruption—only central Switch power failure drops the star!',
        ],
      },
    ],
    typesList: [
      { name: 'Star Topology (Modern Lab Standard)', description: 'All nodes connect individually to a central Switch.', example: 'Faulty single cable breaks ONLY that 1 PC!' },
      { name: 'Bus & Ring Topologies', description: 'Shared single linear backbone (Bus) vs closed loop node-to-node chain (Ring).', example: 'Cheap to wire initially; single main break disrupts all.' },
      { name: 'Mesh Topology', description: 'Multiple redundant cross-links between nodes (used on Internet backbone routers).', example: 'Survives cut cables cleanly by rerouting automatically.' },
    ],
    characteristics: [
      'Every network-ready computer carries a unique factory MAC address burned onto its NIC.',
      'Fibre-Optic cables carry pulses of light—immune to lightning electromagnetic noise.',
      'A Switch routes frames intelligently to the specific destination port; a Router bridges different networks via IP.',
      'Client-Server networks centralize logins on one server; Peer-to-Peer networks treat small PCs equally.',
    ],
    advantages: [
      'Resource sharing: thirty students print cleanly to ONE shared network laser printer.',
      'Central backups protect school records in one locked server room.',
      'Instant digital collaboration across classrooms, branches, and global cities.',
    ],
    disadvantages: [
      'Shared networks spread Worms rapidly unless protected by firewalls and patches.',
      'Server or central Star Switch failure stalls dependent client machines.',
      'Initial cabling, switches, and skilled network setup cost more than standalone PCs.',
    ],
    table: {
      title: 'LAN vs MAN vs WAN & Topologies Overview',
      headers: ['Network / Topology', 'Coverage / Layout', 'Key Advantage', 'Main Vulnerability'],
      rows: [
        ['LAN (Local Area)', 'One room, building, or school block', 'Very fast (1–10 Gbps), cheap UTP/Wi-Fi', 'Limited distance (~100 m per copper hop)'],
        ['MAN (Metropolitan)', 'Across a single city (university/bank branches)', 'High-speed citywide fibre sharing', 'Costly civic trenching & maintenance'],
        ['WAN (Wide Area)', 'Countries / continents (e.g., Internet)', 'Unites global branches seamlessly', 'Higher latency & ISP subscription fees'],
        ['Star Topology', 'Dedicated drop cables to central Switch', 'Easy troubleshooting; single break isolated', 'Needs more cable; stops if central Switch fails'],
      ],
    },
    diagram: {
      title: 'Star LAN Connected via Router to External WAN',
      ascii: `  [PC 1]   [PC 2]   [Printer]\n     \\       |       /\n      +--[SWITCH]--+-----> [ROUTER / MODEM] ===Fibre/4G===> [INTERNET (WAN)]`,
      description: 'Each lab device connects privately to the Switch (Star topology), while the Router gateways traffic safely to external ISP networks.',
    },
    workedExamples: [
      {
        problem: 'Student 7 accidentally wheels a chair over his desk’s Ethernet cord and severs it inside a 25-PC lab wired in Star topology. How many lab computers lose connection, and how would Bus topology differ?',
        steps: [
          'Step 1 (Star Topology): Each PC has an isolated spoke directly into the Switch -> ONLY Student 7’s PC disconnects; the other 24 keep working cleanly!',
          'Step 2 (Bus Topology Comparison): Had the main linear backbone snapped, signal reflections would crash ALL 25 computers simultaneously.',
        ],
        answer: 'Star: ONLY 1 PC disconnects (the other 24 keep working); Bus backbone break: ALL 25 fail.',
      },
      {
        problem: 'A Nigerian bank runs (a) 18 computers inside its Ikeja branch connected to one printer, (b) links 12 branches across Lagos State via city fibre, and (c) links Lagos, Abuja, London, and New York offices. Classify each network scale and pick the device linking Ikeja LAN to the outside.',
        steps: [
          '(a) Single Ikeja building -> LAN.',
          '(b) Branches spanning Lagos metropolis -> MAN.',
          '(c) Multi-country global links -> WAN.',
          'Gateway device bridging Ikeja LAN to outside WAN -> Router.',
        ],
        answer: '(a) LAN; (b) MAN; (c) WAN; Boundary gateway device = Router.',
      },
    ],
    keyPoints: [
      'Networks span PAN (personal), LAN (single building/school), MAN (city), and WAN (national/global).',
      'Modern offices and labs favour Star topology around a central Switch for fault isolation.',
      'Switches forward traffic inside a LAN; Routers connect distinct networks and the Internet.',
      'Fibre-Optic cables transmit light pulses with far higher speed and distance than copper UTP.',
      'Networking enables shared printers, central databases, and seamless team communication.',
    ],
    topicSummary:
      'Understanding PAN, LAN, MAN, WAN, Star/Bus/Ring/Mesh topologies, and Switch/Router hardware reveals how school labs and the global Internet move data reliably.',
    practiceQuestions: [
      { question: 'Distinguish LAN, MAN, and WAN by geographic scope with one example each.', answer: 'LAN covers one room/building (school ICT lab); MAN spans a city (inter-campus municipal network); WAN covers countries/continents (the Internet).', explanation: 'Scale dictates cabling type and ISP involvement.' },
      { question: 'Why has Star topology replaced Bus topology in modern computer labs?', answer: 'In Star topology, one broken cable disables only that single desk rather than crashing the whole room, and switches avoid signal collisions.', explanation: 'Easy maintenance outweighs slightly higher UTP cable length.' },
      { question: 'State the exact functional difference between a Network Switch and a Router.', answer: 'A Switch links devices inside one local LAN via MAC addresses; a Router connects separate networks together (e.g., school LAN to ISP Internet) using IP addresses.', explanation: 'Most home Wi-Fi boxes combine Switch + Wireless Access Point + Router in one casing.' },
      { question: 'Give two major advantages of Fibre-Optic cable over copper UTP Ethernet cable.', answer: 'Supports multi-gigabit speeds over tens of kilometres without signal loss, and light pulses remain completely immune to electrical/lightning interference.', explanation: 'Copper UTP attenuates beyond 100 metres.' },
      { question: 'What is a NIC (Network Interface Card), and what unique identifier does it carry?', answer: 'Internal/USB hardware adapter enabling a computer to connect to networks; it carries a unique factory MAC address.', explanation: 'No two compliant NICs worldwide share the same MAC address.' },
      { question: 'Name one everyday example of a PAN (Personal Area Network).', answer: 'Pairing wireless Bluetooth earbuds or a smartwatch to a smartphone within ~10 metres.', explanation: 'PAN serves one individual’s immediate workspace.' },
    ],
  },
  {
    id: 'ng-ict-t3-s2',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 18,
    title: 'Internet Services & Browsers',
    summary:
      'Internet vs World Wide Web (WWW), URL anatomy, HTTP vs HTTPS padlock, DNS lookup, Web Browsers vs Search Engines, Email etiquette (To/Cc/Bcc), and Cloud Services.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Notice how people often call "Chrome" the "Internet", or use "Internet" and "World Wide Web" interchangeably—even though they are quite different! The Internet is the global physical network of cables, routers, and satellites, while the World Wide Web (WWW) is just ONE popular service running atop it—right alongside Email, Video Calls, FTP, and Cloud Drives.',
    definitions: [
      { term: 'Internet vs WWW', meaning: 'The Internet is the global infrastructure of interconnected computer networks ("the roads"); the World Wide Web (WWW) is the collection of hyperlinked web pages accessed over HTTP/HTTPS ("the shops along those roads").' },
      { term: 'Web Browser', meaning: 'Client application rendering HTML web pages, images, and portals onto your screen (e.g., Chrome, Firefox, Edge, Safari).' },
      { term: 'Search Engine', meaning: 'Indexed web database service locating websites matching typed keywords (e.g., Google Search, Bing, DuckDuckGo).' },
      { term: 'URL & DNS', meaning: 'URL (Uniform Resource Locator) is a site’s readable web address (https://waec.org.ng/results); DNS (Domain Name System) translates that readable domain into the server’s numeric IP address!' },
      { term: 'HTTPS (Hypertext Transfer Protocol Secure)', meaning: 'Encrypted web protocol marked by a padlock icon protecting passwords and card numbers from eavesdroppers in transit.' },
    ],
    formulas: [
      { label: 'Anatomy of a Full Web URL', expression: 'https://   www.school.edu.ng   /portal/login.html\n[Protocol] + [Domain Name + TLD] + [Server Folder & File Path]', notes: 'Wait: Top-Level Domains (TLDs) reveal site type: .edu.ng (Nigerian school/uni), .gov.ng (government), .org (non-profit), .com (commercial)!' },
      { label: 'Email Recipient Fields', expression: 'TO (Main Action Recipient)  |  CC (Carbon Copy - Visible FYI)  |  BCC (Blind Carbon Copy - Hidden Privacy)', notes: 'ALWAYS use BCC when emailing large parent or club lists so strangers cannot harvest everyone’s email addresses!' },
    ],
    sections: [
      {
        heading: 'Navigating Browsers, DNS, Search Operators, and HTTPS',
        paragraphs: [
          'Typing "google.com" into Chrome triggers DNS ("the Internet’s phonebook") behind the scenes to resolve the human name into an IP number like 142.250.190.46, then Chrome requests the page. Never mix up a Web Browser (the car software installed on your phone: Chrome, Firefox) with a Search Engine (a specific website you visit inside a browser: Google, Bing)!',
          'Smart researchers use exact quotes ("Nigerian 1999 Constitution Section 22") or site filters (site:edu.ng photosynthesis) to find trusted academic sources fast instead of clicking random spam links—and ALWAYS check for "https://" before typing any login password.',
        ],
      },
      {
        heading: 'Email Structure, Cloud Storage, and Real-Time Internet Services',
        paragraphs: [
          'An email address always splits around one @ symbol: Username@MailDomain (e.g., ada.obi2026@gmail.com). Write concise meaningful Subject lines, keep attachments compressed, and never click "Reply All" unnecessarily to 200 recipients.',
          'Cloud platforms (Google Drive, OneDrive, Dropbox) run applications and sync files remotely across phones and laptops, while VoIP/Video platforms (Zoom, Meet, WhatsApp calls) carry live audio/video over Internet packets.',
        ],
      },
    ],
    typesList: [
      { name: 'Information & Web Services', description: 'WWW (HTTP/HTTPS portals), Search Engines, Digital Libraries, RSS/Podcasts.', example: 'Checking JAMB/WAEC portals safely via HTTPS.' },
      { name: 'Communication & Collaboration', description: 'Email (SMTP/IMAP), Instant Messaging, VoIP Video Conferencing, Shared Docs.', example: 'Use BCC for mass parent notices.' },
      { name: 'File Transfer & Cloud Services', description: 'FTP/SFTP file servers, Cloud drives (Google Drive/OneDrive), SaaS web apps.', example: 'Access essays smoothly if your laptop fails.' },
    ],
    characteristics: [
      'A Web Browser can visit websites directly by typing a URL without touching a Search Engine.',
      'DNS maps readable domain names into numeric IP addresses automatically.',
      'HTTPS encrypts data between browser and server; plain HTTP transmits passwords in readable plain text!',
      'Domain endings (.gov.ng, .edu.ng, .mil) help verify institutional authenticity.',
    ],
    advantages: [
      '24/7 access to global textbooks, scholarship portals, and instant video collaboration.',
      'Email delivers formal documents globally in seconds cleanly stamped with date/time.',
      'Search operators filter out irrelevant entertainment hits rapidly during study.',
    ],
    disadvantages: [
      'Unsecured public cafe Wi-Fi over plain HTTP exposes unencrypted traffic to snoopers.',
      'Flooding inboxes with spam and phishing links wastes time and steals passwords.',
      'Reliable cloud tools require steady affordable mobile data or school broadband.',
    ],
    table: {
      title: 'Web Browser vs Search Engine & Email To/Cc/Bcc',
      headers: ['Concept', 'Role', 'Examples / Practical Rule'],
      rows: [
        ['Web Browser', 'Software app installed on device to render HTML/web apps', 'Google Chrome, Mozilla Firefox, Safari, Edge'],
        ['Search Engine', 'Web database ranking pages by typed search keywords', 'Google Search, Bing, DuckDuckGo'],
        ['TO / CC', 'Visible primary and copied email recipients', 'Recipients see each other’s email addresses'],
        ['BCC', 'Hidden copied email recipients', 'Protects privacy on bulk newsletters/parent mails'],
      ],
    },
    diagram: {
      title: 'What Happens When You Open a Website',
      ascii: `1. Type URL in [Browser (Chrome)] ---> 2. [DNS Server] returns IP Address\n                                                   |\n4. Browser Renders Clean Web Page <--- 3. [HTTPS Encrypted Fetch from Web Server]`,
      description: 'DNS translates human domain names into machine IP addresses, and HTTPS secures the round-trip page fetch.',
    },
    workedExamples: [
      {
        problem: 'A message tells Musa to verify his bank card at "http://jamb-nigeria-bonus.free-promo.xyz/login". Spot 3 red flags instantly.',
        steps: [
          'Red Flag 1 (Protocol): Uses unencrypted "http://" instead of secure "https://".',
          'Red Flag 2 (Suspicious Domain): Authentic JAMB portals sit cleanly on official ".gov.ng" domains (e.g., portal.jamb.gov.ng)—NOT ".free-promo.xyz"!',
          'Red Flag 3 (Card Request): Public exam portals never ask for secret bank PINs or promotional bonuses.',
        ],
        answer: 'Phishing trap—spotted via plain http://, bogus .xyz domain instead of .gov.ng, and suspicious card prompt.',
      },
      {
        problem: 'The ICT Club Secretary emails 45 members announcing Saturday’s workshop, copying the Club Patron transparently while keeping members’ personal emails private from one another. Map To, Cc, and Bcc.',
        steps: [
          'Step 1 (TO): Put the Secretary’s own club address or "Undisclosed Recipients".',
          'Step 2 (CC): Put the ICT Club Patron’s official email so everyone knows staff supervision is active.',
          'Step 3 (BCC): Paste all 45 student member addresses cleanly into BCC so no student’s private email leaks to everyone else!',
        ],
        answer: 'TO: Club address; CC: Club Patron; BCC: all 45 member emails.',
      },
    ],
    keyPoints: [
      'The Internet is the global physical network; the World Wide Web (WWW) is the hyperlinked pages running on it.',
      'Web Browsers (Chrome, Firefox) display pages; Search Engines (Google, Bing) index and find pages.',
      'DNS translates readable domains into numeric IPs; HTTPS encrypts traffic safely.',
      'Inspect the root domain (.gov.ng, .edu.ng) carefully before trusting login pages.',
      'Use TO for action, CC for visible awareness, and BCC to protect privacy on bulk emails.',
    ],
    topicSummary:
      'Distinguishing the Internet from WWW, Browsers from Search Engines, reading URL/HTTPS signals cleanly, and applying BCC email privacy make students smart, safe web citizens.',
    practiceQuestions: [
      { question: 'Explain the clear difference between the Internet and the World Wide Web (WWW).', answer: 'The Internet is the worldwide network of cables, routers, and satellites; the WWW is the web-page service accessed over HTTP/HTTPS running atop the Internet.', explanation: 'Email, FTP, and VoIP also use the Internet outside the WWW.' },
      { question: 'Differentiate a Web Browser from a Search Engine with two examples each.', answer: 'A Web Browser is device software displaying pages (Chrome, Firefox); a Search Engine is an indexed site finding matching URLs (Google Search, DuckDuckGo).', explanation: 'You open a Search Engine inside a Web Browser.' },
      { question: 'What duty does DNS perform behind the scenes?', answer: 'Domain Name System translates human-friendly URLs (e.g., waec.org.ng) into numeric IP addresses computers route across.', explanation: 'Works automatically like a global digital phonebook.' },
      { question: 'Why should you NEVER enter passwords on an HTTP site instead of HTTPS?', answer: 'Plain HTTP sends logins unencrypted where attackers on shared Wi-Fi can sniff them, whereas HTTPS encrypts end-to-end.', explanation: 'Check for https:// and valid domain spelling first.' },
      { question: 'Explain why BCC is preferred over CC when mailing 80 external contest registrants.', answer: 'BCC hides every recipient’s email address from strangers, preventing accidental privacy leaks and spam harvesting.', explanation: 'CC exposes the entire address list publicly to all readers.' },
      { question: 'Decode the organization categories behind .edu.ng, .gov.ng, and .org domains.', answer: '.edu.ng = Nigerian educational institutions; .gov.ng = Nigerian government agencies; .org = non-profit organizations.', explanation: 'Domain endings offer vital authenticity clues.' },
    ],
  },
  {
    id: 'ng-ict-t3-s3',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 19,
    title: 'Cybersecurity & Password Hygiene',
    summary:
      'CIA Triad (Confidentiality, Integrity, Availability), Social Engineering & Phishing, strong Passphrases & Password Managers, Two-Factor Authentication (2FA/MFA), and safe Wi-Fi.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Remembering one short password like "123456" or "princess" across your bank app, school portal, and social account is like using one flimsy brass key for your house, classroom, and ATM vault—when ONE minor website leaks, hackers unlock EVERYTHING! Cybersecurity defends both computers and people through strong passphrases, Multi-Factor Authentication, and phishing vigilance.',
    definitions: [
      { term: 'Cybersecurity', meaning: 'Practice of protecting networks, devices, programs, and personal data from unauthorized digital theft, tampering, phishing, or disruption.' },
      { term: 'CIA Triad', meaning: 'Three foundational security goals: Confidentiality (only authorized eyes), Integrity (untampered accurate data), and Availability (accessible when needed).' },
      { term: 'Phishing & Social Engineering', meaning: 'Deceptive emails, SMS ("smishing"), or calls pretending to be banks, schools, or bosses to trick humans into revealing passwords, OTP codes, or card PINs.' },
      { term: '2FA / MFA (Multi-Factor Authentication)', meaning: 'Requiring TWO or more distinct proofs before granting login: Something you KNOW (password) + Something you HAVE (OTP app/phone) or ARE (fingerprint).' },
      { term: 'Firewall', meaning: 'Hardware or software barrier inspecting incoming and outgoing network packets to block unauthorized external connections.' },
    ],
    formulas: [
      { label: 'Three Pillars of Authentication', expression: 'Factor 1: Password (Know)  +  Factor 2: Authenticator App/Token (Have)  +  Factor 3: Fingerprint/Face (Are)', notes: 'Wait: NEVER share your 6-digit SMS or Authenticator OTP code with ANY caller claiming to be a bank staff—real staff NEVER ask for OTPs!' },
      { label: 'Strong Passphrase Formula', expression: '12+ Characters  +  Unpredictable Mix (4 random words + symbols/numbers)  +  Unique Per Site', notes: 'Avoid birthdates, phone numbers, school names, or reusing one password across sites!' },
    ],
    sections: [
      {
        heading: 'The CIA Triad and Human Traps (Phishing & Social Engineering)',
        paragraphs: [
          'Security engineers design every safeguard around the CIA Triad: Confidentiality keeps private medical/exam files encrypted; Integrity uses checksums and permissions so no hacker silently flips a C grade into an A; Availability keeps portals online via UPS power, backups, and DDoS defences.',
          'Most breaches never break math encryption—they trick humans ("Social Engineering")! Phishing messages scream urgent panic ("Your BVN expires in 2 hours—click here NOW!") hoping fear stops you from inspecting the fake sender address or bogus domain name.',
        ],
      },
      {
        heading: 'Password Hygiene, MFA, and Safe Public Wi-Fi Habits',
        paragraphs: [
          'Modern cracking tools guess an 8-letter dictionary password in seconds—whereas a unique 14-character passphrase like "Mango!Bridge-River49" resists brute-force guessing for centuries! Store distinct passwords per website inside a reputable Password Manager rather than scribbling them on sticky notes stuck under monitors.',
          'Always turn on 2FA/MFA (preferring an Authenticator app over easily SIM-swapped SMS) for email, banking, and exam portals, and avoid logging into banks over unencrypted open cafe Wi-Fi.',
        ],
      },
    ],
    typesList: [
      { name: 'Credential Attacks', description: 'Brute-force guessing, Dictionary attacks, Credential Stuffing (reused password leaks).', example: 'Never reuse your email password on gaming forums.' },
      { name: 'Social Engineering Scams', description: 'Email Phishing, SMS Smishing, Voice Vishing ("fake bank customer care").', example: 'Legitimate banks NEVER ask for PIN, CVV, or OTP!' },
      { name: 'Active Defences', description: 'Firewalls, Full-Disk Encryption, 2FA/MFA, Software Patching, Offline Backups.', example: 'Firewalls block uninvited incoming network probes.' },
    ],
    characteristics: [
      'Length (12–16+ chars) beats complex tricky replacements inside short 8-char words ("P@ssw0rd" is weak!).',
      '2FA blocks account takeovers 99%+ of the time even if a hacker steals your password!',
      'Legitimate companies NEVER ask for your login password or 6-digit OTP by phone or link.',
      'Lock screens (Win+L / PIN) protect physical access whenever stepping away.',
    ],
    advantages: [
      'Unique passphrases + 2FA shield email, school results, and mobile wallets securely.',
      'Recognizable phishing instincts neutralize 9 out of 10 cyberfraud messages instantaneously.',
      'Firewalls and prompt OS updates close known security holes before Worms exploit them.',
    ],
    disadvantages: [
      'Writing passwords openly inside unencrypted phone notes risks exposure if unlocked.',
      'Forgetting recovery codes when losing a 2FA phone locks users out temporarily.',
      'Rushing through public airport/cafe logins exposes unencrypted session cookies.',
    ],
    table: {
      title: 'Weak vs Strong Password & Security Practices',
      headers: ['Area', 'Weak Risky Habit', 'Strong Cyber Hygiene'],
      rows: [
        ['Password Design', '"Chinedu2008" or "12345678"', '"Blue!Cashew-Moonlight74" (14+ unique chars)'],
        ['Reuse', 'Same password across 10 apps', 'Distinct password per site via Password Manager'],
        ['Login Check', 'Password only', 'Password + 2FA Authenticator App / Biometric'],
        ['Urgent Bank SMS', 'Clicks link immediately & types OTP', 'Hangs up/deletes; calls verified bank official number'],
      ],
    },
    diagram: {
      title: 'Multi-Factor Authentication (2FA) Shield',
      ascii: `[Hacker Steals Password Only] --> Fails at Step 2!\n\nLogin Attempt --> [1. Password Verified] --> [2. Fresh 6-Digit Authenticator OTP] --> Access Granted!`,
      description: 'Even when an attacker buys a leaked password online, missing the second physical factor blocks unauthorized login cold.',
    },
    workedExamples: [
      {
        problem: 'Rank these three passwords weakest to strongest and justify: (A) "Nigeria123", (B) "P@ss1!", (C) "River!Tamba-Cloud82".',
        steps: [
          'Step 1: (B) "P@ss1!" is only 6 characters long—trivial brute-force cracking in under a second despite symbols.',
          'Step 2: (A) "Nigeria123" combines an obvious dictionary/country word with "123"—guessed instantly by dictionary attack.',
          'Step 3: (C) "River!Tamba-Cloud82" combines 19 characters across unrelated words, capitals, punctuation, and digits—far strongest!',
        ],
        answer: 'Weakest: (B) "P@ss1!" (too short) -> (A) "Nigeria123" (common dictionary+123) -> Strongest: (C) "River!Tamba-Cloud82".',
      },
      {
        problem: 'A caller claims your father’s bank app was hacked and asks for the 6-digit SMS verification code just sent to his phone to "cancel the debit". What is happening and what should you advise?',
        steps: [
          'Step 1: The scammer is actively trying to log into the bank app using "Forgot Password" or card details—and NEEDS that SMS OTP as the second 2FA factor to steal the money!',
          'Step 2: Hang up immediately, NEVER read any OTP/PIN/CVV aloud, and dial the official bank helpline printed on the back of the ATM card.',
        ],
        answer: 'Voice phishing (Vishing) stealing 2FA OTP—hang up without sharing codes and verify only via official printed bank channels.',
      },
    ],
    keyPoints: [
      'Cybersecurity enforces the CIA Triad: Confidentiality, Integrity, and Availability.',
      'Use long (12+ char), random, unique passphrases—never birthdates or reused dictionary words.',
      'Enable 2FA/MFA across email, banking, and school portals; NEVER share OTP codes with anyone.',
      'Spot Phishing/Vishing urgency traps by verifying sender domains and calling official published lines.',
      'Keep Firewalls active, patch OS/browsers regularly, and lock shared desktops cleanly.',
    ],
    topicSummary:
      'Strong unique passphrases, Multi-Factor Authentication, firewalls, software patching, and calm skepticism against phishing protect students and institutions cleanly online.',
    practiceQuestions: [
      { question: 'Define the three components of the CIA Triad in cybersecurity.', answer: 'Confidentiality (preventing unauthorized reading), Integrity (preventing unauthorized modification), and Availability (keeping systems accessible when needed).', explanation: 'Every security control protects one or more of these three pillars.' },
      { question: 'Why is a 15-character random passphrase safer than an 8-character word with "@"/"0" swaps like "P@ssw0rd"?', answer: 'Cracking tools test common letter swaps like @=a and 0=o immediately, while sheer 15+ character unpredictability explodes crack combinations exponentially.', explanation: 'Length plus uniqueness dominates password resilience.' },
      { question: 'Explain how 2FA (Two-Factor Authentication) protects an account even after a password leak.', answer: 'Attackers still lack the second independent factor (physical phone OTP app or fingerprint) required to finish logging in.', explanation: 'Stops automated remote credential-stuffing bots cleanly.' },
      { question: 'What is Social Engineering / Phishing, and list two warning signs?', answer: 'Manipulating human trust into surrendering secrets; red flags include fake panic urgency ("2 hours left") and mismatched lookalike sender domains.', explanation: 'Always open official portals directly via bookmark rather than message links.' },
      { question: 'Explain what a Network Firewall does.', answer: 'Monitors and filters incoming/outgoing network traffic against security rules, blocking unauthorized external intrusions.', explanation: 'Never switch off your OS firewall needlessly.' },
      { question: 'Why is doing online banking over free open cafe Wi-Fi risky without HTTPS/VPN?', answer: 'Nearby attackers on unencrypted open Wi-Fi can intercept unencrypted traffic or set up fake twin hotspot names.', explanation: 'Prefer private mobile data or verified encrypted HTTPS+VPN.' },
    ],
  },
  {
    id: 'ng-ict-t3-s4',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 20,
    title: 'Digital Communication & Netiquette',
    summary:
      'Digital Footprint permanence, Netiquette rules across email/chat/video classes, preventing Cyberbullying, respectful intellectual tone, and healthy screen-life balance.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every angry comment posted at midnight, every class WhatsApp screenshot, and every formal email sent to a scholarship board shapes a permanent invisible trail—your Digital Footprint! Knowing modern Netiquette ("Network Etiquette") lets Nigerian students collaborate politely online, shut down cyberbullying safely, and leave an admirable digital reputation behind.',
    definitions: [
      { term: 'Netiquette', meaning: 'Polite, respectful behavioural code ("Internet Etiquette") guiding emails, group chats, online forums, and video classrooms.' },
      { term: 'Digital Footprint', meaning: 'Permanent searchable trail of posts, photos, comments, likes, emails, and metadata left behind across the Internet—even after hitting delete!' },
      { term: 'Cyberbullying', meaning: 'Repeated deliberate harassment, embarrassment, doctored photos, hate threats, or social exclusion targeted at a victim via phones or social platforms.' },
      { term: 'Flaming & Trolling', meaning: 'Flaming is aggressive ALL-CAPS verbal shouting online; Trolling is deliberately posting provocative insults to hijack threads and spark fights.' },
      { term: 'Screen-Time Balance', meaning: 'Intentional daily boundaries preventing late-night scroll addiction from stealing sleep, sports, real-world friendships, and grades.' },
    ],
    formulas: [
      { label: 'The THINK Before Posting Filter', expression: 'Is it True?  |  Is it Helpful?  |  Is it Inspiring?  |  Is it Necessary?  |  Is it Kind?', notes: 'Wait: Would you feel comfortable if your Principal, Mother, and Future Employer read this exact post projected on assembly stage? If NOT—do not post!' },
      { label: 'Healthy Online Class Routine', expression: 'Greet Politely -> Mute Mic When Listening -> Stay On-Topic -> Never Screenshot Classmates Unfairly', notes: 'Typing ENTIRE MESSAGES IN ALL CAPS looks like shouting angrily!' },
    ],
    sections: [
      {
        heading: 'Core Netiquette Rules Across Email, Chats, and Online Classes',
        paragraphs: [
          'Remember there is a real human with feelings behind every profile picture: read messages carefully before reacting, avoid ALL-CAPS shouting, write clear subject lines in emails to teachers (never just "Pls help!!" with zero greeting!), and keep group chats strictly focused on class assignments instead of midnight spam stickers.',
          'During Zoom/Google Meet tutorials, mute your microphone whenever listening to avoid echoing household noise, type concise questions into chat politely, and respect everyone’s privacy without recording funny awkward faces.',
        ],
      },
      {
        heading: 'Permanent Digital Footprints and Stopping Cyberbullying',
        paragraphs: [
          'Deleting an insulting post five minutes later rarely erases it—screenshots, search caches, and forwards live on for years, costing careless applicants university admissions and corporate jobs later!',
          'If facing cyberbullying: DO NOT retaliate with uglier insults; immediately Screenshot evidence with timestamps, Block & Report the harasser on the platform, and Alert a trusted parent, school counsellor, or teacher cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Academic & Formal Email Tone', description: 'Clear Subject, Polite Salutation ("Dear Sir/Ma"), concise paragraphs, proper sign-off.', example: 'Improves teacher & scholarship responses fast.' },
      { name: 'Group Chat Courtesy', description: 'No spamming chains, no late-night off-topic pings, verify news before forwarding.', example: 'Keeps study groups helpful & calm.' },
      { name: 'Anti-Cyberbullying Response', description: 'Do not feed trolls -> Screenshot evidence -> Block & Report -> Tell trusted adult.', example: 'Under Nigeria’s Cybercrimes Act, severe cyberstalking is illegal.' },
    ],
    characteristics: [
      'Typed text lacks facial tone and smile cues—sarcastic jokes often read harshly unless phrased gently.',
      'ALL CAPS text equals shouting in digital spaces.',
      'Digital footprints remain searchable long after school graduation.',
      'Healthy sleep suffers sharply when glowing blue phone screens stay beside pillows at bedtime.',
    ],
    advantages: [
      'Polite netiquette opens respectful remote mentorships and collaborative study groups nationwide.',
      'A positive digital footprint (coding blogs, science fair wins, helpful posts) impresses recruiters.',
      'Blocking, reporting, and documenting stop cyberbullying calmly without escalating violence.',
    ],
    disadvantages: [
      'Impulsive angry replies ruin lifelong friendships and school reputations overnight.',
      'Sharing private photos/home locations exposes families to blackmail and stalking.',
      'Doom-scrolling late at night drops daytime attention span and test scores.',
    ],
    table: {
      title: 'Poor Online Habit vs Clean Digital Netiquette',
      headers: ['Situation', 'Poor Netiquette', 'Respectful Standard'],
      rows: [
        ['Emailing a Teacher', 'Blank subject: "send me the notes now"', 'Subject: "SS2 ICT Lab Notes Request"; polite greeting & full name'],
        ['Study Group Chat', '40 chain stickers & unverified gossip rumours', 'Share concise helpful notes; avoid clutter after 9:30 PM'],
        ['Disagreeing in Forum', 'Personal insults, tribal slurs, ALL-CAPS rage', 'Critique the idea calmly with facts and respectful language'],
        ['Seeing Embarrassing Photo', 'Forwarding for laughs ("just joking!")', 'Refuse to share; privately advise poster & protect dignity'],
      ],
    },
    diagram: {
      title: '4-Step Anti-Cyberbullying Shield',
      ascii: `Harassing Post Arrives --> [1. DO NOT Retaliate] --> [2. Screenshot + Save Date/URL]\n                                                              |\n[4. Confide in Parents/Counsellor] <--- [3. Block Sender & Report to Platform]`,
      description: 'Staying calm, capturing time-stamped proof, blocking contact, and involving supportive adults ends harassment cleanly.',
    },
    workedExamples: [
      {
        problem: 'Student wrote Subject: "(no subject)", Body: "SIR Y DID U MARK MY WORK WRONG CHECK IT FAST." Rewrite properly using good Netiquette.',
        steps: [
          'Step 1: Add an informative Subject line naming Class and Assignment.',
          'Step 2: Replace demanding ALL-CAPS with calm respectful greeting, specific question, and full student identification.',
        ],
        answer: 'Subject: "Inquiry on SS2 ICT Term 3 Assignment Score – Ada Obi". Body: "Dear Mr. Ade, Good afternoon. Please kindly review Question 4 on my submitted ICT assignment, as I think my binary working may match the guide. Thank you. Respectfully, Ada Obi (SS2B)."',
      },
      {
        problem: 'Someone posts an unflattering edited meme of a quiet JSS/SSS classmate inside a 60-person class group chat. As a responsible digital citizen, list 3 concrete actions.',
        steps: [
          'Action 1: Never laugh-react or forward the meme elsewhere.',
          'Action 2: Ask the poster calmly to delete it (or alert the group Admin/Class Teacher to remove it immediately).',
          'Action 3: Reach out kindly to encourage the targeted classmate and advise saving a screenshot if harassment continues.',
        ],
        answer: 'Refuse forwarding, notify group admin/teacher to remove it, and support the targeted classmate kindly.',
      },
    ],
    keyPoints: [
      'Netiquette means treating fellow online users with the same courtesy shown face-to-face.',
      'Avoid ALL-CAPS shouting, blank email subjects, chain-message spam, and impulsive angry replies.',
      'Your Digital Footprint is permanent—apply the THINK filter before posting or commenting.',
      'Combat cyberbullying by never retaliating, screenshotting proof, blocking/reporting, and telling adults.',
      'Switch notifications off 45 minutes before sleep to protect mental rest and academic focus.',
    ],
    topicSummary:
      'Practicing thoughtful Netiquette, protecting positive Digital Footprints, stopping cyberbullying safely, and balancing screen time turn online tools into empowering allies.',
    practiceQuestions: [
      { question: 'Define Netiquette and explain why ALL-CAPS typing should be avoided in chats and emails.', answer: 'Polite code of online conduct; typing wholly in capital letters reads like angry shouting to recipients.', explanation: 'Written text lacks vocal tone, so phrasing matters hugely.' },
      { question: 'What is a Digital Footprint, and why can deleted posts still harm future job seekers?', answer: 'Permanent trail of posts, photos, and messages online; deleted items often survive in screenshots, backups, and search caches reviewed by universities/employers.', explanation: 'Think carefully before uploading anything permanent.' },
      { question: 'State the four smart steps a student should take if cyberbullied online.', answer: 'Do not retaliate, take timestamped screenshots as evidence, Block and Report the account, and inform trusted parents/teachers immediately.', explanation: 'Documentation and adult intervention halt escalation fast.' },
      { question: 'Write the five checks inside the THINK pre-posting rule.', answer: 'Is it True, Helpful, Inspiring, Necessary, and Kind?', explanation: 'Prevents fake rumours and cruel remarks before hitting Send.' },
      { question: 'State three etiquette rules for live online video classrooms (Zoom / Google Meet).', answer: 'Mute mic when not speaking, wear tidy attire, stay focused on class topic in chat without spamming.', explanation: 'Prevents feedback noise and honours teachers’ time.' },
      { question: 'Mention two ways healthy screen-time boundaries boost school grades.', answer: 'Preserving 8 hours of uninterrupted deep sleep and reclaiming distraction-free evening homework blocks.', explanation: 'Constant phone notifications fragment memory retention.' },
    ],
  },
  {
    id: 'ng-ict-t3-s5',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 21,
    title: 'Web Basics: HTML Tags Intro',
    summary:
      'How websites work (HTML structure + CSS style + JS interactivity), HTML tag syntax, boilerplate (<!DOCTYPE html>, head, body), headings h1–h6, paragraphs, links (a href), images (img), and lists.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every news site, school portal, and banking dashboard you open starts out underneath as clean plain-text code wrapped inside angle brackets like <h1> and <p>! Learning HyperText Markup Language (HTML)—which needs zero fancy software beyond a simple Notepad and any web browser—lets students build real live web pages in five minutes.',
    definitions: [
      { term: 'HTML (HyperText Markup Language)', meaning: 'Standard markup language structuring the headings, paragraphs, images, links, tables, and lists inside every web page.' },
      { term: 'HTML Element & Tag', meaning: 'Opening keyword tag (<p>), inner content, and closing slash tag (</p>) instructing browsers what role that text plays.' },
      { term: 'Empty / Self-Closing Tag', meaning: 'Tag inserting standalone line breaks, horizontal rules, or images without wrapping inner text or needing a closing tag (e.g., <br>, <hr>, <img>).' },
      { term: 'HTML Attribute', meaning: 'Extra configuration name="value" pair inside an opening tag supplying links, image files, or alt text (e.g., href="https://...", src="logo.png").' },
      { term: 'HTML vs CSS vs JavaScript', meaning: 'HTML provides page skeleton/structure; CSS controls visual styling (colours, fonts, grid); JavaScript powers interactive buttons, quizzes, and live updates.' },
    ],
    formulas: [
      { label: 'Minimal Valid HTML5 Page Skeleton', expression: '<!DOCTYPE html> -> <html> -> <head><title>Page</title></head> -> <body>Content</body> -> </html>', notes: 'Wait: Text inside <title> shows on the BROWSER TAB, whereas visible content lives strictly inside <body>!' },
      { label: 'Link & Image Syntax Rules', expression: '<a href="https://example.com">Click Here</a>    |    <img src="photo.jpg" alt="School Lab">', notes: 'ALWAYS include alt="..." on <img> for blind screen-readers and slow internet fallbacks!' },
    ],
    sections: [
      {
        heading: 'Core HTML Structural Tags: Headings, Paragraphs, Lists, and Links',
        paragraphs: [
          'HTML provides six heading ranks from largest main title <h1> down to smallest subheading <h6> (use ONLY one <h1> per page ideally!). Body text wraps inside <p>...</p> paragraphs, while bold emphasis uses <strong> and italic uses <em>.',
          'Lists come cleanly in two styles: <ul>...</ul> (Unordered bulleted list) and <ol>...</ol> (Ordered numbered 1, 2, 3 list)—each item nested inside <li>...</li> list tags. Hyperlinks connect pages across the Web using <a href="URL">Link Text</a>.',
        ],
      },
      {
        heading: 'Images, Tables, CSS Separation, and File Naming',
        paragraphs: [
          'Insert pictures cleanly with <img src="campus.jpg" alt="Campus Gate"> (note src = "source", NOT scr!). Build structured tables with <table>, rows <tr>, bold header cells <th>, and data cells <td>.',
          'Save your code cleanly with the .html extension (especially "index.html" for a website’s default home page!), keep folder filenames lowercase without spaces, and inspect real live websites anytime via Right-Click -> View Page Source!',
        ],
      },
    ],
    typesList: [
      { name: 'Document & Text Tags', description: '<!DOCTYPE html>, <html>, <head>, <title>, <body>, <h1>–<h6>, <p>, <br>, <hr>.', example: '<title> appears in browser tab, not page body.' },
      { name: 'List & Table Tags', description: '<ul> (bullets), <ol> (numbers), <li> (item), <table>, <tr>, <th>, <td>.', example: '<ol><li>First</li><li>Second</li></ol>' },
      { name: 'Hypermedia & Attribute Tags', description: '<a href="..."> (links), <img src="..." alt="..."> (images).', example: 'Links jump internally or externally worldwide.' },
    ],
    characteristics: [
      'HTML is NOT a programming logic language with loops—it is a structural Markup language.',
      'Opening <tag> pairs normally with closing </tag> except void tags like <br>, <hr>, <img>.',
      'HTML filenames end in .html or .htm; homepages conventionally use index.html.',
      'Keep page structure in HTML, visual colours/layout in CSS, and dynamic actions in JS.',
    ],
    advantages: [
      'Runs free on every browser, OS, and smartphone without costly proprietary software.',
      'Semantic tags (<h1>, <p>, alt) help visually impaired students using screen readers navigate effortlessly.',
      'Instant feedback: edit text in VS Code/Notepad, hit Save, press F5 in Chrome to see results live!',
    ],
    disadvantages: [
      'Raw HTML without CSS looks like plain black-on-white 1993 pages.',
      'Forgetting a closing quote or </a> tag breaks styling across the rest of the page.',
      'Broken relative image paths (src="C:\\Users\\...") fail completely once uploaded to a web server!',
    ],
    table: {
      title: 'Essential HTML Tags Quick-Reference Table',
      headers: ['Tag', 'Type', 'Meaning / Output', 'Example'],
      rows: [
        ['<h1> ... <h6>', 'Paired', 'Main heading (h1 largest) to subheading (h6 smallest)', '<h1>Welcome to ICT</h1>'],
        ['<p>', 'Paired', 'Paragraph block with spacing', '<p>HTML structures web pages.</p>'],
        ['<a href="...">', 'Paired + Attribute', 'Clickable hyperlink to another URL/page', '<a href="notes.html">Notes</a>'],
        ['<img src="..." alt="...">', 'Self-Closing', 'Embeds image with accessible description', '<img src="lab.jpg" alt="ICT Lab">'],
        ['<ul> / <ol> & <li>', 'Nested Paired', 'Unordered bullet list / Ordered numbered list', '<ul><li>Keyboard</li></ul>'],
      ],
    },
    diagram: {
      title: 'HTML DOM Tree & Web Stack Triad',
      ascii: `      [<html>]                     Web Trio Roles:\n      /      \\                     * HTML = Skeleton (Structure/Tags)\n  [<head>]  [<body>]               * CSS  = Clothing (Colours/Fonts/Layout)\n    |         |    \\               * JS   = Muscles (Clicks/Logic/Quizzes)\n [<title>]  [<h1>] [<p>]`,
      description: 'Every valid HTML document branches neatly from root <html> into invisible <head> metadata and visible <body> elements.',
    },
    workedExamples: [
      {
        problem: 'Write clean HTML code creating a page titled "Greenfield School" with a main heading "Welcome!", one paragraph, and an external link to "https://waec.org.ng" labelled "WAEC Portal".',
        steps: [
          'Step 1: Add <!DOCTYPE html>, <html>, and <head><title>Greenfield School</title></head>.',
          'Step 2: Inside <body>, add <h1>Welcome!</h1>, <p>Study offline and excel.</p>, and <a href="https://waec.org.ng">WAEC Portal</a>.',
          'Step 3: Close </body> and </html> cleanly.',
        ],
        answer: '<!DOCTYPE html><html><head><title>Greenfield School</title></head><body><h1>Welcome!</h1><p>Study offline and excel.</p><a href="https://waec.org.ng">WAEC Portal</a></body></html>',
      },
      {
        problem: 'Spot and fix the TWO errors in: <img scr="badge.png"> <ol><li>Maths<li>English</ol>.',
        steps: [
          'Error 1: Typo "scr=" instead of "src=", plus missing descriptive alt="..." attribute -> <img src="badge.png" alt="School Badge">.',
          'Error 2: First <li> lacks closing </li> tag (also close second </li> cleanly) -> <ol><li>Maths</li><li>English</li></ol>.',
        ],
        answer: 'Fix "scr" -> "src" + add alt="...", and close both <li>...</li> pairs properly.',
      },
    ],
    keyPoints: [
      'HTML builds structural web skeletons; CSS styles appearance; JavaScript adds interactivity.',
      '<title> sits inside <head> (shows on browser tab); visible headings/text live inside <body>.',
      'Master <h1>–<h6>, <p>, <ul>/<ol>/<li>, <a href="...">, and <img src="..." alt="...">.',
      'Void tags like <br>, <hr>, and <img> do not require separate closing </tag> tags.',
      'Always include alt attributes on images and save the primary homepage as index.html.',
    ],
    topicSummary:
      'Understanding HTML document boilerplate, structural tags, attributes, links, images, and separation from CSS/JavaScript unlocks practical web creation.',
    practiceQuestions: [
      { question: 'What does HTML stand for, and compare its role with CSS and JavaScript?', answer: 'HyperText Markup Language; HTML creates page structure/skeleton, CSS styles colours/fonts/layouts, and JavaScript adds interactive dynamic behaviour.', explanation: 'Separating concerns keeps websites clean and maintainable.' },
      { question: 'Where does <title> appear inside a browser vs <h1>?', answer: '<title> appears in the browser window/tab bar (inside <head>), while <h1> renders as the large visible heading inside the main web page (inside <body>).', explanation: 'Users frequently confuse browser tab titles with page headlines.' },
      { question: 'Write the exact HTML tag displaying an image named "flag.png" with accessible text "Nigerian Flag".', answer: '<img src="flag.png" alt="Nigerian Flag">', explanation: 'Spell src (source) correctly and include alt text.' },
      { question: 'Distinguish <ul> from <ol> and name the tag wrapping each bullet/numbered line inside them.', answer: '<ul> creates an Unordered bulleted list while <ol> creates an Ordered numbered list (1, 2, 3); individual items wrap inside <li>...</li>.', explanation: 'Use <ol> when sequence steps matter.' },
      { question: 'Write a clickable HTML hyperlink sending users to "https://nerdc.gov.ng" reading "NERDC Site".', answer: '<a href="https://nerdc.gov.ng">NERDC Site</a>', explanation: 'Always enclose the target href URL in quotation marks.' },
      { question: 'Why should your website’s main landing file be saved specifically as "index.html"?', answer: 'Web servers automatically open index.html by default whenever visitors type the main folder URL without naming a specific file.', explanation: 'Prevents messy file directory listings or 404 errors.' },
    ],
  },
  {
    id: 'ng-ict-t3-s6',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 22,
    title: 'Scratch / Block Coding Intro',
    summary:
      'Visual block programming in Scratch/Blockly: Sprites, Stage X/Y coordinates, Events (When Green Flag Clicked), Motion, Loops (Forever/Repeat), Variables, and Conditionals.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Beginners writing text code often get discouraged by one missing semicolon or tiny typo crashing an entire screen! Visual block coding tools like Scratch (MIT) and Blockly snap bright puzzle-shaped logic blocks together—so missing-syntax crashes become physically impossible while you build animated stories, math quizzes, and playable mini-games on day one!',
    definitions: [
      { term: 'Visual Block Coding', meaning: 'Dragging interlocking graphical command blocks into scripts so students learn real programming logic (loops, variables, conditionals) without syntax typos.' },
      { term: 'Sprite & Backdrop', meaning: 'A Sprite is any programmable visual character or object moving/speaking on screen; the Backdrop is the background scene behind all Sprites on the Stage.' },
      { term: 'Stage Coordinate Grid (X, Y)', meaning: '2D Cartesian plane measuring 480 pixels wide (X: -240 left to +240 right) and 360 pixels tall (Y: -180 bottom to +180 top), centered at (0, 0).' },
      { term: 'Event Hat Block', meaning: 'Top trigger block starting a script only when an external action happens (e.g., "when green flag clicked", "when space key pressed").' },
      { term: 'Variable', meaning: 'Named memory box storing changeable values during game runs—such as Score, Lives, Timer, or PlayerName.' },
    ],
    formulas: [
      { label: 'Scratch Stage Dimensions', expression: 'Center = (0, 0)  |  X range: -240 to +240 (Width 480)  |  Y range: -180 to +180 (Height 360)', notes: 'Wait: Increasing X moves RIGHT; decreasing X moves LEFT; increasing Y moves UP; decreasing Y moves DOWN!' },
      { label: 'Core Game Loop Pattern', expression: 'When Green Flag Clicked -> Set Score = 0 -> Forever { Move -> If Touching Star Then Change Score by 1 }', notes: 'Always initialize Score = 0 and start position (go to x: 0 y: 0) at Green Flag so replays reset cleanly!' },
    ],
    sections: [
      {
        heading: 'Sprites, Stage Coordinates, and Colour-Coded Block Palettes',
        paragraphs: [
          'Scratch organizes blocks cleanly by colour: Yellow Events ("when green flag clicked"), Blue Motion ("move 10 steps", "go to x: y:"), Purple Looks ("say Hello", "next costume"), Orange Control ("wait 1 sec", "repeat 10", "forever", "if...then...else"), Light-Blue Sensing ("touching colour/edge?"), Green Operators (+, -, pick random), and Dark-Orange Variables.',
          'Mastering X/Y coordinates powers accurate animation: placing a basketball sprite at (0, -140) starts near the bottom center; "change y by 15" lifts it upward smoothly, whereas "change x by -10" glides left.',
        ],
      },
      {
        heading: 'Loops, Conditionals, Variables, and Avoiding Common Bugs',
        paragraphs: [
          'Why drag "move 10 steps" fifty times when one "repeat (50)" block executes identically with clean elegance? Pair "forever" loops with "if <touching Coin?> then change [Score] by 1" so games react instantly every single frame.',
          'Remember two classic Scratch bug fixes: (1) include a tiny "wait (0.5) seconds" or hide-and-move block inside a coin pickup check, otherwise one slow touch adds +30 points in half a second! (2) Always reset Score = 0 before starting the game loop!',
        ],
      },
    ],
    typesList: [
      { name: 'Event & Control Blocks', description: 'Hat triggers ("when clicked/key pressed") plus Repeat, Forever, If-Then-Else.', example: 'Orchestrates when scripts start and repeat.' },
      { name: 'Motion & Looks Blocks', description: 'Move steps, Turn degrees, X/Y coordinates, Switch Costume, Say bubble.', example: 'Alternating Costumes inside a loop animates walking!' },
      { name: 'Sensing, Operators & Variables', description: 'Touching checks, math/random numbers, Score/Lives containers.', example: 'pick random (-200) to (200) spawns apples anywhere.' },
    ],
    characteristics: [
      'Puzzle-shaped block notches prevent mismatched types physically.',
      'Multiple Sprites each run independent scripts concurrently on the Stage.',
      'Green Flag (▶) launches programs; Red Stop Sign (🛑) halts all scripts immediately.',
      'Block logic maps 1-to-1 onto Python/JavaScript loops, conditionals, and variables later.',
    ],
    advantages: [
      'Eliminates frustrating semicolon/bracket typos for new programmers.',
      'Immediate animated visuals and game scores make loops and variables intuitive.',
      'Scratch offline desktop editor works completely offline inside Nigerian ICT labs.',
    ],
    disadvantages: [
      'Large projects with 50+ long block stacks become bulky compared with concise Python text.',
      'Forgetting initial reset blocks leaves Score = 99 from the previous player’s round.',
      'Block-drag environments cannot directly build enterprise web servers or native hardware drivers.',
    ],
    table: {
      title: 'Scratch Visual Blocks vs Text Code (Python) Bridge',
      headers: ['Scratch Concept', 'Block Shape / Category', 'Exact Python Equivalent'],
      rows: [
        ['Set Score = 0', 'Variables ("set Score to 0")', 'score = 0'],
        ['Repeat 10 times', 'Control C-Block ("repeat 10")', 'for i in range(10):'],
        ['If touching Star?', 'Control + Sensing', 'if touching_star():'],
        ['Say "Well done!"', 'Looks ("say Well done!")', 'print("Well done!")'],
      ],
    },
    diagram: {
      title: 'Scratch Stage Coordinate Map (480 × 360)',
      ascii: `               Y = +180 (Top Edge)\n                    |\nX = -240 ----------(0,0)---------- X = +240\n(Left Edge)         |             (Right Edge)\n               Y = -180 (Bottom Edge)`,
      description: 'Every Sprite location maps accurately on a 480×360 Cartesian grid centered at (0, 0).',
    },
    workedExamples: [
      {
        problem: 'A Cat Sprite starts at (x: 40, y: -20). It runs: "change x by -90", then "repeat 4 [change y by 15]". Find its final (x, y) Stage coordinate.',
        steps: [
          'Step 1 (Update X): Start x = 40 -> 40 + (-90) = -50.',
          'Step 2 (Update Y across 4 loop steps): Each repeat adds +15 -> 4 × 15 = +60.',
          'Step 3 (Final Y): Start y = -20 -> -20 + 60 = +40.',
        ],
        answer: 'Final Sprite position = (-50, +40) in the upper-left quadrant.',
      },
      {
        problem: 'When a Basket catches a falling Apple, Score jumps unexpectedly from 0 straight to 14 instead of 1! Explain why and fix the block stack.',
        steps: [
          'Step 1 (Root Cause): Inside a fast "forever" loop, the Apple overlaps the Basket across 14 consecutive screen frames before moving away—triggering "change Score by 1" 14 times!',
          'Step 2 (Fix): Immediately INSIDE the "if touching Basket" block, AFTER changing Score by 1, jump the Apple straight back to the top ("go to x: (random -200 to 200) y: 170") so contact ends on frame 1.',
        ],
        answer: 'Add a reset-position block (go to y: 170) immediately after scoring 1 point so one catch scores strictly once.',
      },
    ],
    keyPoints: [
      'Block coding snaps puzzle commands together cleanly to master Sequence, Loops, Conditionals, and Variables.',
      'The Scratch Stage spans X: -240..+240 and Y: -180..+180 around center (0, 0).',
      'Always initialize Score = 0 and starting coordinates under "When Green Flag Clicked".',
      'Use "repeat" or "forever" loops instead of duplicating long identical movement stacks.',
      'Visual block concepts transfer directly into text programming languages like Python and JavaScript.',
    ],
    topicSummary:
      'Visual block coding turns Sprites, Stage X/Y coordinates, Events, Loops, Conditionals, and Variables into immediate hands-on software engineering.',
    practiceQuestions: [
      { question: 'Distinguish a Sprite from a Stage Backdrop in Scratch.', answer: 'A Sprite is a movable, programmable character or item on screen; a Backdrop is the static/swappable background scene behind sprites.', explanation: 'Both sprites and backdrops can carry their own scripts.' },
      { question: 'State the exact X and Y boundary limits of the Scratch Stage.', answer: 'X spans -240 (far left) to +240 (far right); Y spans -180 (bottom) to +180 (top), centered at (0, 0).', explanation: 'Matches standard 4:3 Cartesian coordinate geometry.' },
      { question: 'Why should every Scratch game start with "set [Score] to 0" right under "when green flag clicked"?', answer: 'To wipe leftover scores cleanly from the previous play session before new gameplay begins.', explanation: 'Variables persist between Green Flag runs unless explicitly reset.' },
      { question: 'Explain what an Event Hat block does with one example.', answer: 'It triggers a block script to start running upon a user/system event—for example, "when space key pressed" or "when green flag clicked".', explanation: 'Top curved hat shapes cannot sit beneath other blocks.' },
      { question: 'If a Rocket starts at (0, -150) and repeats "change y by 40" five times, what is its final coordinate?', answer: 'Final y = -150 + (5 × 40) = -150 + 200 = +50 -> Final coordinate = (0, 50).', explanation: 'X stays unchanged because only Y blocks executed.' },
      { question: 'How does mastering Scratch loops and conditionals prepare students for Python?', answer: 'Logically identical patterns—for/while loops, if/else branches, and named variables—simply change from dragged puzzle shapes into typed keywords.', explanation: 'The underlying algorithmic thinking is 100% identical.' },
    ],
  },
  {
    id: 'ng-ict-t3-s7',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 23,
    title: 'ICT Careers & Digital Economy',
    summary:
      'High-demand tech professions (Software Developer, Data Analyst, Cybersecurity Specialist, UI/UX Designer, Network Engineer, ICT Educator), Nigerian fintech/startup boom, and portfolio skills.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Walk down Yaba in Lagos ("Yabacon Valley"), Abuja tech hubs, Enugu innovation labs, or Kano digital centres—and notice young Nigerians coding global apps, securing banks, and shipping payment platforms used across Africa! ICT is no longer a narrow "computer operator" job; it powers Nigeria’s fastest-growing high-income careers across banking, healthcare, agriculture, and entertainment.',
    definitions: [
      { term: 'Digital Economy', meaning: 'Economic activity powered by software platforms, mobile payments, e-commerce, cloud services, and remote tech talent worldwide.' },
      { term: 'Software Engineer / Developer', meaning: 'Specialist designing, coding, testing, and maintaining mobile apps, websites, APIs, and enterprise platforms (Frontend, Backend, Full-Stack).' },
      { term: 'Cybersecurity Analyst', meaning: 'Digital defender testing vulnerabilities, monitoring intrusions, hardening networks, and protecting banking/government data against hackers.' },
      { term: 'Data Analyst / Data Scientist', meaning: 'Specialist cleaning, visualizing, and modelling large datasets (SQL, Excel, Python) to guide profitable business or health decisions.' },
      { term: 'UI/UX Designer', meaning: 'Creative problem-solver crafting intuitive User Interfaces (screens/buttons) and smooth User Experiences so apps feel effortless to ordinary customers.' },
    ],
    formulas: [
      { label: 'Modern Tech Career Launch Formula', expression: 'Strong School STEM Foundation  +  Hands-On Projects Portfolio (GitHub/Designs)  +  Communication Ethics', notes: 'Wait: Employers hire what you can PROVE you built—keep clean small calculators, school web pages, and Excel dashboards as portfolio proof!' },
      { label: 'Legal Global Tech Earnings', expression: 'Digital Skill Mastery  +  Honest Client Delivery  +  Global Remote Contracts  =  Borderless Lawful Income', notes: 'Ethical software & design skills pay far more—and bring total pride and peace—compared with criminal cyberfraud ("Yahoo")!' },
    ],
    sections: [
      {
        heading: 'Exploring Core ICT Career Tracks and Required Skills',
        paragraphs: [
          'Tech offers room for BOTH logical math coders AND visual artistic communicators: Software Developers write frontend/backend logic (HTML, CSS, JavaScript, Python, Java); Database Administrators (DBAs) safeguard SQL databases; Network & Cloud Engineers keep routers, AWS/cloud servers, and fibre links humming 24/7.',
          'Meanwhile UI/UX Designers sketch user-friendly app screens (Figma), Data Analysts discover business trends in SQL/spreadsheets, and Digital Marketers/Technical Writers connect products honestly with customers globally.',
        ],
      },
      {
        heading: 'Nigeria’s Tech Ecosystem, Certifications, and Ethical Growth',
        paragraphs: [
          'Nigeria leads African fintech and startup investment—transforming bank transfers, agro-logistics, solar pay-as-you-go metering, and edtech! Combining a B.Sc./HND in Computer Science, Software Engineering, or Information Technology with practical certifications (CompTIA, Cisco CCNA, AWS, Google Data Analytics) opens doors both locally and remotely worldwide.',
          'Crucially, reject illegal cyberfraud shortcuts completely: international firms, fintech regulators, and scholarships run strict integrity checks and celebrate builders who solve real African problems honestly.',
        ],
      },
    ],
    typesList: [
      { name: 'Code & Systems Engineering', description: 'Web/Mobile App Developer, Backend Engineer, Cloud/DevOps, Network Admin.', example: 'Builds fintech apps, school portals, cloud servers.' },
      { name: 'Data, AI & Security Roles', description: 'Data Analyst, Database Administrator (DBA), Cybersecurity/SOC Analyst.', example: 'Protects hospital/bank records & predicts crop yields.' },
      { name: 'Design & Product Communication', description: 'UI/UX Designer, Product Manager, Digital Content / Tech Support Lead.', example: 'Designs effortless ATM & mobile app user journeys.' },
    ],
    characteristics: [
      'Continuous lifelong self-learning matters deeply because tools and frameworks evolve yearly.',
      'Soft skills—clear English writing, teamwork, meeting deadlines—separate top engineers from average coders.',
      'Real project portfolios (live websites, GitHub repos, Figma mockups) prove practical capability.',
      'Cybersecurity and Data Analytics rank among the fastest-growing global tech roles.',
    ],
    advantages: [
      'Enables working remotely from any Nigerian city for global clients with strong lawful earnings.',
      'Builds scalable Nigerian solutions for education, telemedicine, logistics, and clean energy.',
      'Low startup barrier—a reliable laptop, curiosity, and internet study kick-start coding careers.',
    ],
    disadvantages: [
      'Sedentary desk hours hurt eyesight and backs without intentional exercise and breaks.',
      'Unstable power and costly broadband challenge solo learners without solar/hub workspaces.',
      'Misleading "get-rich-quick" coding bootcamps promise magic jobs without real practice.',
    ],
    table: {
      title: 'Six Major ICT Careers Mapped to Everyday Tools',
      headers: ['Career Role', 'Core Responsibility', 'Typical Everyday Tools'],
      rows: [
        ['Software Developer', 'Writes, tests & deploys web/mobile software', 'VS Code, HTML/JS, Python, Git/GitHub'],
        ['Network / Cloud Engineer', 'Configures LAN/WAN routers, firewalls & cloud servers', 'Cisco Routers, Linux Terminal, AWS/GCP'],
        ['Database Administrator (DBA)', 'Designs schemas, backups & optimizes queries', 'PostgreSQL, MySQL, Oracle, SQL'],
        ['Data Analyst', 'Turns raw spreadsheets/logs into actionable charts', 'Excel, SQL, Power BI, Python'],
        ['UI/UX Designer', 'Designs clean wireframes, colour & app navigation', 'Figma, Adobe XD, User Testing'],
        ['Cybersecurity Analyst', 'Defends networks, investigates breaches & hardens auth', 'Firewalls, SIEM logs, Penetration Testing'],
      ],
    },
    diagram: {
      title: 'Student-to-Tech-Professional Roadmap',
      ascii: `[SSS ICT Foundations] -> [Pick 1 Track + Build 3 Real Mini-Projects]\n          |\n[Share Clean Portfolio / Join Tech Club] -> [Tertiary CS/IT Degree or Certs]\n          |\n[Internship -> Junior Role -> Ethical Senior Builder!]`,
      description: 'Combining secondary ICT fundamentals, practical hands-on projects, and structured tertiary study creates unstoppable career readiness.',
    },
    workedExamples: [
      {
        problem: 'Tobi loves drawing crisp layouts and caring how elderly users navigate phone screens; Zainab loves investigating mysteries, checking logs, and spotting fake links; Chuka loves organizing huge school spreadsheets and graphing trends. Match each to the best ICT career.',
        steps: [
          'Tobi (visual layouts + human empathy) -> UI/UX Designer.',
          'Zainab (threat sleuthing + suspicious link hunting) -> Cybersecurity Analyst.',
          'Chuka (large tables + trend graphing) -> Data Analyst.',
        ],
        answer: 'Tobi = UI/UX Designer; Zainab = Cybersecurity Analyst; Chuka = Data Analyst.',
      },
      {
        problem: 'An SS2 student wants proof of skill before university without waiting four years. Suggest two ethical mini-projects buildable with Term 1–3 ICT topics.',
        steps: [
          'Project 1 (Spreadsheet / DB): Build an automated Club Attendance & Budget workbook using =SUM, =IF, and Revenue Charts.',
          'Project 2 (Web + Scratch): Code a 3-page static HTML/CSS school club site (index.html) showcasing a custom Scratch educational quiz!',
        ],
        answer: 'Combine an automated Excel/DB budget dashboard and a clean HTML school showcase site hosting a Scratch project.',
      },
    ],
    keyPoints: [
      'The Digital Economy offers legal, high-growth careers across Software, Networks, Data, UI/UX, and Security.',
      'Distinct roles demand different talents—coding, visual design, math analytics, or security investigation.',
      'Practical mini-projects and clean portfolios validate skills alongside formal degrees/certifications.',
      'Soft skills (teamwork, punctuality, honest communication) accelerate promotion rapidly.',
      'Ethical global digital work defeats cyberfraud shortcuts cleanly in income, pride, and freedom.',
    ],
    topicSummary:
      'Understanding diverse ICT career paths empowers students to align personal strengths with practical project portfolios and ethical participation in Nigeria’s booming digital economy.',
    practiceQuestions: [
      { question: 'Distinguish a Software Developer from a Network Engineer.', answer: 'A Software Developer writes/tests applications and web platforms; a Network Engineer designs, cables, and maintains routers, switches, firewalls, and connectivity.', explanation: 'Apps depend on reliable underlying networks.' },
      { question: 'Compare the roles of a Data Analyst and a UI/UX Designer.', answer: 'A Data Analyst cleans and interprets numeric datasets into business insights; a UI/UX Designer crafts clean visual screens and intuitive user flows.', explanation: 'Tech teams blend analytical data specialists with creative designers.' },
      { question: 'Why is a practical project portfolio vital alongside paper exam certificates in ICT?', answer: 'Employers want immediate proof that candidates can actually build functioning websites, analyze real sheets, or configure networks cleanly.', explanation: 'Real mini-projects demonstrate applied problem-solving.' },
      { question: 'Name three reputable Nigerian or global ICT sectors benefiting from digital transformation.', answer: 'Fintech (mobile payments), EdTech (offline/online learning portals), and AgriTech / Telemedicine.', explanation: 'Every sector now relies on ICT specialists.' },
      { question: 'State two non-technical "soft skills" essential for any successful tech professional.', answer: 'Clear written/spoken communication and dependable deadline teamwork.', explanation: 'Software projects are built collaboratively, rarely in total isolation.' },
      { question: 'Why should bright Nigerian computing students reject cyberfraud ("Yahoo") completely?', answer: 'It ruins victims’ lives, leads to criminal arrest and blacklisting, and forfeits vastly greater legitimate global remote engineering careers.', explanation: 'Honest expertise scales sustainably and proudly.' },
    ],
  },
  {
    id: 'ng-ict-t3-s8',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Third Term',
    order: 24,
    title: 'Third Term Practical & Theory Review',
    summary:
      'Comprehensive ICT/Computer Studies mastery checklist across Hardware/CPU, Storage/Binary, Office Suites (Word/Excel/Access/PowerPoint), Flowcharts/Logic, Networks, Cyber Safety, and HTML/Scratch.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Paper 1 objective tests, Paper 2 essay explanations, and Paper 3 practical lab tests examine ONE unified question: do you truly understand how hardware, software, networks, spreadsheets, and code work together cleanly? This capstone review connects every ICT term into one crystal-clear exam playbook!',
    definitions: [
      { term: 'IPO + Storage Cycle', meaning: 'Input captures raw data -> CPU (CU + ALU + Registers) processes inside RAM -> Output displays softcopy/hardcopy -> Secondary Storage preserves permanently.' },
      { term: 'Office Productivity Quartet', meaning: 'Word Processing (.docx essays/Mail Merge), Spreadsheets (.xlsx formulas/charts), Presentations (.pptx 6×6 decks), and Databases (PK/FK tables/queries).' },
      { term: 'Network & Web Stack', meaning: 'Star LAN Switches -> Routers -> WAN/Internet -> DNS IP lookup -> HTTPS encrypted HTML/CSS/JS web pages.' },
      { term: 'Algorithmic Logic Triad', meaning: 'Flowcharts/Pseudocode -> Sequence, Selection, Iteration -> Scratch Blocks / Binary AND-OR-NOT Gates.' },
      { term: 'Three Exam Paper Modes', meaning: 'Theory definitions/comparisons, Binary/Storage/Excel calculations with full working, and Hands-On Lab formatting/querying/HTML.' },
    ],
    formulas: [
      { label: 'Big 4 Conversion & Math Rules', expression: '1 B = 8 b  |  1 KB = 1024 B  |  MB/s = Mbps / 8  |  Net WPM = (Chars/5 - Errors) / Min', notes: 'Show EVERY multiplication/division step clearly in Theory and Practical papers for partial method marks!' },
      { label: 'Excel & HTML Syntax Traps', expression: 'Excel ALWAYS starts with "="  (e.g. =IF(A1>=50,"PASS","FAIL"))   |   HTML pairs <tag>...</tag> & src="..."', notes: 'Wait: Double-check spelling on AVERAGE, href, src, and closing </tag> slashes before hitting Save!' },
    ],
    sections: [
      {
        heading: 'Term 1 & Term 2 Master Synthesis: Machines, Binary, and Office Suites',
        paragraphs: [
          'From Term 1: match all five computer generations cleanly (Vacuum Tubes -> Transistors -> ICs -> VLSI Microprocessors -> ULSI/AI), separate CPU roles cleanly (CU directs, ALU computes, Registers hold), contrast volatile RAM vs non-volatile ROM/SSD, distinguish System vs Application software, and nail Base 10 <-> Base 2 <-> Base 16 conversions fluently.',
          'From Term 2: organize files cleanly by extension (.pdf, .docx, .xlsx, .png, .exe trap!), enforce 6×6 rules + Slide Master in PowerPoint, lock constants with $F$1 in Excel, enforce unique non-null Primary Keys in Access/SQL, trace flowcharts & AND/OR/NOT truth tables, and compute KB–TB transfers without mixing bits (b) and Bytes (B).',
        ],
      },
      {
        heading: 'Term 3 Synthesis & Practical Exam Winning Checklist',
        paragraphs: [
          'From Term 3: contrast PAN/LAN/MAN/WAN and Star vs Bus topologies, distinguish Web Browsers (Chrome) from Search Engines (Google), inspect HTTPS & .gov.ng/.edu.ng URLs, enforce 14-char unique passphrases + 2FA against phishing, practise polite Netiquette/THINK, code clean HTML boilerplate + lists/links/images, and map Scratch (X, Y) game loops cleanly.',
          'Inside Practical Exams: SAVE EVERY 3 MINUTES (Ctrl+S), put your Candidate Number/Name cleanly inside Headers/Footers as instructed, verify printout margins before final submission, and never delete helper columns used by live formulas!',
        ],
      },
    ],
    typesList: [
      { name: 'Paper 1 (Objective Recall)', description: '50 crisp MCQs testing acronyms (OMR, BIOS, VLSI, DBMS, DNS, HTTPS), generations, and shortcuts.', example: 'Watch b vs B and Switch vs Router.' },
      { name: 'Paper 2 (Calculations & Essays)', description: 'Base conversions, download time math, truth tables, labeled CPU/Star diagrams, and structured points.', example: 'Write crisp tables when asked to Differentiate!' },
      { name: 'Paper 3 (Hands-On Practical)', description: 'Timed MS Word/Excel/Access/CorelDRAW/HTML tasks printed cleanly with candidate footers.', example: 'Format numbers & auto-fit columns to avoid ####!' },
    ],
    characteristics: [
      'Comparative questions ("Differentiate RAM and ROM") score highest using clear two-column tables.',
      'In Excel practicals, show formulas clearly (Ctrl + `) ONLY if specifically asked to print Formula View!',
      'In HTML practicals, verify links/images open cleanly inside the browser before shutting down.',
      'Keep backup saves inside your assigned Desktop/Candidate folder neatly.',
    ],
    advantages: [
      'Unified review eliminates confusion between overlapping office tools (Word vs Excel vs Access).',
      'Practising step-by-step binary and storage unit drills locks full calculation marks reliably.',
      'Hands-on keyboard shortcuts save precious minutes during strict practical exam timers.',
    ],
    disadvantages: [
      'Leaving #### narrow columns or missing candidate header IDs drops easy practical marks.',
      'Confusing Web Browser with Search Engine or Virus with Worm loses straightforward definitions.',
      'Forgetting Ctrl+S right before lab printer queues freeze wastes hard work.',
    ],
    table: {
      title: 'Quick-Check Pair Distinctions Frequently Tested',
      headers: ['Pair', 'First Item', 'Second Item'],
      rows: [
        ['RAM vs ROM', 'Volatile read/write active app workspace', 'Non-volatile permanent BIOS startup firmware'],
        ['Compiler vs Interpreter', 'Translates entire file once to fast .exe', 'Executes line by line, halting at first error'],
        ['Switch vs Router', 'Connects PCs inside ONE LAN (MAC)', 'Connects SEPARATE networks / Internet (IP)'],
        ['Primary vs Foreign Key', 'Unique non-null ID inside home table', 'Links to another table’s Primary Key'],
        ['Browser vs Search Engine', 'Software rendering HTML pages (Chrome)', 'Web database indexing sites (Google Search)'],
      ],
    },
    diagram: {
      title: 'Complete SSS ICT Knowledge Map',
      ascii: `         [HARDWARE & CPU] <---> [BINARY & STORAGE KB-TB]\n                |                         |\n         [OS & MAINTENANCE]       [FLOWCHARTS & LOGIC]\n                |                         |\n    [OFFICE: Word/Excel/PPT/DB] <---> [NETS, CYBER & HTML/SCRATCH]`,
      description: 'Every layer connects cleanly from physical silicon switches up through office automation, networks, security, and creative coding.',
    },
    workedExamples: [
      {
        problem: 'A school downloads an offline database package of size 450 MB at 24 Mbps, then converts decimal number 45 to binary for the access code. Find (a) download speed in MB/s, (b) download time in seconds, and (c) binary form of 45_10.',
        steps: [
          'Step 1 (Speed): 24 Mbps / 8 = 3 MB/s.',
          'Step 2 (Time): 450 MB / 3 MB/s = 150 seconds (2 min 30 s).',
          'Step 3 (Binary 45): 32 + 8 + 4 + 1 = 101101_2.',
        ],
        answer: '(a) 3 MB/s; (b) 150 s (2.5 min); (c) 101101_2.',
      },
      {
        problem: 'Before calling the ICT Practical examiner to grade your Excel printout, you notice column D shows "####", Sheet1 has no name footer, and total cells show typed numbers "145" instead of "=SUM(B2:B5)". List the 3 rapid fixes.',
        steps: [
          'Fix 1: Double-click the right edge of Column D header to AutoFit width and eliminate "####".',
          'Fix 2: Insert Footer via Page Layout/Header & Footer showing Full Name and Exam Number.',
          'Fix 3: Replace hardcoded "145" with genuine dynamic formula =SUM(B2:B5) so examiner formula checks pass!',
        ],
        answer: 'AutoFit column D width, add Candidate Header/Footer, and ensure totals use real =SUM formulas rather than typed numbers.',
      },
    ],
    keyPoints: [
      'Hardware (Input -> CU/ALU/Registers + RAM -> Output + SSD/HDD) runs on Binary 0s/1s.',
      'Master Word (Word Wrap, Page Breaks, Mail Merge), Excel (=SUM, =IF, $F$1), PPT (6×6, Master), and Access (PK/FK).',
      'Always convert bit/Byte units (÷8 / ×8) and KB–TB tiers (÷1024 / ×1024) carefully step by step.',
      'Apply Star LAN, Switch vs Router, HTTPS, 2FA, and polite THINK Netiquette everywhere online.',
      'Practice HTML structural tags and Scratch (X, Y) coordinates regularly to bridge theory into real creation.',
    ],
    topicSummary:
      'Unifying hardware fundamentals, binary math, office software mastery, algorithmic logic, networking, cybersecurity, and web/block coding prepares students completely for WAEC/NECO ICT exams and real-world digital leadership.',
    practiceQuestions: [
      { question: 'Trace the path of one typed number from keyboard to permanent saved file using Hardware & Memory terms.', answer: 'Keyboard Input -> OS & App loaded inside volatile RAM -> CPU (CU directs, ALU processes) -> Saved via Ctrl+S onto non-volatile SSD/HDD secondary storage.', explanation: 'Unifies Input, Primary Memory, CPU, and Secondary Storage cleanly.' },
      { question: 'Convert 128 MB into KB, and find download time for a 128 MB file on a 16 Mbps link.', answer: '128 × 1,024 = 131,072 KB; Download speed = 16 / 8 = 2 MB/s; Time = 128 / 2 = 64 seconds.', explanation: 'Keep Bytes paired with Bytes/sec.' },
      { question: 'Explain two reasons why Star topology with a Switch outperforms Bus topology with a Hub in school labs.', answer: 'Star isolates single damaged desk cables without dropping whole rooms, and a Switch forwards data privately to the exact target port instead of broadcasting noisily.', explanation: 'Maximizes uptime and lab bandwidth.' },
      { question: 'Write a valid HTML snippet displaying bold heading "Quiz" and bulleted items "Pass" and "Merit", plus an Excel =IF formula testing score in C3 >= 50.', answer: 'HTML: <h1>Quiz</h1><ul><li>Pass</li><li>Merit</li></ul>; Excel: =IF(C3>=50, "Pass", "Fail").', explanation: 'Demonstrates clean practical coding fluency.' },
      { question: 'Evaluate X = (NOT A) AND B when A = 0 and B = 1.', answer: 'NOT 0 = 1; 1 AND 1 = 1 -> X = 1.', explanation: 'Evaluate NOT inverter inside parentheses before AND.' },
      { question: 'List three immediate protective steps upon receiving an urgent SMS asking for your parent’s bank OTP code.', answer: 'Ignore/delete without tapping links, NEVER reveal OTP/PINs to any caller, and verify status directly via the official bank app or printed helpline.', explanation: 'Real financial institutions never ask customers for OTPs.' },
    ],
  },
];
