import type { ExtraSubjectTopic } from '../../types';

export const DATA_PROC_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-data-proc-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 17,
    title: 'Data Security, Encryption & Backups',
    summary:
      'The CIA Security Triad (Confidentiality, Integrity, Availability), Authentication (2FA/MFA & password strength), Symmetric vs Asymmetric Encryption, Firewalls, Physical security, and Incremental/Differential/Full backups.',
    readMinutes: 17,
    notes: [],
    introduction:
      'One leaked USB flash drive containing unencrypted school fee ledgers or one burnt server rack without off-site backups can ruin an organization overnight! Modern Data Security locks files behind layered defense—the CIA Security Triad, Multi-Factor Authentication, cryptographic Encryption, Firewalls, and automated Incremental Backups—so data stays confidential, uncorrupted, and always recoverable.',
    definitions: [
      { term: 'The CIA Security Triad', meaning: 'Three foundational security goals: CONFIDENTIALITY (only authorized eyes view data), INTEGRITY (data cannot be secretly altered/tampered with), and AVAILABILITY (systems stay online and usable when authorized staff need them!).' },
      { term: 'Encryption (Plaintext -> Ciphertext)', meaning: 'Scrambling readable Plaintext mathematically using a Key into unreadable Ciphertext—useless to thieves even if a laptop is stolen without the decryption key!' },
      { term: 'Symmetric vs Asymmetric Encryption', meaning: 'SYMMETRIC uses ONE shared secret key to lock and unlock fast (e.g., AES); ASYMMETRIC uses a Public Key to encrypt/verify and a private secret Key to decrypt (e.g., RSA powering HTTPS locks!).' },
      { term: 'Multi-Factor Authentication (2FA / MFA)', meaning: 'Proving identity using 2+ independent factors: Something you KNOW (password/PIN), Something you HAVE (OTP phone/hardware token), and Something you ARE (fingerprint/face biometric).' },
      { term: 'Full vs Incremental vs Differential Backup', meaning: 'FULL copies everything; INCREMENTAL copies ONLY files changed since the LAST backup of any kind (fastest daily backup!); DIFFERENTIAL copies everything changed since the last FULL backup.' },
    ],
    formulas: [
      { label: 'Three Factors of Strong Login Security', expression: 'Password (Know) + Phone OTP / Security Key (Have) + Fingerprint (Are) = Robust MFA!', notes: 'Even if a scammer steals your password, 2FA blocks login without your phone or finger!' },
      { label: 'Firewall Core Job', expression: 'Untrusted Internet WAN ──▶ [FIREWALL Rules Filter] ──▶ Protected School/Bank LAN', notes: 'Blocks unauthorized network ports and suspicious incoming traffic automatically.' },
    ],
    sections: [
      {
        heading: 'CIA Triad, Encryption & Multi-Factor Authentication',
        paragraphs: [
          'Every cybersecurity defense balances the CIA Triad: Confidentiality keeps salaries and medical files unreadable via TLS/HTTPS in transit and BitLocker/AES encryption at rest; Integrity guards against tampering using checksums/digital signatures; and Availability uses UPS battery backups, dual ISP links, and DDoS mitigation so portals do not collapse on exam release day.',
          'Passwords like "123456" or "school2026" crack in milliseconds! Strong hygiene pairs long unique passphrases (12+ characters mixed unpredictably, never reused across banks and games!) with Multi-Factor Authentication (SMS/Authenticator app OTP or biometrics).',
        ],
      },
      {
        heading: 'Physical Security, Firewalls & Smart Backup Scheduling',
        paragraphs: [
          'Digital passwords cannot stop a thief walking off with an unlocked desktop server! Physical security uses biometric server-room doors, CCTV cameras, UPS surge protectors, smoke sensors, and lockable steel cabinets. Meanwhile, network Firewalls inspect incoming and outgoing packets to block unauthorized remote intruders.',
          'Finally, backups assume hardware WILL eventually fail: organizations run a Full backup every Sunday night plus rapid Incremental backups Monday–Saturday, keeping one air-gapped off-site cloud copy (3-2-1 Rule) AND regularly performing test restores—because an untested backup isn’t a backup!',
        ],
      },
    ],
    typesList: [
      { name: 'Encryption Algorithms', description: 'AES-256 (fast symmetric disk/file lock), RSA/ECC (asymmetric HTTPS & digital signatures), SHA-256 (one-way password hashing).', example: 'Responsible websites NEVER store raw plain passwords—they store salted hashes!' },
      { name: 'Backup Strategies', description: 'Full (complete snapshot), Incremental (changes since last backup—small & quick), Differential (changes since last full).', example: 'Incremental needs the Sunday Full + EVERY daily increment in order to restore completely.' },
      { name: 'Physical vs Logical Controls', description: 'Physical: keypad locks, UPS, cable locks, CCTV; Logical: passwords, 2FA, firewalls, role permissions.', example: 'Both layers work together—locked server doors + encrypted hard drives.' },
    ],
    characteristics: [
      'Symmetric encryption (one key) encrypts huge gigabyte drives far faster than Asymmetric encryption (public/private key pair).',
      'Asymmetric Public Keys can be broadcast safely to the world while Private Keys must NEVER leave the owner.',
      'Reusing identical passwords across sites turns one minor game breach into total bank/email takeover ("Credential Stuffing").',
      'Incremental backups take minimal nightly time/storage yet slightly longer step-by-step restoration than Full backups.',
    ],
    advantages: [
      'Full-disk encryption renders stolen laptops completely unreadable to thieves.',
      '2FA stops over 99% of automated password-stuffing and phishing login hijack attempts.',
      'Off-site immutable backups let hospitals and schools recover cleanly from ransomware without paying criminals!',
    ],
    disadvantages: [
      'Losing your sole decryption key or unbacked-up recovery phrase locks you out permanently alongside hackers.',
      'Complex logins without user training tempt staff into writing passwords on yellow sticky notes under keyboards!',
      'Restoring from a 30-day chain of daily incremental backups breaks if just ONE intermediate Tuesday tape fails.',
    ],
    table: {
      title: 'Backup Types & Encryption Methods Compared',
      headers: ['Method / Strategy', 'How It Works', 'Key Trade-Off'],
      rows: [
        ['Full Backup', 'Copies 100% of selected files every run', 'Fastest 1-step restore; slow & huge storage needed'],
        ['Incremental Backup', 'Copies ONLY changes since yesterday’s backup', 'Super fast & tiny nightly disk; slower multi-step restore'],
        ['Differential Backup', 'Copies changes since last Sunday Full backup', 'Moderate backup growth; fast 2-piece restore (Full + latest)'],
        ['Symmetric (AES)', 'Same single secret key encrypts & decrypts', 'Ultra-fast for big files; tricky sharing key secretly'],
        ['Asymmetric (RSA)', 'Public key locks; secret Private key unlocks', 'Solves key sharing over open Internet; slower on giant files'],
      ],
    },
    diagram: {
      title: 'Symmetric vs Asymmetric Encryption Key Flow',
      ascii:
        'SYMMETRIC:    Plaintext ──[Key K]──▶ Ciphertext ──[Same Key K]──▶ Plaintext\n' +
        '\n' +
        'ASYMMETRIC:   Plaintext ──[Receiver PUBLIC Key]──▶ Ciphertext ──[Receiver PRIVATE Key]──▶ Plaintext',
      description: 'Asymmetric cryptography lets strangers lock confidential messages using public keys that ONLY the recipient’s private key opens.',
    },
    workedExamples: [
      {
        problem: 'Match each incident to the exact violated CIA Triad pillar—Confidentiality, Integrity, or Availability: (a) A hacker floods a university portal with fake traffic so students cannot check admission letters; (b) A rogue clerk silently alters his cousin’s exam score from 41 to 81; (c) Thieves copy unencrypted patient HIV records off a lost flash drive.',
        steps: [
          '(a) Portal knocked offline from legitimate students -> Violates AVAILABILITY.',
          '(b) Unauthorized tampering altering true score -> Violates INTEGRITY.',
          '(c) Unauthorized exposure of private records -> Violates CONFIDENTIALITY.',
        ],
        answer: '(a) Availability, (b) Integrity, (c) Confidentiality.',
      },
      {
        problem: 'A clinic takes a Full backup on Sunday, then Incremental backups Monday through Thursday. If the main server SSD dies completely on Friday morning, exactly which backup files are needed for full recovery?',
        steps: [
          'Unlike Differential backups (which only need Sunday + Thursday), Incremental backups store ONLY that single day’s changes.',
          'Therefore restoration MUST apply ALL five pieces sequentially: Sunday Full + Monday Inc + Tuesday Inc + Wednesday Inc + Thursday Inc!',
        ],
        answer: 'All five backups in order: Sunday Full + Monday, Tuesday, Wednesday, and Thursday Incrementals.',
      },
    ],
    keyPoints: [
      'Data security safeguards Confidentiality, Integrity, and Availability (the CIA Triad).',
      'Encryption scrambles readable plaintext into ciphertext; Symmetric uses one key, Asymmetric uses Public/Private key pairs.',
      'Multi-Factor Authentication (Know + Have + Are) protects logins even when passwords leak.',
      'Firewalls filter suspicious network traffic while physical locks and UPS gear guard hardware rooms.',
      'Combine scheduled Full and Incremental backups under the 3-2-1 rule and test restores periodically.',
    ],
    topicSummary:
      'Layering CIA controls, strong encryption, 2FA, firewalls, physical locks, and verified backups keeps sensitive digital records confidential, intact, and resilient.',
    practiceQuestions: [
      { question: 'Define the three components of the CIA Security Triad.', answer: 'Confidentiality (restricting data access to authorized people), Integrity (keeping data accurate and untampered), and Availability (ensuring authorized users can access systems reliably).', explanation: 'Core foundation of information security.' },
      { question: 'Distinguish Symmetric Encryption from Asymmetric Encryption.', answer: 'Symmetric uses the same shared secret key for encryption and decryption (fast for bulk files); Asymmetric uses a public key to encrypt and a matched secret private key to decrypt.', explanation: 'HTTPS uses asymmetric keys first to safely exchange fast symmetric session keys.' },
      { question: 'Give one concrete example for each of the three Authentication Factors.', answer: 'Know: password/PIN; Have: phone OTP/ATM card; Are: fingerprint/facial biometric scan.', explanation: 'Combining two+ different types forms true MFA/2FA.' },
      { question: 'Compare an Incremental Backup against a Differential Backup.', answer: 'Incremental backs up only changes since the very last backup (smallest/fastest daily run); Differential backs up all changes since the last Full backup (faster 2-step restore).', explanation: 'Both pair with periodic Full backups.' },
      { question: 'State the primary job of a Network Firewall.', answer: 'Monitors and filters incoming/outgoing network packets against security rules, blocking unauthorized traffic from reaching internal servers.', explanation: 'Works alongside antivirus, never replacing it.' },
      { question: 'Why should security officers regularly run "Test Restores" on backup archives?', answer: 'To verify early that backup files aren’t corrupted, encrypted with lost passwords, or missing critical database indexes before a real emergency strikes.', explanation: 'Untested backups frequently fail during crises.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 18,
    title: 'Data Privacy & Ethics (NDPR Intro)',
    summary:
      'Computer Ethics, Digital Copyright/Plagiarism vs Open Source/Creative Commons, Nigeria Data Protection Act / NDPR & NDPC principles (lawful consent, purpose limitation, data minimization, breach notice), and cybercrime accountability.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Having technical power to scrape 50,000 student phone numbers or paste friend’s private photos onto WhatsApp groups does NOT make it ethical—or legal! Today Nigeria enforces strict privacy protection under the Nigeria Data Protection Act (2023) and NDPR rules enforced by the Nigeria Data Protection Commission (NDPC), demanding lawful consent, honest attribution against plagiarism, and responsible digital citizenship.',
    definitions: [
      { term: 'Computer Ethics', meaning: 'Moral principles governing honest, respectful use of computing systems—forbidding data snooping, software piracy, cyberbullying, impersonation, and spreading misinformation.' },
      { term: 'NDPR / Nigeria Data Protection Act (NDPC)', meaning: 'Nigeria’s national privacy law (building on the 2019 NDPR framework and overseen by NDPC) protecting citizens’ Personal Data (NIN, BVN, health, photos, bank logs) from unlawful sale or careless leaks!' },
      { term: 'Data Subject Rights', meaning: 'Legal rights belonging to every citizen: Informed Consent (plain opt-in), Right of Access (see stored data), Rectification (fix wrong details), and Erasure ("right to be forgotten").' },
      { term: 'Plagiarism vs Copyright Piracy', meaning: 'PLAGIARISM steals another writer’s words/project ideas claiming them as your own; COPYRIGHT PIRACY illegally copies/cracks paid movies, textbooks, or proprietary software without licence.' },
      { term: 'Open Source & Creative Commons', meaning: 'Free collaborative legal licences letting students study, share, and build atop software (Linux, Python, LibreOffice) or educational images cleanly when respecting credit rules.' },
    ],
    formulas: [
      { label: 'Core NDPR / Privacy Principles ("C-M-P-S-A")', expression: 'Consent (Clear opt-in) • Minimization (Only needed fields!) • Purpose Limit • Security Safeguards • Accountability', notes: 'A school sports form has NO business demanding your mother’s bank BVN—that violates Data Minimization!' },
      { label: 'Nigeria Cybercrimes Act Warning', expression: 'Hacking, Phishing, SIM-Swap Fraud, Identity Theft & Cyberstalking = Serious Federal Criminal Offences!', notes: 'Ethical hackers report bugs legally ("Responsible Disclosure") instead of extorting victims.' },
    ],
    sections: [
      {
        heading: 'Nigeria Data Protection Framework (NDPR & NDPA)',
        paragraphs: [
          'Personal data—names, phone digits, NINs, medical histories, GPS locations, school records—belongs to the Data Subject (the human citizen), NOT blindly to whichever app downloaded it! Under Nigeria’s NDPR/NDPA rules enforced by the Nigeria Data Protection Commission (NDPC), Data Controllers (schools, hospitals, fintech apps, loan apps) must obtain clear informed consent, explain honestly WHY data is collected, collect strictly minimum required fields ("Data Minimization"), lock files securely, and report serious breaches promptly.',
          'Predatory smartphone loan apps caught scraping contacts off phones to broadcast defamatory messages to relatives directly violate Nigerian privacy law—resulting in multi-million-naira NDPC sanctions and app bans!',
        ],
      },
      {
        heading: 'Academic Honesty, Piracy & Digital Citizenship',
        paragraphs: [
          'Copy-pasting an essay silently off Wikipedia without quotes and citations commits academic Plagiarism; installing cracked commercial CorelDRAW or pirated movies steals real developers’ and filmmakers’ livelihoods (Copyright infringement). Smart students use genuine free Open-Source alternatives (GIMP, Inkscape, LibreOffice, Python), cite every online source clearly, verify viral WhatsApp broadcasts before forwarding hoaxes, and protect younger classmates from online bullying.',
          'Remember the timeless Computer Ethics maxim: "Think before you click, forward, scrape, or code—treat digital files and online humans with full respect!"',
        ],
      },
    ],
    typesList: [
      { name: 'NDPR Data Roles', description: 'Data Subject (citizen whose info is held), Data Controller (school/bank deciding purpose), Data Processor (cloud host processing data).', example: 'WAEC is Controller over exam scripts; teachers are bound by confidentiality.' },
      { name: 'Software Licences Spectrum', description: 'Proprietary Commercial (Windows, MS Office), Freeware (no source code, free to use), Open Source (GPL/MIT—code open & free!), Public Domain.', example: 'Ubuntu Linux & Python thrive globally as trusted Open Source.' },
      { name: 'Ten Commandments of Computer Ethics', description: 'Do not harm others, snoop private files, steal digital work, copy unpaid software, or spread false witness online.', example: 'Avoid snooping classmates’ unlocked phone chats!' },
    ],
    characteristics: [
      'Privacy laws demand explicit, revocable consent—never tiny pre-checked hidden fine-print boxes.',
      'Data Minimization bars collecting irrelevant sensitive fields (e.g., BVN/religion) just to sign up for newsletters.',
      'Open-Source software stays legal, free, and customizable while cracked proprietary software often bundles hidden ransomware!',
      'Digital footprints live long online—future employers and universities routinely review public social posts.',
    ],
    advantages: [
      'NDPC enforcement builds citizen trust in Nigerian fintech, e-health, and digital government portals.',
      'Respecting intellectual property motivates African authors, coders, and Nollywood creators to keep innovating.',
      'Open Source tools cut school ICT licensing budgets down near zero safely.',
    ],
    disadvantages: [
      'Compliance audits, privacy policies, and breach-response protocols add legal costs for small startups.',
      'Unregulated foreign websites ignoring Nigerian law remain tricky to police across borders.',
      'Anonymous social profiles fuel stubborn harassment and financial disinformation.',
    ],
    table: {
      title: 'Ethical / Legal Distinctions in Digital Computing',
      headers: ['Issue', 'Unethical / Illegal Act', 'Ethical / Legal Alternative'],
      rows: [
        ['Personal Info (NDPR)', 'Selling student phone numbers to spam marketers', 'Collecting strictly needed details with clear opt-in consent'],
        ['Research Writing', 'Copy-pasting entire web articles into assignments', 'Summarizing in own words + citing exact author/URL'],
        ['Paid Software', 'Downloading cracked keygens (often trojan-infected!)', 'Buying valid licences OR using Open Source (LibreOffice/GIMP)'],
        ['App Permissions', 'Flashlight app secretly reading SMS & contacts', 'Minimal permissions limited strictly to app function'],
      ],
    },
    diagram: {
      title: 'NDPR Data Lifecycle & Citizen Rights Loop',
      ascii:
        '[Data Subject (You)] ──(Informed Consent & Minimal Info)──▶ [Data Controller (School/Bank)]\n' +
        '         ▲                                                            │\n' +
        '         │  Right to View / Fix / Erase + Breach Alert                ▼\n' +
        '         └───────────────────────────────────────────── [Secure Encrypted Storage & Purpose Cap]',
      description: 'Personal information remains tethered permanently to citizen rights and strict purpose limits.',
    },
    workedExamples: [
      {
        problem: 'A new Nigerian trivia mobile app asks users to enter their Full Name, Phone Number, Home Address, NIN, and grants full Contacts access just to play a free 5-question quiz. Identify two NDPR/Data Protection violations here.',
        steps: [
          '1. Violation of Data Minimization: Playing a free quiz does NOT reasonably require NIN, Home Address, or your entire friends’ phonebook!',
          '2. Violation of Purpose Limitation & Informed Consent: Hidden scraping of third-party friend contacts violates privacy of friends who never consented!',
        ],
        answer: 'Violates Data Minimization (excessive NIN/address/contacts) and Purpose Limitation/Consent.',
      },
      {
        problem: 'Why is using cracked pirated desktop software doubly bad compared with adopting genuine Open Source tools like LibreOffice and Inkscape?',
        steps: [
          'Legal & Ethical Risk: Violates copyright law and steals creators’ earned income.',
          'Cybersecurity Risk: Hackers routinely hide keyloggers, spyware, and ransomware inside cracked "free activation" installers!',
          'Open Source fix: LibreOffice and Inkscape are 100% legal, zero-cost, peer-reviewed, and malware-free.',
        ],
        answer: 'Cracks break copyright law AND frequently infect PCs with ransomware/spyware, whereas Open Source apps are legal, free, and safe.',
      },
    ],
    keyPoints: [
      'Computer Ethics requires honesty, privacy respect, zero piracy, and responsible online conduct.',
      'Nigeria’s NDPR / Data Protection Act (enforced by NDPC) grants citizens rights of consent, access, correction, and erasure.',
      'Data Minimization prohibits collecting excessive personal fields unrelated to a service’s true purpose.',
      'Plagiarism steals credit for writing/ideas; Software Piracy steals paid licences and risks bundled malware.',
      'Prefer verified Open Source and Creative Commons materials alongside honest citation.',
    ],
    topicSummary:
      'Adhering to computer ethics, academic integrity, copyright law, and Nigeria’s NDPR/NDPC privacy principles protects citizen dignity and trust across digital society.',
    practiceQuestions: [
      { question: 'Explain the principle of "Data Minimization" under Nigerian data protection rules.', answer: 'Organizations must collect ONLY the bare minimum personal data strictly necessary for the stated legal purpose—never hoarding extra details like BVN/NIN needlessly.', explanation: 'Reduces damage if a database leaks.' },
      { question: 'Name three core rights belonging to every Nigerian Data Subject under NDPR / NDPA.', answer: 'Right to give/withdraw Informed Consent, Right to Access/View stored records, Right to Correct inaccuracies, and Right to Request Erasure.', explanation: 'Enforced by the Nigeria Data Protection Commission (NDPC).' },
      { question: 'Distinguish between Plagiarism and Software Piracy.', answer: 'Plagiarism passes off someone else’s written work or ideas as your own without citation; Software Piracy illegally copies, sells, or cracks commercial software without licence.', explanation: 'Both violate intellectual honesty.' },
      { question: 'State two practical dangers of installing "cracked" free software from random internet sites.', answer: 'Breaks copyright law and frequently injects hidden ransomware, trojans, or password-stealing keyloggers into your PC.', explanation: 'Choose legal Open Source equivalents instead.' },
      { question: 'Identify what the acronym NDPC stands for in Nigeria.', answer: 'Nigeria Data Protection Commission.', explanation: 'National regulator enforcing privacy compliance.' },
      { question: 'Give two examples of respected Open Source software students can use freely without piracy.', answer: 'Ubuntu Linux, LibreOffice, Python, GIMP, Inkscape, or Mozilla Firefox.', explanation: 'Free to run, inspect, and share cleanly.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 19,
    title: 'Computer Viruses & Malware Defence',
    summary:
      'Malware taxonomy: Viruses (host file infection), Worms (network self-spread), Trojans (disguised fakes), Ransomware (file extortion), Spyware/Keyloggers & Adware; transmission routes, symptoms, Phishing defense, and Antivirus hygiene.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A staff member plugs an un-scanned cybercafé USB stick into the bursar’s PC—ten minutes later, every student fee spreadsheet turns into scrambled ".locked" garbage demanding $500 Bitcoin! Knowing exactly how Viruses, Worms, Trojans, Ransomware, Spyware, and Phishing scams invade computers empowers you to lock down classrooms and offices cleanly before damage happens.',
    definitions: [
      { term: 'Malware (Malicious Software)', meaning: 'Umbrella term for hostile programs written deliberately to damage systems, spy on secrets, hijack resources, or extort money.' },
      { term: 'Virus vs Worm', meaning: 'A VIRUS attaches onto a legitimate host file/document and spreads ONLY when humans open/copy that file; a WORM is standalone code that copies itself automatically across networks/USB drives without host files!' },
      { term: 'Trojan Horse', meaning: 'Malware disguised deceptively inside an attractive useful app ("Free Game / PDF Invoice")—once opened by the user, it secretly drops backdoors without self-replicating.' },
      { term: 'Ransomware', meaning: 'Extortion malware that encrypts every user document, database, and photo on disk—freezing work until victims pay a cryptocurrency ransom (which STILL isn’t guaranteed to unlock files!).' },
      { term: 'Phishing & Spyware/Keylogger', meaning: 'PHISHING uses fake bank/WAEC emails/SMS tricking users into typing passwords or OTPs on bogus links; SPYWARE/KEYLOGGERS silently record every keystroke and screenshot for thieves.' },
    ],
    formulas: [
      { label: 'Core Antivirus + Cyber Hygiene Shield', expression: 'Updated OS Patches + Trusted Antivirus + Disable USB AutoRun + Verified URLs + Off-Site Backup = Malware Immunity!', notes: 'Wait: NO antivirus saves you if you hand your 2FA OTP directly to a phishing scammer over the phone!' },
      { label: 'Self-Replication Test', expression: 'Needs Host File? = VIRUS  │  Network Auto-Spreads? = WORM  │  Fake Gift Mask? = TROJAN', notes: 'Wait: crisp 3-way classification tested constantly in WAEC Data Processing!' },
    ],
    sections: [
      {
        heading: 'Recognizing Malware Classes, Vectors & Infection Symptoms',
        paragraphs: [
          'Malware spreads through four dominant highways across Nigeria: infected USB flash drives shared between school cybercafés, malicious email attachments (`Receipt.pdf.exe`), fake pirated cracks/APK downloads outside Play Store, and unpatched network Worms exploiting out-of-date Windows flaws. Notice also Social Engineering/Phishing—scammers posing as bank support requesting BVN OTP codes over fake URLs (`zenith-verify-ng.xyz` instead of official bank domains!).',
          'Early infection clues scream for fast action: sudden unexplainable CPU fan roar and sluggishness, genuine documents turning into hidden "Shortcut (.lnk)" icons on USB sticks, mysterious pop-up ads everywhere, browser homepages hijacked, disabled Antivirus warnings, or strange outbound emails sent without your knowledge.',
        ],
      },
      {
        heading: 'Prevention, Containment & Safe Recovery Without Panic',
        paragraphs: [
          'Defense works best BEFORE clicks happen: keep Windows Defender or trusted updated Antivirus active cleanly (outdated virus definitions miss new threats!), turn OFF automatic USB drive AutoRun, show hidden file extensions so `Bonus.doc.exe` looks blatantly fake, enable OS auto-updates, and maintain separate non-admin accounts for daily student lab browsing.',
          'If ransomware or heavy malware strikes a lab PC: IMMEDIATELY unplug the Ethernet cable and toggle Wi-Fi OFF so worms do not jump across the school network! Boot clean recovery tools, wipe/re-image compromised machines completely if needed, and restore clean student files cleanly from offline external backups without paying criminals.',
        ],
      },
    ],
    typesList: [
      { name: 'Spreading Malware (Virus / Worm)', description: 'Viruses infect host .exe/Office macros; Worms crawl LAN/Wi-Fi routers autonomously.', example: 'WannaCry Worm paralyzed unpatched hospital PCs across 150 countries in hours!' },
      { name: 'Stealth & Extortion (Trojan / Ransomware / Spyware)', description: 'Trojan fakes usefulness; Ransomware locks disks for money; Keyloggers capture banking PINs.', example: 'Shortcut USB malware hides real folders while spawning fake `.lnk` copies.' },
      { name: 'Social Engineering (Phishing / Smishing)', description: 'Urgent fake "Account Blocked! Click within 1 hour" emails/SMS.', example: 'Inspect the true sender domain carefully—never click panicked bank links!' },
    ],
    characteristics: [
      'A Virus cannot run alone—it piggybacks onto executable files or document macros.',
      'A Worm replicates independently across network ports even without a human clicking.',
      'Trojans do NOT self-replicate; they trick users into running them voluntarily via disguise.',
      'Paying Ransomware criminals rarely guarantees key delivery and encourages future repeat attacks!',
    ],
    advantages: [
      'Updated endpoint Antivirus combined with OS updates blocks >95% of known malware automatically.',
      'Educating students/staff against phishing stops attacks before software layers are even tested.',
      'Standard guest/non-admin lab accounts prevent careless downloads from altering system files.',
    ],
    disadvantages: [
      'Brand-new "Zero-Day" malware temporarily bypasses signature-only scanners until heuristic updates arrive.',
      'Antivirus background scans consume noticeable RAM and battery on older school laptops.',
      'Human curiosity ("Free airtime bonus! Click now!") routinely defeats expensive firewalls.',
    ],
    table: {
      title: 'Six Major Cyber Threats Side-by-Side',
      headers: ['Threat Type', 'How It Spreads / Attacks', 'Signature Symptom', 'Best Direct Defense'],
      rows: [
        ['Virus', 'Attaches onto host files/macros; runs when opened', 'Corrupted .exe/documents; slow boot', 'Updated Antivirus + disable Office macros'],
        ['Worm', 'Self-propagates automatically over networks/USB', 'Bandwidth spike; whole lab infected quickly', 'OS security patches + network Firewall'],
        ['Trojan Horse', 'Disguised inside fake game/crack/PDF', 'Unexpected background apps & remote access', 'Download ONLY from official trusted stores'],
        ['Ransomware', 'Phishing/RDP break-in encrypts entire disk', 'Files turn ".locked" + ransom demand note', 'Immutable offline 3-2-1 backups!'],
        ['Spyware / Keylogger', 'Quietly logs passwords & screen activity', 'Unexplained bank alerts or account hijacks', 'Antivirus + 2FA + avoid cracked apps'],
        ['Phishing', 'Deceptive fake bank/exam email or SMS link', 'Urgent panic asking for PIN/OTP/password', 'Verify true URL + never share OTPs!'],
      ],
    },
    diagram: {
      title: 'Virus vs Worm vs Trojan Infection Mechanism',
      ascii:
        '  VIRUS:   [Clean Game.exe] ◀──(+ Virus Attaches)──▶ Needs Human Double-Click to Spread\n' +
        '  WORM:    [PC 1] ══(Auto-Exploits Network Port!)══▶ [PC 2] ══▶ [PC 3] (Zero Clicks!)\n' +
        '  TROJAN:  [Fake "Free_Airtime.apk"] ──(User Trusts Disguise)──▶ Secret Spyware Unlocked',
      description: 'Knowing exact propagation mechanics prevents network-wide lab shutdowns.',
    },
    workedExamples: [
      {
        problem: 'A school clerk inserts a cybercafé flash drive and suddenly notices all 40 PCs inside the CBT lab slowing to a crawl while generating giant network traffic—even though nobody else copied files from that flash drive. Classify the likely malware (Virus, Worm, or Trojan) and state the exact first containment step.',
        steps: [
          'Classification: Computer WORM (able to self-propagate rapidly across the local LAN onto 40 PCs automatically without human file copying!).',
          'Immediate First Containment Step: Unplug LAN switches / disconnect network Wi-Fi immediately to isolate uninfected servers, then run updated offline antivirus remediation & apply missing Windows OS patches!',
        ],
        answer: 'Computer Worm; immediately isolate infected machines from the LAN/Wi-Fi before patching OS vulnerabilities and scanning.',
      },
      {
        problem: 'Identify three clear clues spotting a Phishing email claiming to come from "First Bank Nigeria Security Team".',
        steps: [
          '1. Fake Sender Domain: Email comes from `security-firstbank@gmail.com` or `firstbannk-alert.xyz` instead of official bank domain.',
          '2. Urgent Fear/Greed Trap: Threatens "Account closed in 2 hours unless you verify ATM PIN/OTP!".',
          '3. Suspicious Link Hover: Hovering over the button points to a strange unrelated URL rather than the official HTTPS bank address.',
        ],
        answer: 'Mismatching sender domain, artificial panic demanding secret PIN/OTP, and dubious hover link URL.',
      },
    ],
    keyPoints: [
      'Malware threatens availability, privacy, and finance via Viruses, Worms, Trojans, Ransomware, and Spyware.',
      'Viruses need host files + human opens; Worms auto-spread across networks; Trojans hide inside fake useful tools.',
      'Phishing steals passwords and OTPs socially without writing complex code—ALWAYS inspect domain URLs.',
      'Keep OS updates, Antivirus definitions, and non-admin browsing accounts active cleanly.',
      'Offline 3-2-1 backups provide the ONLY reliable recovery against destructive Ransomware.',
    ],
    topicSummary:
      'Understanding malware behaviors, propagation vectors, phishing detection, antivirus maintenance, and rapid network isolation protects schools and businesses from cyber outages.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between a Computer Virus and a Computer Worm.', answer: 'A Virus attaches to a host file and requires user execution to spread, whereas a Worm is standalone code that copies itself automatically across networks.', explanation: 'Worms saturate network bandwidth fast.' },
      { question: 'Explain how a Trojan Horse differs from both Viruses and Worms.', answer: 'A Trojan tricks users by masquerading as useful safe software and typically does NOT self-replicate by itself.', explanation: 'Named after the wooden horse trick of Troy.' },
      { question: 'Name three common symptoms suggesting a PC may be infected with malware.', answer: 'Sudden unexplained system slowdown, legitimate folders turning into fake `.lnk` shortcuts, browser pop-ups/hijacked homepages, or disabled antivirus.', explanation: 'Trigger immediate offline scanning.' },
      { question: 'What is Ransomware, and why does paying criminals rarely solve the problem?', answer: 'Malware that encrypts files for cash extortion; paying still leaves backdoors active, funds future attacks, and offers zero guarantee thieves send working unlock keys.', explanation: 'Restoring verified offline backups is the clean fix.' },
      { question: 'Give three urgent safety practices if a computer in a shared school LAN shows Ransomware locking files.', answer: 'Unplug its Ethernet cable / turn off Wi-Fi immediately, alert the network admin, do NOT reboot repeatedly, and restore clean data ONLY after wiping.', explanation: 'Stops network share encryption.' },
      { question: 'State two red flags of a Phishing message targeting mobile banking users.', answer: 'Fake lookalike domain address and panicked demands to click a link or disclose a secret PIN/OTP/BVN.', explanation: 'Legitimate banks never ask for PINs or OTPs via links.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 20,
    title: 'System Maintenance & Troubleshooting',
    summary:
      'Preventive vs Corrective hardware & software maintenance, dust/thermal cooling care, UPS & surge power protection in Nigeria, logical troubleshooting step-by-step (Observe -> Hypothesize -> Test -> Fix), and POST beep/boot diagnosis.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Even million-naira servers freeze, overheat, or fry motherboards inside dusty harmattan rooms on unstable power grids unless properly maintained! Systematic System Maintenance—blocking power surges with UPS units, clearing choked cooling fans, cleaning temporary disk bloat, and following logical troubleshooting steps—keeps computers humming reliably for years without panic.',
    definitions: [
      { term: 'Preventive vs Corrective Maintenance', meaning: 'PREVENTIVE maintenance keeps machines healthy BEFORE failure (dust blowing, thermal paste, OS updates, UPS checks); CORRECTIVE repairs broken machines AFTER failure (swapping dead PSU, replacing bad RAM).' },
      { term: 'UPS (Uninterruptible Power Supply)', meaning: 'Battery-backed surge/voltage device bridging brief NEPA/grid outages cleanly so staff save files safely and shut down OS cleanly instead of crashing SSDs/OS files!' },
      { term: 'Disk Cleanup vs Defragmentation', meaning: 'Disk Cleanup deletes junk temp/cache files safely to free space; Defragmentation reorganizes scattered files neatly on older mechanical HDDs (Note: NEVER defragment modern SSDs—use TRIM!).' },
      { term: 'POST (Power-On Self-Test)', meaning: 'Rapid BIOS/UEFI hardware check testing RAM, CPU, and video card immediately at power-on; failures emit coded BEEP patterns or motherboard LED lights!' },
      { term: 'Safe Mode / Event Viewer', meaning: 'SAFE MODE boots Windows with bare minimal drivers so technicians can uninstall faulty drivers/malware; EVENT VIEWER logs crash reasons systematically.' },
    ],
    formulas: [
      { label: 'Six-Step Professional Troubleshooting Method', expression: '1. Identify Problem (Exact Error/Symptom) ─▶ 2. Check Simple Basics (Power/Cables!) ─▶\n3. Form Theory/Hypothesis ─▶ 4. Test Fix ─▶ 5. Verify Full System ─▶ 6. Document Solution!', notes: 'Wait: ALWAYS check power sockets, loose HDMI/VGA cords, and switch strips BEFORE unscrewing a motherboard!' },
      { label: 'HDD vs SSD Maintenance Distinction', expression: 'Mechanical Spinning HDD  ──▶  OK to Defragment!   │   Solid-State SSD  ──▶  TRIM Only (NO Defrag!)', notes: 'Defragging an SSD needlessly burns flash write cycles without gaining speed!' },
    ],
    sections: [
      {
        heading: 'Hardware & Power Maintenance in Tropical Nigerian Labs',
        paragraphs: [
          'Dust, humid rainy rust, and brutal voltage spikes kill far more Nigerian lab computers than software bugs! Preventive hardware care blows dry compressed air gently out of heatsink fins and PSU fans every term (never wipe bare motherboards with wet rags or bare dusty hands carrying static electricity—use an anti-static wrist strap or touch unpainted metal case!).',
          'Power protection uses TWO distinct tools cleanly: a Voltage Stabilizer/Surge Protector smooths mild brownouts and high spikes yet offers ZERO battery backup when power vanishes; an Uninterruptible Power Supply (UPS) buys 10–30 crucial minutes of clean battery time to hit Ctrl+S and shut down Windows gracefully—never plug heavy high-wattage laser printers into small PC UPS outlets or you trip the UPS battery instantly!',
        ],
      },
      {
        heading: 'Structured Troubleshooting & Common Boot Faults',
        paragraphs: [
          'Panic technicians tear apart entire PCs blindly. Systematic troubleshooting moves cleanly from cheapest, fastest external checks inward: No screen picture? Verify wall switch -> monitor power LED -> HDMI/VGA cable seated tightly -> try known-good monitor before blaming the motherboard GPU!',
          'Similarly, rhythmic POST beeps during blank-screen startup often signal dirty/unseated RAM sticks (re-seat gently with clean eraser/contact check, power unplugged!); sudden midday restarts under load signal clogged heatsink fans causing CPU thermal throttling; and corrupted Windows drivers after an update boot cleanly into Safe Mode for instant rollback.',
        ],
      },
    ],
    typesList: [
      { name: 'Preventive Care Checklist', description: 'Dust air-blowing, UPS battery test, Disk Cleanup, OS updates, browser cache clear, antivirus scan.', example: 'Keep drinks and chalk dust strictly out of CBT rooms!' },
      { name: 'Corrective Repairs', description: 'Reseating loose RAM/SATA cables, swapping dead CMOS coin battery (CR2032—fixes forgotten clock!), OS re-imaging.', example: 'Wrong PC date/time resetting on every boot usually means a flat ₦500 CMOS battery!' },
      { name: 'OS Diagnostic Tools', description: 'Task Manager (kill frozen apps/check CPU/RAM), Device Manager (missing drivers), Safe Mode, CHKDSK / SFC.', example: 'Ctrl+Shift+Esc opens Task Manager directly in Windows!' },
    ],
    characteristics: [
      'ALWAYS unplug mains power cord and discharge static electricity before opening a desktop/laptop case.',
      'Never plug high-current laser printers or electric kettles into standard desktop UPS battery sockets.',
      'Defragment mechanical HDDs only—SSDs rely on OS TRIM and suffer unnecessary wear from defragging.',
      'Resetting BIOS clock & date on every startup points straight to a dead motherboard CMOS battery.',
    ],
    advantages: [
      'Routine dust clearing and UPS maintenance easily double computer hardware lifespan from 3 years to 6–8 years.',
      'Stepwise troubleshooting cuts repair downtime dramatically without buying unnecessary replacement parts.',
      'Documenting recurring fault fixes inside a lab log solves future breakdowns in seconds.',
    ],
    disadvantages: [
      'Skipping UPS maintenance leaves dead lead-acid batteries silent—dropping power unexpectedly mid-exam!',
      'Using vacuum cleaners inside PC cases generates dangerous static sparks unless ESD-safe.',
      'Incorrect BIOS flashing or ungrounded wet cleaning can fry motherboards permanently.',
    ],
    table: {
      title: 'Common PC Fault Symptoms & Logical Root Causes',
      headers: ['Symptom Observed', 'Most Likely Fault Cause', 'First Safe Troubleshooting Step'],
      rows: [
        ['Dead—zero fan, zero LEDs', 'Unplugged cord, blown wall fuse, or dead PSU', 'Check wall outlet, surge switch & firmly re-seat AC cord'],
        ['Fans spin + rhythmic POST beeps, blank screen', 'Unseated or dusty RAM module (or GPU)', 'Unplug mains, discharge static, firmly re-seat RAM'],
        ['Clock/date resets to 2005 every power-on', 'Exhausted motherboard CMOS battery (CR2032)', 'Replace inexpensive 3V coin CMOS battery'],
        ['PC shuts down suddenly after 15 mins heavy work', 'CPU overheating from choked dust/dead fan', 'Clean heatsink dust & check CPU fan spin/thermal paste'],
        ['"No Bootable Device Found"', 'Loose SSD/HDD cable or corrupted boot partition', 'Check SATA/NVMe seating & BIOS boot order'],
      ],
    },
    diagram: {
      title: 'Power-On Failure Isolation Flow',
      ascii:
        'PC Fails to Boot ──▶ [Any Lights/Fans?] ──NO──▶ Check Wall Socket ─▶ UPS/Strip ─▶ PSU Switch\n' +
        '                          │\n' +
        '                         YES\n' +
        '                          ▼\n' +
        '                   [Monitor Image?] ──NO──▶ Monitor Power & Cable ─▶ Reseat RAM (POST Beeps)\n' +
        '                          │\n' +
        '                         YES ──▶ [Windows Loads?] ──NO──▶ Safe Mode / Check Boot Drive',
      description: 'Top-to-bottom divide-and-conquer isolation avoids wasting hours replacing healthy hardware.',
    },
    workedExamples: [
      {
        problem: 'During an exam, a desktop PC keeps resetting its system clock to "01/01/2018" every morning after NEPA goes off overnight, and a nearby PC shuts itself off abruptly after 10 minutes of video editing. Diagnose BOTH faults cleanly.',
        steps: [
          'Fault 1 (Resetting clock): Dead motherboard CR2032 CMOS lithium coin battery (which normally keeps BIOS clock and settings powered when AC is unplugged).',
          'Fault 2 (Abrupt shutdown under load): Severe CPU thermal overheating—likely clogged dust choking the heatsink fan or dried thermal paste forcing emergency thermal trip!',
        ],
        answer: 'Fault 1 = flat CMOS battery (CR2032); Fault 2 = CPU thermal overheating from dust/fan blockage.',
      },
      {
        problem: 'Why should a school lab NEVER plug a 1,200-Watt laser printer into the battery-backed socket of a small 650 VA desktop UPS, and why should SSD laptops NOT run traditional Disk Defragmenter?',
        steps: [
          'Laser Printer vs Small UPS: Laser fuser heaters surge over 1,000+ Watts instantly—overloading and tripping/frying a 650 VA (~390 W) PC UPS cleanly meant only for the system unit + LED screen.',
          'SSD vs Defrag: SSDs read all flash memory cells at uniform electronic speed regardless of physical block order, whereas defragging performs thousands of pointless writes that shorten flash lifespan!',
        ],
        answer: 'Laser printer fusers overload small UPS inverters; SSDs gain zero speed from defrag while suffering extra flash wear.',
      },
    ],
    keyPoints: [
      'Preventive maintenance prevents crashes cleanly via dust clearing, UPS batteries, updates, and temp-file cleanup.',
      'UPS devices provide clean emergency battery time to save files; Surge Protectors block voltage spikes without battery runtime.',
      'Defragment mechanical HDDs only—use OS TRIM rather than defragmentation on SSDs.',
      'Troubleshoot systematically: identify symptoms -> verify simple power/cables -> isolate inside -> verify -> document.',
      'Always unplug AC cords and discharge static electricity before touching internal RAM or circuit boards.',
    ],
    topicSummary:
      'Disciplined preventive care, reliable UPS power conditioning, and logical stepwise troubleshooting preserve computer speed, data safety, and hardware longevity.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Preventive Maintenance and Corrective Maintenance with one PC example each.', answer: 'Preventive keeps hardware/software healthy before breakdown (e.g., blowing cooling dust or updating antivirus); Corrective repairs an active fault after breakdown (e.g., replacing failed RAM).', explanation: 'Preventive is far cheaper long-term.' },
      { question: 'Explain the role of a UPS (Uninterruptible Power Supply) in a computer lab.', answer: 'Conditions incoming electrical spikes AND supplies instant battery power during blackouts so users save work and shut down safely without corrupting files.', explanation: 'Unlike bare surge strips which carry zero battery.' },
      { question: 'What motherboard component is usually dead when a PC forgets date, time, and BIOS settings whenever unplugged?', answer: 'The 3V CMOS coin battery (CR2032).', explanation: 'Cheap and fast to swap safely.' },
      { question: 'Why should technicians avoid running classic Disk Defragmentation on a modern Solid-State Drive (SSD)?', answer: 'SSDs have zero moving read-write heads so scattered blocks do not slow reads, while defragging unnecessarily consumes limited flash write cycles.', explanation: 'Windows automatically runs TRIM on SSDs instead.' },
      { question: 'List the logical first three checks before opening a PC case when a monitor stays completely blank.', answer: 'Verify wall socket/UPS power, confirm monitor power button/cable is on, and check both ends of the VGA/HDMI video cable.', explanation: 'Resolves most simple lab tickets immediately.' },
      { question: 'When is Windows Safe Mode especially useful during software troubleshooting?', answer: 'When a corrupted new device driver, broken update, or startup malware prevents normal Windows desktop boot—Safe Mode loads bare minimal drivers so you can uninstall it.', explanation: 'Diagnostic minimal environment.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 21,
    title: 'Big Data, AI & Automation Intro',
    summary:
      'Big Data 4Vs (Volume, Velocity, Variety, Veracity), Artificial Intelligence vs Machine Learning vs Deep Learning, Supervised vs Unsupervised learning, IoT sensor data streams, Nigerian FinTech/AgriTech automation, and AI bias/ethics.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every second, Nigerian POS terminals, telecom towers, satellite weather sensors, and fintech apps generate millions of live transactions far too huge and fast for one spreadsheet! Modern Data Processing harnesses Big Data pipelines alongside Artificial Intelligence and Machine Learning—powering real-time bank fraud blockers, voice translation, crop disease phone scanners, and smart automation.',
    definitions: [
      { term: 'Big Data & The 4Vs', meaning: 'Massive complex datasets beyond standard SQL/Excel limits, defined by VOLUME (terabytes/petabytes), VELOCITY (high streaming speed), VARIETY (text, video, GPS, tables), and VERACITY (trustworthiness/noise cleanliness).' },
      { term: 'Artificial Intelligence (AI)', meaning: 'Broad computer science field creating machines able to perform tasks normally requiring human intelligence (vision, language, planning, reasoning).' },
      { term: 'Machine Learning (ML)', meaning: 'Key AI subset where algorithms learn patterns directly from historical data examples instead of following rigid hand-coded IF-ELSE rules!' },
      { term: 'Supervised vs Unsupervised Learning', meaning: 'SUPERVISED ML trains on labelled answers (10,000 fraud vs legitimate transfers to spot fraud); UNSUPERVISED ML discovers hidden groups inside unlabelled data automatically (customer shopping clusters).' },
      { term: 'IoT (Internet of Things)', meaning: 'Physical everyday sensors and devices embedded with chips & Wi-Fi/SIMs (smart farm soil probes, electricity meters, solar trackers) streaming live data continuously.' },
    ],
    formulas: [
      { label: 'AI Nesting Hierarchy', expression: '[Artificial Intelligence (Broad)]  ⊃  [Machine Learning (Data-Trained)]  ⊃  [Deep Learning (Multi-Layer Neural Nets)]', notes: 'Every Deep Learning system is ML and AI—yet classic rule chatbots are AI without ML!' },
      { label: 'The Big Data 4Vs Formula', expression: 'Volume (Scale)  +  Velocity (Speed)  +  Variety (Mixed Formats)  +  Veracity (Data Quality)', notes: 'Garbage Big Data ("low Veracity") still yields wrong AI predictions under GIGO!' },
    ],
    sections: [
      {
        heading: 'From Big Data Streams to Machine Learning Predictions',
        paragraphs: [
          'Traditional programs obey explicit instructions ("IF temperature > 38 °C print Fever"). Yet nobody can hand-write 10 million IF-statements describing how a human face, Yoruba tone phrase, or cassava mosaic leaf spot looks pixel-by-pixel! Machine Learning flips the script: feed a neural model 50,000 labelled healthy and diseased cassava leaf photos, and optimization automatically tunes millions of numeric weights until the model recognizes infections accurately offline on a farmer’s phone!',
          'Behind large AI engines sit Big Data pipelines handling colossal Volume (petabytes of telecom logs), blinding Velocity (detecting stolen ATM card patterns in 80 milliseconds before checkout clears!), diverse Variety (JSON receipts + CCTV frames + voice clips), and strict Veracity cleaning missing/noisy entries.',
        ],
      },
      {
        heading: 'Opportunities, Job Shifts & AI Risks (Bias & Hallucination)',
        paragraphs: [
          'Across Nigeria, AI & automation now detect mobile-money fraud at banks, route ambulance logistics, auto-grade mock practice essays, and trigger drip irrigation pumps straight from IoT moisture sensors. However, smart citizens guard vigilantly against critical AI flaws: Training Bias (models trained solely on European faces fail miserably recognizing darker skin or local accents!), Confident Hallucinations (generative language bots inventing plausible fake court citations!), Privacy over-collection, and routine clerical displacement.',
          'Crucially, AI excels as a fast co-pilot—NEVER replace human clinical judgment, legal verification, or academic honesty with blind copy-paste!',
        ],
      },
    ],
    typesList: [
      { name: 'The Big Data 4Vs', description: 'Volume (sheer terabytes), Velocity (real-time streaming), Variety (structured+video/audio), Veracity (clean accuracy).', example: 'Paystack/NIBSS processes high-velocity transfer streams continuously.' },
      { name: 'Machine Learning Paradigms', description: 'Supervised (regression/classification on labels), Unsupervised (clustering/grouping), Reinforcement (trial-and-reward gaming/robotics).', example: 'Predicting exam scores from study hours = Supervised Regression!' },
      { name: 'IoT + Automation Examples', description: 'Prepaid smart electricity meters, automated greenhouse vents, GPS fleet tracking.', example: 'Saves fuel, theft, and manual meter-reading errors.' },
    ],
    characteristics: [
      'Traditional programming supplies Rules + Data -> Answers; Machine Learning learns Rules from Data + Example Answers!',
      'More diverse, clean, un-biased training data beats bloated messy data every time ("Veracity > Volume").',
      'Deep Learning uses layered Artificial Neural Networks inspired loosely by brain neurons—great for images and speech.',
      'AI tools carry statistical confidence probabilities—not moral intuition or guaranteed truth!',
    ],
    advantages: [
      'Processes vast multi-million-row datasets and screens thousands of medical scans faster than human eyes alone.',
      'Real-time anomaly detection saves banks and cardholders billions from fraud within milliseconds.',
      '24/7 IoT farm/industrial sensors cut waste, downtime, and dangerous human hazard exposure.',
    ],
    disadvantages: [
      'Training large AI clusters demands massive electricity, water cooling, and costly GPUs.',
      'Biased historical datasets bake racial, gender, or income discrimination quietly into automated loan rejections!',
      'Deepfake voices and fake AI-generated videos supercharge financial scams unless verified carefully.',
    ],
    table: {
      title: 'Classic Rules Software vs Machine Learning vs Big Data',
      headers: ['Dimension', 'Traditional Code', 'Machine Learning (AI)', 'Big Data Analytics'],
      rows: [
        ['How Logic Forms', 'Explicit human-written IF-ELSE rules', 'Model learns weights from data examples', 'Distributed storage/queries across huge clusters'],
        ['Ideal Tasks', 'Payroll tax math, bank ledger CRUD', 'Speech recognition, fraud flags, photo scan', 'Telecom call records, national climate archives'],
        ['Main Bottleneck', 'Impossible to hand-code blurry vision rules', 'Needs huge clean labelled datasets & bias audit', 'Slow single PC disks crash—needs distributed clouds'],
      ],
    },
    diagram: {
      title: 'Traditional Coding vs Machine Learning Paradigm Flip',
      ascii:
        'CLASSIC CODING:    [Rules + Raw Data]  ─────▶  [Computer Program]  ─────▶  [Answers]\n' +
        '\n' +
        'MACHINE LEARNING:  [Example Data + Known Answers] ─▶ [ML Training] ─▶ [Learned Model/Rules!]',
      description: 'Machine Learning infers generalized decision patterns directly from labelled examples.',
    },
    workedExamples: [
      {
        problem: 'A Nigerian fintech builds an automatic fraud detector checking 2,000,000 mobile transfers hourly across CSV bank ledgers, device GPS coordinates, and user selfie KYC photos—rejecting noisy malformed rows. Map each piece cleanly to the Big Data 4Vs.',
        steps: [
          'Volume: Millions of accumulated daily historical transfers spanning terabytes.',
          'Velocity: 2,000,000 live checks/hour requiring sub-second blocking.',
          'Variety: Mix of structured tabular bank amounts + GPS coordinates + unstructured selfie photos.',
          'Veracity: Filtering out corrupted, missing, or spoofed noisy rows before model scoring.',
        ],
        answer: 'Volume (millions of rows), Velocity (2M/hr live speed), Variety (tables+GPS+photos), Veracity (filtering corrupt rows).',
      },
      {
        problem: 'Explain what "AI Training Bias" means using a medical or hiring scenario, and give one concrete fix.',
        steps: [
          'Bias Scenario: If a skin-cancer image AI trains 98% on pale European skin photos and barely any Nigerian/dark skin photos, accuracy drops dangerously for African clinics!',
          'Concrete Fix: Curate balanced, representative local datasets covering diverse skin tones, regions, and genders, and test accuracy separately across every group before launch!',
        ],
        answer: 'Unrepresentative training datasets break fairness for omitted groups; cure via diverse representative curation and subgroup auditing.',
      },
    ],
    keyPoints: [
      'Big Data characterizes extreme data challenges via Volume, Velocity, Variety, and Veracity.',
      'AI is the broad goal; Machine Learning trains models from data; Deep Learning stacks multi-layer neural nets.',
      'Supervised ML uses labelled historical answers while Unsupervised ML groups raw unlabelled patterns.',
      'IoT sensors connect physical farms, power meters, and logistics fleets directly into real-time pipelines.',
      'Always audit AI outputs against training bias, fake deepfakes, and confident factual hallucinations.',
    ],
    topicSummary:
      'Understanding Big Data’s 4Vs, Machine Learning training loops, IoT feeds, and ethical bias safeguards prepares learners to harness modern automation responsibly.',
    practiceQuestions: [
      { question: 'Name and define all "4Vs" of Big Data.', answer: 'Volume (massive scale), Velocity (high real-time streaming speed), Variety (diverse structured/unstructured formats), and Veracity (data quality/trustworthiness).', explanation: 'Core framework distinguishing Big Data from regular databases.' },
      { question: 'Contrast Traditional Rule-Based Programming with Supervised Machine Learning.', answer: 'Traditional coding applies explicit human-written rules to data to output answers; Supervised ML feeds example data plus known labelled answers so algorithms learn predictive rules automatically.', explanation: 'Crucial for messy vision and voice recognition.' },
      { question: 'Explain the relationship connecting Artificial Intelligence, Machine Learning, and Deep Learning.', answer: 'Deep Learning is a neural-network branch inside Machine Learning, which is itself a data-driven subset inside broad Artificial Intelligence.', explanation: 'Concentric nested fields.' },
      { question: 'Give two concrete Nigerian IoT or automation applications improving agriculture or cities.', answer: 'Solar soil-moisture IoT probes triggering automatic drip irrigation; prepaid smart meters billing households transparently.', explanation: 'Plus GPS fleet trackers and instant mobile fraud shields.' },
      { question: 'Why might an AI chatbot still output an invented false legal case or wrong math formula?', answer: 'Language models predict probable word sequences from text patterns rather than verifying real-world facts—known as AI Hallucination.', explanation: 'Always cross-check critical citations manually.' },
      { question: 'Distinguish Supervised Learning from Unsupervised Learning with one quick example each.', answer: 'Supervised uses labelled answers (email marked Spam vs Not-Spam); Unsupervised discovers natural clusters in unlabelled data (grouping supermarket shoppers by basket traits).', explanation: 'Labels vs unlabelled clustering.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 22,
    title: 'Project Documentation & User Manuals',
    summary:
      'Software Development Life Cycle (SDLC) overview, Technical System Documentation (DFDs, Flowcharts, ERDs, Data Dictionaries) vs End-User Manuals (installation, step-by-step screenshots, FAQs, troubleshooting), and version numbering (v1.0.2).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine building an amazing school CBT or hospital pharmacy app—then graduating without leaving any setup guide, database schema diagram, or password-reset manual! Six months later, nobody knows how to add next term’s teachers or fix a printer error, so the software gets abandoned completely. Writing crisp System Documentation and clear User Manuals transforms fragile student code into durable professional software!',
    definitions: [
      { term: 'System / Technical Documentation', meaning: 'Internal engineering blueprint written FOR developers & IT maintainers—holding ERDs, Data Flow Diagrams, source-code comments, database Data Dictionary, API endpoints, and backup scripts.' },
      { term: 'User Manual (End-User Documentation)', meaning: 'Plain-English step-by-step handbook written FOR everyday staff/students—explaining login, daily workflows, annotated screenshots, FAQs, and simple error troubleshooting without jargon!' },
      { term: 'Data Dictionary', meaning: 'Structured reference catalogue documenting every database table, exact field name, data type, character length, Key role, and validation constraint (e.g., `Age INT 10..25`).' },
      { term: 'System Flowchart vs Program Flowchart', meaning: 'SYSTEM flowchart traces high-level files/inputs/outputs across departments; PROGRAM flowchart maps detailed step-by-step decision logic inside ONE program (Start/Stop Ovals, Input/Output Parallelograms, Process Rectangles, Decision Diamonds!).' },
      { term: 'Semantic Versioning (Major.Minor.Patch)', meaning: 'Clean release tags like v2.1.4: Major (breaking overhaul), Minor (new backwards-safe feature), Patch (quick bug fix)—plus a Dated Changelog!' },
    ],
    formulas: [
      { label: 'Core Flowchart Symbols Standard', expression: '(OVAL) = Start / Stop    │    [RECTANGLE] = Process / Calculation\n/PARALLELOGRAM/ = Input / Output    │    <DIAMOND> = Yes/No Decision    │    ──▶ Arrow = Flow!', notes: 'Wait: NEVER draw a Decision Diamond with just one exit arrow—always label both YES and NO branches!' },
      { label: 'SDLC Six Classic Stages', expression: '1. Feasibility Study ─▶ 2. Analysis ─▶ 3. Design ─▶ 4. Coding/Build ─▶ 5. Testing ─▶ 6. Deployment & Documentation!', notes: 'Documentation runs alongside EVERY stage—never left hastily for the last midnight!' },
    ],
    sections: [
      {
        heading: 'Internal Technical Docs vs Friendly End-User Manuals',
        paragraphs: [
          'Good documentation targets two wildly different readers! Technical Documentation equips the NEXT programmer or network engineer years later: include an Architecture Overview, complete ERD, Data Dictionary listing every column (`Admission_No VARCHAR(12) PK`), installation environment commands (`.env.example`), security setup, and clean in-code comments explaining WHY tricky logic exists.',
          'By contrast, an End-User Manual assumes a busy school secretary or nurse wants answers fast without touching SQL! Organize it cleanly around common user jobs ("How to Register a New Student", "How to Print Term Receipts"), pair simple numbered steps with arrow-annotated screenshots, add a Glossary, and end with an "Error Code & FAQ Quick Fixes" table.',
        ],
      },
      {
        heading: 'System Analysis Tools: Flowcharts, Pseudocode & Data Dictionaries',
        paragraphs: [
          'Before writing code lines or printing project reports, analysts clarify logic using Flowcharts and Pseudocode: an Oval opens `START`, a Parallelogram `INPUT Score`, a Diamond asks `IS Score >= 50?`, branching YES to `PRINT "PASS"` and NO to `PRINT "FAIL"` before closing in an `END` Oval. Both programmers and examiners understand clean flowcharts instantly.',
          'Finally, keep projects honest through version control (`v1.0.0`, `v1.1.0`) and a clean Changelog noting release dates, new fixes, and exact author credits—essential for NECO/WAEC Data Processing project defense!',
        ],
      },
    ],
    typesList: [
      { name: 'System / Programmer Artifacts', description: 'Feasibility Report, Data Flow Diagram (DFD), ERD, Data Dictionary, Program Flowcharts, Source Comments.', example: 'Saves new IT hires weeks guessing undocumented table columns.' },
      { name: 'End-User Training Artifacts', description: 'Quick-Start Card, Full Illustrated User Manual, Video Walkthroughs, Built-in Context Help & FAQs.', example: 'Reduces helpless support phone calls to the developer dramatically.' },
      { name: 'SDLC Testing Phases', description: 'Unit Testing (1 function), Integration Testing (modules together), System Testing, UAT (User Acceptance Test with real staff!).', example: 'Never deploy school software live without UAT sign-off by actual teachers!' },
    ],
    characteristics: [
      'Technical documentation talks architecture, schemas, and code; User Manuals talk simple plain-language daily tasks.',
      'Every flowchart starts and terminates in rounded Ovals and branches Decisions cleanly with Yes/No labels.',
      'A Data Dictionary records exact column names, types, sizes, keys, and sample valid entries.',
      'Keep documentation strictly updated alongside code changes—outdated docs mislead teams worse than empty files!',
    ],
    advantages: [
      'Prevents "bus factor" disasters where software collapses if the original coder leaves.',
      'Cuts staff onboarding and daily helpdesk interruptions sharply through clear FAQ guides.',
      'Proves methodical SDLC planning and professionalism during WAEC/university project viva defenses.',
    ],
    disadvantages: [
      'Writing clear, screenshot-annotated documentation takes serious time builders often rush.',
      'Forgetting to update manuals after UI button changes confuses users immediately.',
      'Publishing sensitive internal passwords inside READMEs leaks security keys fatally (use placeholders!).',
    ],
    table: {
      title: 'Technical Documentation vs User Manual Comparison',
      headers: ['Aspect', 'Technical / System Documentation', 'End-User Manual'],
      rows: [
        ['Target Reader', 'Developers, DBAs, System Maintainers', 'Bursars, Teachers, Clerks, Customers'],
        ['Core Contents', 'ERD, Data Dictionary, Code Architecture, APIs', 'Screenshots, Step-by-step tasks, FAQs, Error help'],
        ['Language Style', 'Precise technical specs & schemas', 'Friendly plain English free of heavy jargon'],
        ['Key Purpose', 'Maintain, scale, debug, and upgrade software', 'Operate software accurately every workday'],
      ],
    },
    diagram: {
      title: 'Standard Program Flowchart Decision Logic',
      ascii:
        '      ( START )\n' +
        '          │\n' +
        '          ▼\n' +
        '   / INPUT Score /\n' +
        '          │\n' +
        '          ▼\n' +
        '  < Score >= 50 ? > ──NO──▶ [ Set Grade = "FAIL" ] ──┐\n' +
        '          │                                          │\n' +
        '         YES                                         │\n' +
        '          ▼                                          │\n' +
        '  [ Set Grade = "PASS" ] ────────────────────────────┤\n' +
        '                                                     ▼\n' +
        '                                             / PRINT Grade / ──▶ ( STOP )',
      description: 'Precise geometric shapes separate start/stop, user I/O, calculation blocks, and binary Yes/No branches cleanly.',
    },
    workedExamples: [
      {
        problem: 'A student builds a School Clinic Records software project. List three components she MUST place inside Technical Documentation and three components inside her End-User Nurse Manual.',
        steps: [
          'Technical Docs: (1) Complete Patient-Visit ERD, (2) Data Dictionary specifying types/lengths/keys for every column, (3) Setup & backup guide for IT admins.',
          'User Manual: (1) Illustrated step-by-step guide "How to Admit & Log a Student", (2) Search/print quick guide, (3) Common Errors & FAQ troubleshooting table ("What if Patient ID isn’t found?").',
        ],
        answer: 'Tech Docs = ERD, Data Dictionary, Setup/Backup specs; User Manual = Annotated task steps, screenshots, and FAQ fixes.',
      },
      {
        problem: 'Draw out the sequence of flowchart shapes needed to compute and print Area = Length × Width of a rectangle.',
        steps: [
          '1. Oval: START.',
          '2. Parallelogram: INPUT Length, Width.',
          '3. Rectangle: Area = Length * Width (Process/Computation!).',
          '4. Parallelogram: PRINT Area (Output).',
          '5. Oval: STOP.',
        ],
        answer: 'Oval(START) -> Parallelogram(INPUT) -> Rectangle(Area = L*W) -> Parallelogram(PRINT Area) -> Oval(STOP).',
      },
    ],
    keyPoints: [
      'System Documentation serves programmers/IT admins; User Manuals guide everyday non-technical operators.',
      'Include ERDs, Data Dictionaries, and Flowcharts to clarify database rules and program paths permanently.',
      'Flowcharts standardize Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), and Diamond (Decision).',
      'Always test with real users (UAT) and maintain Semantic Version changelogs (v1.0.0) cleanly.',
      'Never hardcode real passwords or API secrets inside READMEs or sample documentation!',
    ],
    topicSummary:
      'Disciplined SDLC documentation, clean data dictionaries, standard flowcharts, and user-friendly manuals ensure software projects stay usable and maintainable long-term.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Technical System Documentation and an End-User Manual.', answer: 'Technical docs guide developers/maintainers using ERDs, code logic, and data dictionaries; User Manuals guide non-technical staff using plain task steps, screenshots, and FAQs.', explanation: 'Different audiences require tailored language.' },
      { question: 'Identify the exact flowchart shape for: (a) Start/End, (b) Input/Output, (c) Arithmetic Process, and (d) Conditional Branch.', answer: '(a) Oval/Rounded Terminator, (b) Parallelogram, (c) Rectangle, (d) Diamond.', explanation: 'Universal ANSI/ISO flowchart notation.' },
      { question: 'What information lives inside a database Data Dictionary?', answer: 'Every table’s field names, exact data types, character lengths, Primary/Foreign Key markers, default values, and validation rules.', explanation: 'Blueprint reference preventing type mismatches.' },
      { question: 'Explain User Acceptance Testing (UAT) before full software rollout.', answer: 'Having real target users (teachers, nurses, cashiers) test finished software on realistic tasks to verify usability and catch overlooked edge cases before launch.', explanation: 'Final check before live deployment.' },
      { question: 'In Semantic Versioning v2.3.1, what do the three numbers "2", "3", and "1" represent?', answer: '2 = Major release (large overhaul), 3 = Minor release (new backwards-compatible features), 1 = Patch release (bug/security fix).', explanation: 'Helps teams gauge upgrade risk instantly.' },
      { question: 'Why should programmers document code and schemas DURING development rather than rushing everything on final project day?', answer: 'Memory of complex edge-case logic fades quickly; live documentation catches design flaws early and keeps schemas synchronized.', explanation: 'Saves time during handovers and viva exams.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 23,
    title: 'Data Processing Career Pathways',
    summary:
      'High-demand IT & Data professions (Data Analyst, Database Administrator, Software Engineer, Network/SysAdmin, Cybersecurity Analyst, UI/UX Designer), Nigerian & global certification tracks, ethical professionalism, and building a project portfolio.',
    readMinutes: 15,
    notes: [],
    introduction:
      'From Lagos fintech unicorns like Paystack and Flutterwave to hospitals, ministries, agricultural logistics startups, and global remote engineering teams, organizations everywhere urgently hire skilled Nigerian tech talent! Knowing exactly what a Data Analyst, DBA, Software Engineer, Network Admin, and Cybersecurity Specialist do every day lets you chart smart university choices and hands-on portfolios right from SS1–SS3.',
    definitions: [
      { term: 'Data Analyst vs Data Scientist', meaning: 'DATA ANALYST cleans, queries (SQL/Excel), and visualizes historical business trends (Power BI/Tableau) to guide decisions; DATA SCIENTIST adds Python statistics and Machine Learning to build predictive AI models!' },
      { term: 'Database Administrator (DBA)', meaning: 'Specialist responsible for DBMS performance tuning, index design, daily tested backups, user access control, and 99.99% database uptime across banks and institutions.' },
      { term: 'Network Administrator vs Cybersecurity Analyst', meaning: 'NETWORK ADMIN designs, wires, and monitors switches, routers, LAN/WAN Wi-Fi stability; CYBERSECURITY ANALYST defends against phishing, ransomware, firewall holes, and cyber attacks!' },
      { term: 'Software / Full-Stack Developer', meaning: 'Engineer writing tested clean code across client interfaces (Frontend HTML/CSS/React), business logic APIs (Backend Python/Node/Java), and databases.' },
      { term: 'Computer Professionals Registration Council of Nigeria (CPN) & NCS', meaning: 'Nigerian statutory bodies (CPN regulates licensing & standards; Nigeria Computer Society NCS advances professional excellence across IT practitioners).' },
    ],
    formulas: [
      { label: 'Employability Success Equation', expression: 'Core Theory (SQL / Networks / Security) + Real Hands-On Portfolio Projects + Ethical Reliability = Career Readiness!', notes: 'Wait: employers value 2 real working GitHub/Excel projects far higher than 10 unapplied paper certificates!' },
      { label: 'Key Skill-to-Career Mapping', expression: 'SQL + Excel + Charts ──▶ Data Analyst  │  HTML/CSS/JS/Python ──▶ Developer  │  TCP/IP + Linux ──▶ SysAdmin / Security', notes: 'Every SS1–SS3 Data Processing chapter maps directly onto thriving paid professions!' },
    ],
    sections: [
      {
        heading: 'Exploring Core Data & Computing Careers',
        paragraphs: [
          'Every industry now runs on digital pipes: Data Entry & Records Officers maintain accurate clinic/school registries; Data Analysts convert messy sales spreadsheets into crisp SQL + Power BI dashboards revealing which branches bleed profit; DBAs safeguard multi-terabyte Oracle/PostgreSQL banking vaults; Network & Systems Engineers keep fibre links, cloud Linux boxes, and CBT exam servers online; and UI/UX Designers craft intuitive mobile interfaces accessible even to first-time market traders.',
          'Meanwhile, Cybersecurity Analysts rank among Nigeria’s fastest-growing roles—conducting ethical penetration tests, locking down phishing exposure, and ensuring banks comply strictly with CBN and NDPC data-protection mandates.',
        ],
      },
      {
        heading: 'Degrees, Practical Portfolios & Professional Conduct',
        paragraphs: [
          'Whether pursuing Computer Science, Software Engineering, Information Systems, or Cyber Security in university/polytechnic, OR launching fast via practical vocational tracks, start building tangible artifacts NOW: publish clean SQL school-result demos, build a responsive community HTML/CSS site, design sharp CorelDRAW civic flyers, and master touch-typing speed and spreadsheets!',
          'True IT professionalism rests equally on soft skills: clear plain-English communication with non-technical bosses, strict confidentiality with client passwords/salaries, punctual delivery, and lifelong curiosity—because tools evolve every five years while fundamentals (databases, logic, security) last decades!',
        ],
      },
    ],
    typesList: [
      { name: 'Data & Analytics Track', description: 'Data Entry Officer, Business/Data Analyst, Data Engineer, Machine Learning Scientist.', example: 'Uses Excel, SQL, Python, Power BI/Tableau heavily.' },
      { name: 'Infrastructure & Defence Track', description: 'Network Engineer, Cloud/Linux SysAdmin, DBA, SOC Cybersecurity Analyst.', example: 'Uses TCP/IP, routing, firewalls, Linux CLI, backup testing.' },
      { name: 'Product & Media Creation Track', description: 'Web/Mobile App Developer, UI/UX Designer, DTP Graphic Designer, Technical Writer.', example: 'Uses HTML/CSS/JS, Figma, CorelDRAW/Photoshop, clear manuals.' },
    ],
    characteristics: [
      'A Data Analyst focuses on cleaning/interpreting business records, while a DBA keeps the database server fast and safe.',
      'Nigerian remote digital engineers increasingly earn globally while living locally when paired with reliable power/internet.',
      'Ethical confidentiality holds IT staff strictly bound never to peek at or leak colleagues’ pay/medical records.',
      'Professional bodies like CPN and NCS set national ethics, exams, and industry standards in Nigeria.',
    ],
    advantages: [
      'Global remote job flexibility plus cross-sector demand (banking, health, telecoms, edtech, agritech).',
      'Low startup barrier—a working laptop and focused learning can launch a freelance career cleanly.',
      'Strong upward pay progression alongside continuous certification and real problem-solving.',
    ],
    disadvantages: [
      'Tech frameworks evolve rapidly, requiring lifelong self-study to stay relevant.',
      'Critical DBA and network admins occasionally handle stressful midnight outage emergencies.',
      'High-speed cyber threats leave zero margin for sloppy security habits.',
    ],
    table: {
      title: 'IT & Data Processing Career Pathways Matrix',
      headers: ['Career Title', 'Daily Primary Duty', 'Top Core Tools / Skills', 'Relevant Certification / Body'],
      rows: [
        ['Data Analyst', 'Clean & analyze data for business insights', 'Excel, SQL, Power BI, Statistics', 'Google Data Analytics / Microsoft PL-300'],
        ['Database Admin (DBA)', 'Manage DB tuning, access & tested backups', 'PostgreSQL, MySQL, Oracle, SQL', 'Oracle / PostgreSQL DBA tracks'],
        ['Cybersecurity Analyst', 'Defend networks, audit logs & block attacks', 'Firewalls, Linux, SIEM, NDPR, Ethical Hacking', 'CompTIA Security+ / CEH / CISSP'],
        ['Network Engineer', 'Design, wire & troubleshoot LAN/WANs', 'Switches, Routers, TCP/IP, Fibre', 'Cisco CCNA / CompTIA Network+'],
        ['Full-Stack Web Dev', 'Build responsive web apps, APIs & DBs', 'HTML/CSS, JavaScript, Python/Node, Git', 'Portfolio projects + CPN/NCS recognition'],
      ],
    },
    diagram: {
      title: 'Connecting School Data Processing to Tech Careers',
      ascii:
        '  Spreadsheets & SQL ──────────────▶ [Data Analyst / DBA]\n' +
        '  Networks, Security & Maintenance ─▶ [Network Engineer / Cybersecurity]\n' +
        '  HTML/CSS, DTP & Documentation ───▶ [Web Developer / UI-UX / Graphics Pro]',
      description: 'Every foundational SS1–SS3 module lays the exact practical groundwork for high-impact careers.',
    },
    workedExamples: [
      {
        problem: 'Distinguish cleanly between the daily job of a Database Administrator (DBA) and a Data Analyst at a Nigerian hospital.',
        steps: [
          'DBA: Ensures the hospital PostgreSQL database stays fast, secured with proper nurse vs doctor access permissions, and backed up daily without data loss.',
          'Data Analyst: Queries de-identified patient records with SQL/Excel to track malaria seasonal spikes, bed occupancy %, and medicine restock forecasts for the Chief Medical Director!',
        ],
        answer: 'DBA runs database security, speed, and backups; Data Analyst queries and visualizes data insights for leadership decisions.',
      },
      {
        problem: 'Name Nigeria’s statutory regulatory body for IT professionals and suggest two portfolio items an SS3 student can build right away.',
        steps: [
          'Statutory Body: CPN (Computer Professionals Registration Council of Nigeria), alongside NCS (Nigeria Computer Society).',
          'Immediate Portfolio Ideas: (1) Automated Excel + SQL Student Gradebook calculating GPAs and Pass/Fail stats; (2) Responsive clean HTML/CSS school department site or CorelDRAW event pack.',
        ],
        answer: 'CPN / NCS; start building real SQL/Excel trackers and clean responsive HTML/CSS pages now.',
      },
    ],
    keyPoints: [
      'Data Processing foundations unlock diverse high-demand careers across Data, Software, Networks, Design, and Security.',
      'Data Analysts extract business insights; DBAs manage database security/uptime; Cybersecurity guards against breaches.',
      'CPN (statutory regulator) and NCS champion computer professionalism and ethics in Nigeria.',
      'Combine school theory with real tangible projects (Excel models, SQL schemas, HTML/CSS websites) early.',
      'Integrity, strict confidentiality over sensitive user files, and lifelong learning define top tech professionals.',
    ],
    topicSummary:
      'Understanding diverse IT roles, required technical stacks, ethical confidentiality, and portfolio building bridges classroom Data Processing smoothly into rewarding digital careers.',
    practiceQuestions: [
      { question: 'Differentiate between a Data Analyst and a Database Administrator (DBA).', answer: 'A DBA manages database uptime, permissions, performance tuning, and backups; a Data Analyst queries and visualizes records to answer business questions.', explanation: 'System custodian vs insight interpreter.' },
      { question: 'State two core responsibilities of a Cybersecurity Analyst in a commercial bank.', answer: 'Monitoring network traffic/logs for suspicious intrusions and auditing systems/staff against phishing or ransomware risks.', explanation: 'Protects CIA Triad and NDPR compliance.' },
      { question: 'Identify the Nigerian statutory regulatory body known by acronym CPN.', answer: 'Computer Professionals (Registration Council of Nigeria).', explanation: 'Regulates computing practice standards nationwide.' },
      { question: 'Which three technical skills should an aspiring Web Developer master first?', answer: 'Semantic HTML5 (structure), CSS3 (styling & responsive layouts), and JavaScript (plus SQL/backend basics).', explanation: 'Core open-web engineering trio.' },
      { question: 'Why should an IT officer guard payroll or medical databases strictly even from curious friends?', answer: 'Professional computer ethics and NDPR privacy law prohibit unauthorized disclosure or snooping of confidential citizen data.', explanation: 'Violation costs jobs and triggers legal liability.' },
      { question: 'Why do modern tech recruiters inspect GitHub or Excel project portfolios alongside exam certificates?', answer: 'Portfolios prove hands-on ability to actually solve real bugs, clean dirty data, and ship finished apps rather than memorizing definitions alone.', explanation: 'Applied demonstration outweighs theory alone.' },
    ],
  },
  {
    id: 'sss-data-proc-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Third Term',
    order: 24,
    title: 'Third Term WAEC Data Proc Practicals',
    summary:
      'Complete WAEC/NECO Data Processing Paper 2 & Paper 3 Practical mastery: MS Word formatting & Mail Merge, Excel formulas ($ lock, IF, COUNT, Charts), MS Access/SQL Tables & Primary/Foreign Keys, CorelDRAW/DTP vector layouts, and Number-Base speed drills.',
    readMinutes: 18,
    notes: [],
    introduction:
      'WAEC and NECO Data Processing Practical (Paper 3) plus Objective/Essay (Papers 1 & 2) reward fast, clean, mistake-free computer execution! Every year candidates lose avoidable marks by typing `=SUM` without parentheses, dropping `$` absolute locks in Excel, picking raw flat tables instead of linked Primary-Key MS Access schemas, or printing CorelDRAW flyers with wrong DPI/crop marks. This final capstone walks through every high-frequency practical task for an A1!',
    definitions: [
      { term: 'WAEC Paper 3 Practical Triad', meaning: 'Timed hands-on exam testing real proficiency across Word Processing (or Mail Merge), Spreadsheets (Excel formulas/charts), Relational Databases (MS Access tables/queries/forms/reports), and Graphics (CorelDRAW/PageMaker).' },
      { term: 'Auto-Increment Primary Key (AutoNumber)', meaning: 'MS Access unique ID field automatically generating 1, 2, 3... for every new record—guaranteed zero duplicate key errors during rapid practical entry!' },
      { term: 'Access Query vs Report', meaning: 'A QUERY extracts and calculates filtered records dynamically (e.g., Balance > 5000); a REPORT formats clean printable summaries with headers, totals, and page numbers.' },
      { term: 'Ctrl+S Printout Safety Rule', meaning: 'Practical Golden Rule: hit Ctrl+S EVERY two minutes AND verify headers/footers show YOUR Examination Number & Name BEFORE clicking Print!' },
      { term: 'Mixed Cell Reference Mastery', meaning: 'Locking row or column cleanly ($B$2, B$2, $B2) so single-formula drag fills entire multiplication or discount grids effortlessly.' },
    ],
    formulas: [
      { label: 'Practical Exam Top-5 Excel Formula Checklist', expression: '=SUM(B2:B12)  │  =AVERAGE(C2:C12)  │  =IF(D2>=50,"PASS","FAIL")  │  =COUNTIF(E2:E20,"PASS")  │  =B2*$F$1', notes: 'Wait: print BOTH normal Formula-Result sheet AND "Show Formulas" (Ctrl + ~) sheet when exam prompts demand formulas shown!' },
      { label: 'Rapid Number Conversion Self-Check', expression: 'Dec -> Bin: Divide by 2 bottom-up  │  Bin -> Hex: Group 4-bit nibbles (8-4-2-1 weights!)', notes: 'Double-check every base conversion in reverse—takes 10 seconds and locks 100% accuracy!' },
    ],
    sections: [
      {
        heading: 'Scoring 100% on Word, Excel & MS Access Practical Tasks',
        paragraphs: [
          'In WAEC Word tasks, read spacing, margins, alignment, drop-caps, multi-column newspaper layouts, and exact header/footer requirements carefully—place YOUR Full Name and Exam Number inside the Header immediately upon opening Word! Use real Heading styles, Insert Table cleanly without trailing extra blank rows, and run Ctrl+Enter before any requested Page 2.',
          'In Excel practicals, ALWAYS build cells dynamically using cell references (=C4*D4) rather than manual calculator answers—inspectors award marks strictly for working formulas! Use absolute `$` references on shared discount/tax/passmark cells, apply crisp Currency/2-decimal formatting, label both X and Y axes + Title clearly on requested Charts, and press `Ctrl + ~` (Show Formulas) if the paper instructs printing the formula view.',
        ],
      },
      {
        heading: 'Acing Access Relational Databases, CorelDRAW & Theory Synthesis',
        paragraphs: [
          'For Database (MS Access) questions, switch immediately to Design View, pick tight appropriate Field Data Types (Short Text for phone numbers keeping leading "0"!, Number/Currency for fees, Date/Time for DOB), assign an unmistakable Primary Key (Key icon!), link parent/child tables neatly inside Relationships with "Enforce Referential Integrity" checked, and generate clean printable Queries and Reports.',
          'In CorelDRAW/DTP tasks, match exact paper size (A4 / Letter / Business Card 3.5×2 inches), use PowerClip cleanly to crop photos inside shapes, convert final text cleanly if requested, group (`Ctrl+G`) balanced elements neatly before printing, and ALWAYS print a final clean test copy early before final rush queues jam the lab printer!',
        ],
      },
    ],
    typesList: [
      { name: 'Exam Hall Ctrl+Save & Name Habit', description: 'Save under exact instructed filename inside designated desktop folder; add Name + Index No. inside Header/Footer.', example: 'Missing Exam Number on printouts can disqualify hard work!' },
      { name: 'MS Access Data Types Trap', description: 'Store Phone Numbers and Matric Codes as SHORT TEXT (never Number, which strips leading "0803..." -> "803"!).', example: 'WAEC checks leading-zero phone text types regularly!' },
      { name: 'CorelDRAW Group & Align Shortcuts', description: 'Select objects -> press C (center horizontal), E (center vertical), P (center on page!), Ctrl+G (Group).', example: 'C, E, P shortcuts snap logos dead-centre in 1 second!' },
    ],
    characteristics: [
      'NEVER type calculated values manually into Excel total columns—use dynamic formulas referencing cells.',
      'Phone numbers, NINs, and IDs with leading zeros MUST be stored as Text strings in Excel/Access.',
      'Every Paper 3 printout MUST visibly carry Candidate Name and Examination Number inside Header/Footer or canvas corner.',
      'Ctrl + ~ (tilde) toggles Show Formulas view in Excel instantly for grading verification.',
    ],
    advantages: [
      'Practising keyboard shortcuts (Ctrl+S, F4 `$`-lock, CorelDRAW `P` center) saves precious exam minutes.',
      'Clean relational Key design earns instant top marks in database practical sections.',
      'Verifying formulas and headers before hitting Print eliminates spoiled wasted paper re-runs.',
    ],
    disadvantages: [
      'Waiting until the final 5 minutes to queue at shared lab printers risks incomplete printouts!',
      'Using numeric types on `0803...` phone columns silently drops the opening zero.',
      'Ignoring exact chart title/axis labels loses quick visualization marks.',
    ],
    table: {
      title: 'WAEC Paper 3 Common Practical Traps & Fixes',
      headers: ['Application', 'Classic Exam Trap', 'Winning Fix'],
      rows: [
        ['MS Word', 'Spaces used to centre headings; missing Exam No.', 'Use Align Center + Header/Footer + Ctrl+Enter page break'],
        ['MS Excel', 'Hardcoded answers; missing `$` lock on shared rate', 'Use =SUM/IF formulas + `$D$1` lock + labelled Chart axes'],
        ['MS Access', 'Choosing Number type for `080...` phone column', 'Set Phone as Short Text; set PK + Enforce Referential Integrity'],
        ['CorelDRAW', 'Eyeballing alignment crookedly; ungrouped shapes', 'Use P/C/E align shortcuts + Ctrl+G group cleanly'],
      ],
    },
    diagram: {
      title: '10-Minute Pre-Print Exam Audit Checklist',
      ascii:
        '[1. Ctrl+S Saved!] ─▶ [2. Name & Exam No. Visible in Header/Canvas?] ─▶ [3. Exact Spelling?]\n' +
        '                                                                                │\n' +
        '[5. Print Clean Copy Early!] ◀── [4. Dynamic Excel Formulas & Clean Charts?] ◀──┘',
      description: 'Running this fast 5-point audit prevents formatting, header, and formula omissions before printing.',
    },
    workedExamples: [
      {
        problem: 'In an Excel payroll practical: B4=₦85,000 (Basic), cell C1 holds 10% Housing Rate (`0.10`), and tax deducts 5% of Gross Pay. Write exact Excel formulas for (a) Housing Allowance in C4, (b) Gross Pay in D4, and (c) Net Pay in E4 assuming Tax rate `0.05` sits in $D$1.',
        steps: [
          '(a) C4 Housing = `=B4*$C$1` (gives ₦8,500; locked $C$1 survives dragging cleanly!).',
          '(b) D4 Gross Pay = `=B4+C4` (gives ₦93,500).',
          '(c) E4 Net Pay = `=D4*(1-$D$1)` or `=D4-(D4*$D$1)` (gives ₦88,825).',
        ],
        answer: 'C4: `=B4*$C$1`, D4: `=B4+C4`, E4: `=D4-(D4*$D$1)`.',
      },
      {
        problem: 'An Access database task asks for fields: Reg_No, Surname, Phone_No, DOB, Term_Fee. Specify exact MS Access Data Types and state which field should be Primary Key.',
        steps: [
          'Reg_No -> Short Text (Primary Key—unique alphanumeric ID like STU-001!).',
          'Surname -> Short Text.',
          'Phone_No -> Short Text (CRITICAL—preserves leading "0" like "0803..." cleanly!).',
          'DOB -> Date/Time.',
          'Term_Fee -> Currency (or Number formatted with ₦).',
        ],
        answer: 'PK: Reg_No (Short Text); Surname/Phone_No: Short Text; DOB: Date/Time; Term_Fee: Currency.',
      },
    ],
    keyPoints: [
      'Place Candidate Name and Exam Number clearly inside every Header, Report, or CorelDRAW printout and save every 2 minutes.',
      'Use dynamic cell references and `$` absolute locks in Excel, checking chart titles and axis labels.',
      'Store leading-zero IDs and phone numbers as Short Text in MS Access and enforce Primary Key + Referential Integrity.',
      'Master keyboard speed helpers: `Ctrl+~` (Excel Show Formulas), `F4` (`$` lock), CorelDRAW `C/E/P` alignment + `Ctrl+G`.',
      'Print early before lab queues bottleneck and verify clean binary, SQL, and CIA/NDPR definitions for Paper 2.',
    ],
    topicSummary:
      'Disciplined command of Word, Excel formulas, Access relational keys, CorelDRAW layout, binary/SQL logic, and exam-hall checks unlocks top WAEC Data Processing grades.',
    practiceQuestions: [
      { question: 'Why must a Phone Number column like "08123456789" be defined as Short Text rather than Number inside MS Access?', answer: 'Numeric fields automatically strip leading zeros (turning 0812... into 812...), whereas Short Text preserves every exact digit.', explanation: 'Also holds formatting dashes if needed.' },
      { question: 'Which Excel keyboard shortcut toggles the sheet to display exact underlying formulas instead of calculated numbers?', answer: 'Ctrl + ` (Ctrl + Tilde ~ key beside 1).', explanation: 'Required whenever exam sheets request a "Formula View" printout.' },
      { question: 'State the three alignment keys in CorelDRAW used to center selected objects horizontally, vertically, and dead-center onto the page.', answer: 'C (Horizontal center), E (Vertical center), and P (Center on page).', explanation: 'Saves manual eyeballing completely.' },
      { question: 'Convert 110110₂ into Decimal and Hexadecimal cleanly.', answer: 'Decimal = 54₁₀; Hexadecimal = 36₁₆.', explanation: '32+16+4+2 = 54; nibbles [0011][0110] = 36₁₆.' },
      { question: 'Write a valid SQL statement returning Student_Name and Balance from FEES where Balance exceeds 10,000, largest debt first.', answer: 'SELECT Student_Name, Balance FROM FEES WHERE Balance > 10000 ORDER BY Balance DESC;', explanation: 'Clean filtering plus descending sort.' },
      { question: 'Mention two essential items every practical file printout MUST contain before submission in WAEC Data Processing Paper 3.', answer: 'The candidate’s Full Name and Examination Number (clearly typed inside Header/Footer or canvas corner).', explanation: 'Protects scripts from getting mixed up on shared lab printers.' },
    ],
  },
];
