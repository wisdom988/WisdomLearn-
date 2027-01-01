import type { ExtraSubjectTopic } from '../../types';

export const LIT_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'lit-2',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 9,
    title: 'Elements of Drama & Prose Appreciation',
    summary:
      'Understanding dramatic structure, dialogue, stagecraft, and narrative prose craft for WAEC and JAMB textual analysis.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Drama and prose fiction represent two major written genres of literature that communicate human conflict, moral choices, and social realities through distinct artistic conventions. While prose fiction tells a story through a narrator across chapters, paragraphs, and descriptive passages meant for private reading, drama presents action directly through dialogue and physical performance on a stage before an audience. Examining how plot, setting, characterization, conflict, and diction operate differently across both genres equips students to answer unseen prose, unseen drama, and set-text essay questions accurately.',
    definitions: [
      {
        term: 'Drama',
        meaning:
          'A literary genre written primarily to be performed by actors on a stage using spoken dialogue, gesture, and movement before a live audience.',
      },
      {
        term: 'Prose Fiction',
        meaning:
          'Imaginative narrative writing composed in ordinary grammatical sentences and paragraphs without formal metrical structure, encompassing novels, novellas, and short stories.',
      },
      {
        term: 'Dialogue',
        meaning:
          'Direct spoken exchange between two or more characters that drives dramatic action, reveals personality, and exposes conflict without authorial narration.',
      },
      {
        term: 'Stage Directions',
        meaning:
          'Italicized or bracketed notes inserted by a playwright indicating entrances, exits, facial expressions, lighting, props, and spatial movement on stage.',
      },
      {
        term: 'Denouement',
        meaning:
          'The final unravelling or resolution phase after the climax in a play or novel where conflicts settle and loose plot threads are explained.',
      },
    ],
    formulas: [
      {
        label: 'Freytag’s Dramatic Pyramid',
        expression: 'Exposition → Inciting Incident → Rising Action → Climax → Falling Action → Denouement',
        notes: 'Maps plot progression in classical five-act plays and structured prose narratives.',
      },
      {
        label: 'Three Classical Unities',
        expression: 'Unity of Action + Unity of Time (≤ 24 hrs) + Unity of Place (Single Setting)',
        notes: 'Evaluates tight structural concentration in neoclassical and Greek tragic drama.',
      },
    ],
    sections: [
      {
        heading: 'Structural Architecture of Dramatic Works',
        paragraphs: [
          'Unlike novels that can pause indefinitely for interior reflection, a play relies on immediate visible and audible tension organized into acts and scenes. The opening act establishes the status quo and introduces the inciting incident that disrupts harmony.',
          'Subsequent scenes escalate stakes through reversals (peripeteia) and discoveries (anagnorisis) until reaching the irreversible climax. Playwrights deploy props, lighting shifts, sound cues, and exits within stage directions to encode symbolism beyond spoken words.',
        ],
      },
      {
        heading: 'Narrative Craft and Appreciation in Prose Fiction',
        paragraphs: [
          'Prose appreciation demands systematic attention to narrative voice, pacing, diction, and structural patterning across an excerpt. A writer chooses either chronological narration or fractured time shifts, balancing showing (dramatized scenes with speech) against telling (authorial summary).',
          'Examiners expect close reading of sentence rhythm, figurative language, narrative distance, and thematic motifs to explain how an author shapes reader sympathy or moral judgment.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Closet Drama',
        description:
          'A play written primarily to be read aloud or silently for poetic beauty rather than staged publicly.',
        example: 'John Milton’s Samson Agonistes.',
      },
      {
        name: 'Epistolary Novel',
        description:
          'Prose fiction constructed entirely through exchanged letters, diary entries, or personal documents, creating intimate psychological immediacy.',
        example: 'Mariama Bâ’s So Long a Letter.',
      },
      {
        name: 'Picaresque Prose',
        description:
          'Episodic prose fiction following a witty, low-born rogue navigating corrupt social institutions through cleverness and survival instinct.',
        example: 'Daniel Defoe’s Moll Flanders.',
      },
    ],
    characteristics: [
      'Drama relies overwhelmingly on dialogue, conflict, and visual impersonation rather than direct authorial commentary.',
      'Prose provides flexible access to characters’ unspoken thoughts, past histories, and expansive physical environments.',
      'Effective prose appreciation connects linguistic choices—syntax, tone, and imagery—directly to thematic purpose.',
      'Both genres require credible motivation so character decisions grow believably out of established temperament and pressure.',
    ],
    advantages: [
      'Comparative study sharpens recognition of how medium shapes storytelling possibilities.',
      'Analysing stage directions prevents overlooking non-verbal irony and dramatic contrast.',
      'Systematic prose appreciation checklist eliminates vague plot retelling during exams.',
    ],
    disadvantages: [
      'Reading plays strictly as silent text without visualizing stage blocking weakens understanding of dramatic tension.',
      'Summarizing plot events instead of analysing language and technique loses marks in WAEC Paper 3 essays.',
      'Confusing the narrator’s biases with the author’s personal convictions distorts textual interpretation.',
    ],
    table: {
      title: 'Structural Comparison: Drama vs. Prose Fiction',
      headers: ['Feature', 'Drama', 'Prose Fiction'],
      rows: [
        ['Primary Medium', 'Stage performance via actors', 'Written narrative for reading'],
        ['Structural Unit', 'Acts and scenes', 'Chapters and paragraphs'],
        ['Thought Access', 'Soliloquy, aside, speech', 'Interior monologue, narrator'],
        ['Author Guidance', 'Stage directions (italicized)', 'Descriptive narrative commentary'],
        ['Time Scope', 'Usually compressed', 'Often spans years or generations'],
      ],
    },
    diagram: {
      title: 'Dramatic Tension Arc vs. Narrative Storytelling Flow',
      ascii: `Tension ^         [CLIMAX]
        |        /        \\
        |   Rising Action  Falling Action
        |    /                \\
        | [Inciting]       [Denouement]
        +---------------------------------> Time
          Exposition / Act I     Final Act`,
      description:
        'Diagram illustrating how dramatic and narrative tension builds from exposition and the inciting incident to a peak climax before resolving into the denouement.',
    },
    workedExamples: [
      {
        problem:
          'Distinguishing Showing from Telling in an Unseen Prose Excerpt: "Tunde gripped the rusted iron gate until his knuckles whitened, refusing to glance back at the crumbling bungalow." Explain what technique the writer uses and what it reveals.',
        steps: [
          'Identify whether the sentence states an emotion directly ("Tunde felt angry") or depicts physical action.',
          'Observe concrete physical details: "gripped the rusted iron gate", "knuckles whitened", "refusing to glance back".',
          'Link action to psychology: intense physical tension implies suppressed grief, stubborn resolve, or bitterness toward leaving home.',
        ],
        answer: 'Indirect characterization ("showing") through concrete physical imagery revealing suppressed inner turmoil.',
      },
      {
        problem:
          'Interpreting Stage Directions: "[CHIEF ADE enters in flowing agbada; the clerks freeze mid-whisper and bow low.]" Identify two dramatic functions of this cue.',
        steps: [
          'Examine costume cue ("flowing agbada") -> visually establishes Chief Ade’s high social status and authority immediately upon entrance.',
          'Examine collective physical reaction ("freeze mid-whisper and bow low") -> demonstrates fear, deference, and guarded atmosphere among subordinates.',
        ],
        answer: 'Establishes visual hierarchy via costume and creates immediate tension revealing subordinates’ fear.',
      },
    ],
    keyPoints: [
      'Drama communicates chiefly through performed dialogue and stage action; prose communicates via narrated paragraphs and chapters.',
      'Stage directions are integral dramatic text supplying visual, auditory, and symbolic clues.',
      'Plot appreciation tracks cause-and-effect turning points rather than mere chronological events.',
      'Analytical essays require PEEL paragraphs: Point, Evidence (quotation), Explanation of technique, Link to theme.',
      'Never equate a fictional narrator automatically with the historical author.',
    ],
    topicSummary:
      'Drama and prose share core narrative building blocks of plot, conflict, and character while differing sharply in performance medium, structural divisions, and point-of-view delivery.',
    practiceQuestions: [
      {
        question: 'Which section of a plot introduces the background setting, characters, and initial equilibrium?',
        answer: 'Exposition',
        explanation: 'Exposition opens the play or story by establishing context, relationships, and initial tension.',
      },
      {
        question: 'What term describes bracketed italicized instructions guiding actors’ movement and lighting?',
        answer: 'Stage directions',
        explanation: 'Stage directions instruct directors and actors on non-verbal performance elements.',
      },
      {
        question: 'What is a novel composed wholly of exchanged letters between correspondents called?',
        answer: 'Epistolary novel',
        explanation: 'Epistolary fiction advances plot and psychology strictly through letters or diary documents.',
      },
      {
        question: 'In Freytag’s Pyramid, what is the irreversible turning point of highest conflict?',
        answer: 'Climax',
        explanation: 'The climax marks the peak emotional and structural turning point determining the ending.',
      },
      {
        question: 'List Aristotle’s three classical unities of drama.',
        answer: 'Unity of Action, Unity of Time, and Unity of Place',
        explanation: 'Classical drama unifies a single plot within one day and one primary location.',
      },
      {
        question: 'What is the unravelling of final mysteries after the climax in Act V termed?',
        answer: 'Denouement',
        explanation: 'Denouement resolves remaining tensions and clarifies consequences after the climax.',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 10,
    title: 'Elements of Drama & Tragedy',
    summary:
      'Aristotelian tragic theory, tragic flaw (hamartia), hubris, reversal, recognition, and catharsis in classical and African drama.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Tragedy is one of the oldest and most philosophically demanding dramatic traditions, exploring how noble, complex, or ambitious individuals confront forces larger than themselves—whether fate, political tyranny, social convention, or inner moral weakness. First theorized systematically by Aristotle in his Poetics and later adapted by Renaissance playwrights like Shakespeare and modern African dramatists like Wole Soyinka and Ola Rotimi, tragedy confronts audiences with suffering that evokes deep moral reflection rather than idle spectacle.',
    definitions: [
      {
        term: 'Tragedy',
        meaning:
          'A serious dramatic form depicting the downfall or catastrophic suffering of a protagonist due to moral error, fatal flaw, or cosmic conflict.',
      },
      {
        term: 'Hamartia',
        meaning:
          'The tragic flaw or error in judgment committed by the protagonist that triggers his or her irreversible downfall.',
      },
      {
        term: 'Hubris',
        meaning:
          'Overweening pride, arrogance, or defiance of divine and moral limits that blinds a tragic hero to warning signs.',
      },
      {
        term: 'Anagnorisis',
        meaning:
          'The sudden moment of devastating self-discovery or recognition when the tragic hero perceives the truth too late to avert disaster.',
      },
      {
        term: 'Catharsis',
        meaning:
          'The emotional purification or release of pity and fear experienced by the audience at the conclusion of a tragedy.',
      },
    ],
    formulas: [
      {
        label: 'Classical Tragic Chain',
        expression: 'High Stature + Hamartia / Hubris → Peripeteia → Anagnorisis → Catastrophe → Catharsis',
        notes: 'Traces the causal progression of tragic downfall in classical and Shakespearean plays.',
      },
      {
        label: 'Aristotle’s Six Elements of Tragedy',
        expression: 'Plot (Mythos) > Character (Ethos) > Thought > Diction > Melody > Spectacle',
        notes: 'Ranks dramatic components in Aristotle’s Poetics, placing Plot first as the "soul of tragedy".',
      },
    ],
    sections: [
      {
        heading: 'Classical vs. Shakespearean Tragic Heroes',
        paragraphs: [
          'In Greek tragedy such as Sophocles’ Oedipus Rex, fate and divine prophecy press heavily on the hero, whose well-intentioned determination to uncover truth accelerates catastrophe.',
          'Shakespearean tragedy shifts greater weight onto internal psychological conflict—Macbeth’s vaulting ambition, Othello’s corrosive jealousy, or Lear’s wounded pride—alongside external manipulation by antagonists like Iago. In both traditions, the protagonist possesses stature and admirable virtues that make the final collapse heartbreaking rather than deserved punishment.',
        ],
      },
      {
        heading: 'Modern and African Tragedy',
        paragraphs: [
          'Twentieth-century drama challenged the rule that only kings or nobles qualify as tragic heroes. Arthur Miller argued that common citizens defending personal dignity—such as Willy Loman—carry authentic tragic weight.',
          'African dramatists such as Ola Rotimi (The Gods Are Not to Blame) and Wole Soyinka (Death and the King’s Horseman) fuse communal ritual, ancestral obligation, colonial collision, and individual temperamental pride into distinctly African tragic idioms.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Classical / Greek Tragedy',
        description:
          'Features a high-born hero, a formal Chorus commenting on moral law, strict unities, and off-stage violence reported by messengers.',
        example: 'Sophocles’ Oedipus Rex.',
      },
      {
        name: 'Shakespearean / Elizabethan Tragedy',
        description:
          'Breaks the three unities, spans broad geography, mixes comic relief scenes, and stages violent catastrophes visibly before the audience.',
        example: 'Macbeth, Othello.',
      },
      {
        name: 'Domestic / Modern Tragedy',
        description:
          'Focuses on ordinary middle- or working-class protagonists crushed by economic pressure, family disillusionment, or systemic injustice.',
        example: 'Arthur Miller’s Death of a Salesman.',
      },
    ],
    characteristics: [
      'A tragic hero is neither an unblemished saint nor an irredeemable villain, ensuring audience sympathy alongside moral judgment.',
      'Reversal of fortune (peripeteia) occurs ironically from actions intended to secure safety or triumph.',
      'Tragic waste emphasizes the loss of noble potential, brilliant intellect, or societal stability.',
      'Chorus or confidant characters articulate communal wisdom ignored by the prideful protagonist.',
    ],
    advantages: [
      'Encourages deep empathy by revealing how small errors compound into monumental suffering.',
      'Exposes ethical dangers of unchecked political power, vengeance, and stubborn pride.',
      'Mastery of Greek critical vocabulary boosts precision in literature examination essays.',
    ],
    disadvantages: [
      'Reducing hamartia solely to "a wicked sin" misrepresents its frequent meaning as a mistake of ignorance or judgment.',
      'Overlooking comic relief scenes (like the Porter in Macbeth) misses deliberate contrast heightening horror.',
      'Assuming tragic endings mean mere pessimism ignores the moral clarity left by catharsis.',
    ],
    table: {
      title: 'Greek Classical Tragedy vs. Shakespearean Tragedy',
      headers: ['Dimension', 'Greek Classical Tragedy', 'Shakespearean Tragedy'],
      rows: [
        ['Chorus Presence', 'Central singing/commenting Chorus', 'No formal Chorus (uses minor commentators)'],
        ['Comic Relief', 'Strictly excluded from tragedies', 'Included deliberately (e.g., gravediggers)'],
        ['Stage Violence', 'Narrated off-stage by messengers', 'Acted visibly on stage'],
        ['Driving Force', 'Fate, oracle, and hubris', 'Character psychology + external intrigue'],
        ['Plot Structure', 'Single tightly unified plotline', 'Main plot often mirrored by subplot'],
      ],
    },
    diagram: {
      title: 'Causal Cycle of the Tragic Fall',
      ascii: `  [Noble Stature & Virtue]
             |
             v
  [Hamartia / Hubris] ---> [Fateful Choice]
                                 |
                                 v
  [Catharsis (Audience)] <--- [Catastrophe] <--- [Anagnorisis + Peripeteia]`,
      description:
        'Flowchart linking the hero’s elevated standing and fatal flaw to reversal of fortune, tragic recognition, catastrophe, and audience catharsis.',
    },
    workedExamples: [
      {
        problem:
          'In Ola Rotimi’s The Gods Are Not to Blame, King Odewale vows passionately to curse whoever killed King Adetusa, unaware that he himself committed the deed years earlier. Name the two tragic devices operating here.',
        steps: [
          'Examine Odewale’s hot temper and hasty oath-making -> illustrates his hamartia (impulsive anger/pride).',
          'Notice how his earnest hunt to save Kutuje accidentally exposes his own guilt and destroys his throne -> this ironic turn is peripeteia (reversal of intention).',
          'Recognize dramatic irony since the oracle and informed audience know the truth before Odewale.',
        ],
        answer: 'Hamartia (impulsive temper) and Peripeteia (self-destructive reversal of intention), reinforced by dramatic irony.',
      },
      {
        problem: 'Distinguish ordinary sadness from Aristotelian catharsis at the end of a tragedy.',
        steps: [
          'Ordinary sadness feels depressing, chaotic, or meaningless when disaster strikes randomly.',
          'Catharsis combines pity (for the hero’s scale of suffering) and fear (recognizing human vulnerability).',
          'Because catastrophe resolves moral disorder and reveals truth, spectators experience solemn uplift and clarity rather than senseless despair.',
        ],
        answer: 'Catharsis purges pity and fear into moral clarity and emotional equilibrium rather than bleak despair.',
      },
    ],
    keyPoints: [
      'Aristotle ranked Plot ahead of Character, Thought, Diction, Melody, and Spectacle.',
      'Hamartia covers both moral flaws (like ambition) and fatal miscalculations made in ignorance.',
      'Hubris is excessive pride inviting downfall when humans act as though exempt from moral or cosmic laws.',
      'Peripeteia (reversal) and anagnorisis (recognition) operate most powerfully when occurring simultaneously.',
      'Modern tragedies elevate everyday characters facing destructive social and economic pressures.',
    ],
    topicSummary:
      'Tragedy examines the catastrophic collapse of flawed yet relatable protagonists through hamartia, reversal, and recognition, purifying audience pity and fear into catharsis.',
    practiceQuestions: [
      {
        question: 'Which Aristotelian term refers directly to the audience’s emotional purging of pity and fear?',
        answer: 'Catharsis',
        explanation: 'Catharsis denotes emotional purification experienced at the resolution of a tragic drama.',
      },
      {
        question: 'What term describes excessive, blinding pride that prompts a hero to ignore prophetic warnings?',
        answer: 'Hubris',
        explanation: 'Hubris signifies arrogant overconfidence challenging gods, fate, or moral wisdom.',
      },
      {
        question: 'What did Aristotle describe as "the soul of tragedy"?',
        answer: 'Plot (Mythos)',
        explanation: 'In the Poetics, Aristotle ranks structured Plot as the supreme element of tragedy.',
      },
      {
        question: 'The moment Macbeth realizes Macduff was "from his mother’s womb untimely ripped" illustrates which concept?',
        answer: 'Anagnorisis',
        explanation: 'Anagnorisis is the devastating realization of hidden truth just before catastrophe.',
      },
      {
        question: 'Which feature differentiates Shakespearean tragedy sharply from strict Greek classical tragedy?',
        answer: 'Inclusion of comic relief scenes and on-stage violence',
        explanation: 'Shakespeare blends comic scenes (e.g., Porter, Gravediggers) into tragedies unlike Greek practice.',
      },
      {
        question: 'When a character’s plan to protect himself directly causes his own ruin, what is the reversal termed?',
        answer: 'Peripeteia',
        explanation: 'Peripeteia marks a sudden, ironic reversal of fortune from anticipated success to ruin.',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 11,
    title: 'Stage Terms: Soliloquy, Aside, Monologue',
    summary:
      'Dramatic speech conventions and stagecraft terminology including soliloquy, dramatic monologue, aside, prologue, epilogue, and chorus.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Because plays lack an omniscient prose narrator hovering over the action to announce secret motives, dramatists invented specialized speech conventions to reveal inner thoughts directly to spectators. Mastering the differences among soliloquy, aside, and monologue—alongside framing devices such as prologue, epilogue, and chorus—is one of the most frequently tested skills in JAMB Literature and WAEC Objective papers.',
    definitions: [
      {
        term: 'Soliloquy',
        meaning:
          'A long speech delivered by a character alone on stage (or believing themselves alone) voicing private thoughts aloud to the audience.',
      },
      {
        term: 'Aside',
        meaning:
          'A brief remark spoken by a character on stage amidst other characters, heard exclusively by the audience and unheard by companions nearby.',
      },
      {
        term: 'Dramatic Monologue',
        meaning:
          'An extended uninterrupted speech addressed by one character to other listening characters on stage (or a silent listener in poetry).',
      },
      {
        term: 'Prologue',
        meaning:
          'An introductory speech or opening scene preceding Act I that summarizes background context or announces thematic conflict.',
      },
      {
        term: 'Epilogue',
        meaning:
          'A concluding address delivered after the final scene, summarizing the aftermath or inviting audience applause and moral judgment.',
      },
    ],
    formulas: [
      {
        label: 'Speech Listener Distinction Key',
        expression: 'Alone → Soliloquy | Others present, unheard → Aside | Others present, listening → Monologue',
        notes: 'Instant decision rule for objective questions differentiating the three dramatic speech types.',
      },
      {
        label: 'Dramatic Irony Trigger',
        expression: 'Secret Revealed via Aside/Soliloquy + Unaware Victim = Dramatic Irony',
        notes: 'Explains how private disclosures generate suspense during subsequent public dialogue.',
      },
    ],
    sections: [
      {
        heading: 'How Playwrights Expose Duplicity Through Soliloquy and Aside',
        paragraphs: [
          'When a villain like Iago or Claudius addresses the audience alone in a soliloquy, spectators witness unguarded truth stripped of social politeness.',
          'In contrast, an aside flashes instantaneously during group conversation—for example, a schemer nodding politely to a victim before muttering "Your smile will fade by midnight" toward the audience. This split between public flattery and private malice keeps spectators acutely alert to impending betrayal.',
        ],
      },
      {
        heading: 'Framing Devices: Chorus, Prologue, Epilogue, and Stage Blocking',
        paragraphs: [
          'Beyond single-character speeches, playwrights structure audience perspective through framing speeches. A Chorus (group or single narrator like the Praise-Singer in Death and the King’s Horseman) represents collective memory and ethical warning.',
          'A prologue sets expectations before action begins, while an epilogue steps outside illusion to appeal to spectators’ reflection—famously seen when Puck asks forgiveness at the end of A Midsummer Night’s Dream.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Reflective Soliloquy',
        description:
          'Philosophical inward debate where a character weighs morality, mortality, or hesitation.',
        example: 'Hamlet’s "To be, or not to be".',
      },
      {
        name: 'Conspiratorial Aside',
        description:
          'Brief sarcastic or deceptive comment letting the audience in on a hidden scheme while bystanders remain clueless.',
        example: 'Iago’s whispered remarks watching Cassio.',
      },
      {
        name: 'Persuasive Stage Monologue',
        description:
          'Extended rhetorical address directed at on-stage listeners to sway public sentiment.',
        example: 'Mark Antony’s funeral speech over Caesar’s body.',
      },
    ],
    characteristics: [
      'Soliloquies traditionally guarantee psychological honesty because the speaker has no reason to deceive themselves.',
      'Asides momentarily suspend dialogue realism to establish confidential complicity with the audience.',
      'Monologues occur inside social interaction and reveal rhetorical skill, persuasion, or obsession.',
      'Stage lighting (e.g., tightening a spotlight while surrounding actors freeze) visually signals an aside or interior speech in modern staging.',
    ],
    advantages: [
      'Provides direct access to hidden motives without needing a third-person prose narrator.',
      'Generates powerful dramatic irony as viewers anticipate traps set against unsuspecting characters.',
      'Clear distinctions between speech types safeguard easy objective marks in external exams.',
    ],
    disadvantages: [
      'Overuse of stiff, unnatural soliloquies slows modern realistic plays where subtext is preferred.',
      'Students often confuse dramatic monologue with soliloquy by ignoring whether other actors are listening.',
      'Misreading an aside as spoken aloud to everyone on stage reverses the scene’s plot logic.',
    ],
    table: {
      title: 'Comparison of Dramatic Speech Conventions',
      headers: ['Convention', 'Other Actors Present?', 'Heard by Others on Stage?', 'Typical Length'],
      rows: [
        ['Soliloquy', 'No (speaker alone)', 'No', 'Long / sustained'],
        ['Aside', 'Yes', 'No (conventionally unheard)', 'Very brief (1–3 lines)'],
        ['Monologue', 'Yes (silent or reactive)', 'Yes (explicitly addressed)', 'Medium to long'],
        ['Dialogue', 'Yes', 'Yes (two-way exchange)', 'Continuous turns'],
      ],
    },
    diagram: {
      title: 'Audience Information Flow Across Stage Speech Types',
      ascii: `[Soliloquy]  Actor (Alone)  =================>  Audience
[Aside]      Actor (Amidst Others) ---------->  Audience  (Others: deaf)
[Monologue]  Actor  =======>  Other Actors  ==>  Audience`,
      description:
        'Visual contrast showing whether other on-stage characters perceive the spoken lines in soliloquy, aside, and monologue.',
    },
    workedExamples: [
      {
        problem:
          'Classify each line: (a) KUNLE (alone in office): "I cannot sign these forged vouchers even if I starve." (b) BOSS enters smiling: "Welcome, Kunle!" KUNLE (to audience while Boss turns): "Little does he know I alerted the auditors."',
        steps: [
          'Examine (a): Stage direction specifies "(alone in office)" -> extended private thought spoken aloud -> Soliloquy.',
          'Examine (b): Both Kunle and Boss stand on stage, yet Kunle directs words strictly "(to audience while Boss turns)" -> Aside.',
          'Notice how Boss’s ignorance creates dramatic irony.',
        ],
        answer: '(a) is a soliloquy; (b) is an aside.',
      },
      {
        problem:
          'In Julius Caesar, Mark Antony speaks uninterrupted for over thirty lines ("Friends, Romans, countrymen..."). Why is this a dramatic monologue rather than a soliloquy?',
        steps: [
          'Check stage presence: A large crowd of Roman citizens stands listening directly to Antony.',
          'Check intention: Antony speaks to manipulate public opinion and incite mutiny, not to debate privately.',
          'Apply definition rule: Long speech heard by on-stage listeners = Dramatic Monologue.',
        ],
        answer: 'Because Antony addresses an attentive crowd on stage for public persuasion rather than speaking alone.',
      },
    ],
    keyPoints: [
      'Soliloquy = character alone speaking private thoughts aloud.',
      'Aside = short comment amidst other characters, heard solely by the audience.',
      'Monologue = extended speech heard by listening characters on stage.',
      'Prologue opens the play before Act I; Epilogue closes it after the final act.',
      'Both soliloquy and aside are primary engines for creating dramatic irony.',
    ],
    topicSummary:
      'Soliloquy, aside, monologue, prologue, and epilogue are essential dramatic conventions controlling who hears a character’s words and shaping audience suspense.',
    practiceQuestions: [
      {
        question: 'What is a short remark made on stage to the audience while nearby characters remain unaware?',
        answer: 'Aside',
        explanation: 'An aside briefly breaks dialogue so the speaker shares a private comment solely with spectators.',
      },
      {
        question: 'When Lady Macbeth walks on stage alone reading Macbeth’s letter aloud, what speech device does she deliver?',
        answer: 'Soliloquy',
        explanation: 'She is alone on stage vocalizing unguarded personal reflections.',
      },
      {
        question: 'How does a dramatic monologue differ from a soliloquy?',
        answer: 'A monologue is addressed to other listening characters on stage, whereas a soliloquy is spoken alone.',
        explanation: 'Unlike a soliloquy, a monologue assumes active listeners within the dramatic scene.',
      },
      {
        question: 'What is the introductory address spoken before Act I of Romeo and Juliet summarizing the lovers’ fate?',
        answer: 'Prologue',
        explanation: 'A prologue precedes the main dramatic action to introduce theme and context.',
      },
      {
        question: 'What is a concluding speech delivered after the play’s action ends to ask audience blessing or reflection?',
        answer: 'Epilogue',
        explanation: 'An epilogue wraps up the theatrical experience after the final scene concludes.',
      },
      {
        question: 'Which dramatic effect is strengthened by villains’ repeated asides?',
        answer: 'Dramatic irony',
        explanation: 'Spectators gain hidden knowledge that unsuspecting on-stage victims lack.',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 12,
    title: 'Types of Plays (Comedy, Satire, Farce)',
    summary:
      'Distinguishing comedic subgenres, tragicomedy, melodrama, satire, and farce through plot conventions, tone, and social critique.',
    readMinutes: 16,
    notes: [],
    introduction:
      'While tragedy explores irreversible human catastrophe, comic and hybrid dramatic forms use laughter, exaggeration, disguise, and social exposure to correct foolishness or affirm communal renewal. However, not all plays that provoke laughter share the same goal: high comedy mocks aristocratic pretension politely, satire aims sharp moral barbs at political hypocrisy, and farce relies on physical chaos and absurd coincidences. Understanding these subgenres prevents misinterpreting dark satirical humour as harmless fun.',
    definitions: [
      {
        term: 'Comedy',
        meaning:
          'A dramatic genre characterized by humorous conflict, misunderstandings, social reconciliation, and a restorative ending typically marked by marriage or harmony.',
      },
      {
        term: 'Satire',
        meaning:
          'Literature that uses wit, irony, exaggeration, and ridicule to expose and reform human folly, corruption, or institutional hypocrisy.',
      },
      {
        term: 'Farce',
        meaning:
          'A broad, fast-paced comedic form relying on exaggerated physical slapstick, improbable coincidences, mistaken identities, and absurd situations.',
      },
      {
        term: 'Tragicomedy',
        meaning:
          'A hybrid play blending serious, potentially tragic stakes and darker themes with ironic humour and a final evasion of catastrophe.',
      },
      {
        term: 'Melodrama',
        meaning:
          'Sensational drama featuring sharply polarized saintly heroes and pure villains, exaggerated emotional appeals, and clear poetic justice.',
      },
    ],
    formulas: [
      {
        label: 'Satirical Dual Intention',
        expression: 'Humour / Ridicule (Surface Vehicle) + Moral / Political Critique (Underlying Target) = Satire',
        notes: 'Tests whether a work merely entertains (pure comedy) or actively attacks societal abuse (satire).',
      },
      {
        label: 'Comedy of Manners Focus',
        expression: 'Witty Dialogue + Social Affectation + Status Hypocrisy → Comedic Exposure',
        notes: 'Identifies intellectual, urban comedies satirizing upper-class etiquette.',
      },
    ],
    sections: [
      {
        heading: 'From Romantic Comedy to Cutting Satire',
        paragraphs: [
          'Romantic comedies (like Twelfth Night) guide young lovers past misunderstandings, disguises, and grumpy elders toward joyful marriage and renewed order. Comedy of manners turns sharper, holding wealthy elites up to ridicule through sparkling verbal duels—exemplified by Oscar Wilde’s The Importance of Being Earnest.',
          'Satire goes further by making corruption unmistakable: Wole Soyinka’s The Lion and the Jewel and Ola Rotimi’s Our Husband Has Gone Mad Again deploy laughter to critique empty Westernized pretension and opportunistic Nigerian politics.',
        ],
      },
      {
        heading: 'Farce, Melodrama, and Tragicomedy on Stage',
        paragraphs: [
          'Farce prizes kinetic speed over psychological depth: doors slam, characters dive under beds, twins swap coats, and timing drives uproarious laughter. Melodrama replaces subtle ambiguity with heightened music, dastardly plots, helpless victims, and last-minute rescue.',
          'Tragicomedy—dominant in modern theatre such as Samuel Beckett’s Waiting for Godot—forces spectators to laugh and ache simultaneously at existential absurdity where neither full tragedy nor cheerful restoration satisfies.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Horatian Satire',
        description:
          'Gentle, tolerant, witty mockery of everyday human vanity aimed at smiling self-correction rather than bitter condemnation.',
        example: 'Addison & Steele’s essays; light social comedies.',
      },
      {
        name: 'Juvenalian Satire',
        description:
          'Biting, indignant, fierce mockery attacking systemic injustice, tyranny, and moral depravity with dark irony.',
        example: 'Swift’s A Modest Proposal.',
      },
      {
        name: 'Slapstick Comedy / Farce',
        description:
          'Visual comedy driven by clumsy falls, mistaken identity, chased exits, and broad physical exaggeration.',
        example: 'The Comedy of Errors.',
      },
    ],
    characteristics: [
      'Traditional comedy reverses tragedy’s arc: moving from confusion or tyranny toward community feast and marriage.',
      'Satire depends heavily on verbal irony, caricature, parody, and juxtaposition between professed ideals and corrupt conduct.',
      'Farce prioritizes absurd plot speed and improbable coincidence over deep moral character development.',
      'Tragicomedy denies tidy emotional comfort, holding laughter and sorrow in tense balance.',
    ],
    advantages: [
      'Satire allows playwrights to criticize oppressive rulers creatively through humour and metaphor.',
      'Distinguishing farce from satire stops examiners from crediting slapstick with deep moral critique.',
      'Tragicomedy mirrors real modern experience where pain and absurdity coexist daily.',
    ],
    disadvantages: [
      'Audiences missing ironic tone may take a satirist’s exaggerated persona literally.',
      'Heavy-handed didactic lecturing destroys comedy’s delight and persuasive subtlety.',
      'Melodrama’s cartoonish black-and-white morality limits psychological realism.',
    ],
    table: {
      title: 'Subgenres of Comic and Hybrid Drama',
      headers: ['Genre', 'Primary Engine of Conflict', 'Depth of Character', 'Typical Ending'],
      rows: [
        ['Romantic Comedy', 'Misunderstanding & love obstacles', 'Moderate', 'Marriage & reconciliation'],
        ['Satire', 'Corruption, vanity & hypocrisy', 'Caricatured types', 'Exposure (with or without reform)'],
        ['Farce', 'Mistaken identity & physical chaos', 'Flat / exaggerated', 'Comic relief after frenzy'],
        ['Melodrama', 'Virtue persecuted by pure evil', 'Polarized stereotypes', 'Poetic justice / rescue'],
        ['Tragicomedy', 'Serious crisis + comic absurdity', 'Complex / ambivalent', 'Ambiguous survival'],
      ],
    },
    diagram: {
      title: 'Spectrum of Comic Drama from Physical to Intellectual',
      ascii: `[Farce] ------------> [Romantic Comedy] ---------> [Comedy of Manners] ---------> [Juvenalian Satire]
Physical chaos        Love & harmony               Witty elite ridicule         Fierce moral indictment`,
      description:
        'Horizontal continuum arranging dramatic comedy from physical slapstick farce to sharp moral and political satire.',
    },
    workedExamples: [
      {
        problem:
          'In a play, Major Lejoka-Brown campaigns for public office solely to enrich himself while praising military discipline before reporters, yet his household descends into chaos among his neglected wives. Identify the genre and two satirical techniques.',
        steps: [
          'Observe political hypocrisy (greed masked as public service) + domestic vanity -> clear satirical target.',
          'Identify techniques: juxtaposition (pompous campaign speeches vs. chaotic home) and caricature (exaggerating patriarchal bluster).',
          'Classify as Political Domestic Satire (modeled on Our Husband Has Gone Mad Again).',
        ],
        answer: 'Political and domestic satire utilizing ironic juxtaposition and caricature.',
      },
      {
        problem:
          'Explain why a play featuring three look-alike suitcases swapped at an airport hotel is farce rather than melodrama.',
        steps: [
          'Check conflict nature: accidental confusion over identical props creating frantic comic chases -> Farce.',
          'Melodrama requires life-or-death villainous plots, moral polarity, and tearful suspense rather than absurd coincidence.',
        ],
        answer: 'Because absurd coincidences, mistaken props, and frantic comic energy define farce, whereas melodrama centres on sensational moral peril.',
      },
    ],
    keyPoints: [
      'Comedy moves toward social restoration, forgiveness, or marriage.',
      'Satire weaponizes wit and exaggeration to expose vice and folly; Horatian is gentle, Juvenalian is fierce.',
      'Farce creates broad laughter via physical comedy, rapid pacing, and improbable mistaken identities.',
      'Melodrama relies on exaggerated sentiment, stark good-vs-evil binaries, and villain defeat.',
      'Tragicomedy merges dark existential tension with comedic irony.',
    ],
    topicSummary:
      'Comic and hybrid dramatic forms span from physical farce and restorative comedy to incisive social satire and unsettling tragicomedy.',
    practiceQuestions: [
      {
        question: 'Which dramatic subgenre relies heavily on slapstick, frantic timing, and improbable mistaken identities?',
        answer: 'Farce',
        explanation: 'Farce is defined by broad physical humour, absurdity, and fast-paced improbable errors.',
      },
      {
        question: 'What literary form mocks and exposes bribery among election officials using sharp wit?',
        answer: 'Satire',
        explanation: 'Satire ridicules social corruption and hypocrisy with corrective moral intent.',
      },
      {
        question: 'What genre displays sharp polarization between an angelic heroine and a pure villain defeated at the last second?',
        answer: 'Melodrama',
        explanation: 'Melodrama features exaggerated moral binaries and sensational rescue plots.',
      },
      {
        question: 'What is bitter, indignant mockery attacking entrenched tyranny known as?',
        answer: 'Juvenalian satire',
        explanation: 'Juvenalian satire is harsh, moralistic, and scathing compared to gentler Horatian wit.',
      },
      {
        question: 'Which hybrid genre blends life-threatening seriousness with comic absurdity and ambiguous survival?',
        answer: 'Tragicomedy',
        explanation: 'Tragicomedy deliberately fuses tragic seriousness with comedic relief or averted doom.',
      },
      {
        question: 'How do traditional romantic comedies most commonly conclude?',
        answer: 'With marriage, reconciliation, and restored communal harmony',
        explanation: 'Restorative union is a classical hallmark of romantic comedy.',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 13,
    title: 'Characterization & Foil Characters',
    summary:
      'Protagonist, antagonist, flat vs. round characters, static vs. dynamic arcs, foil contrast, and direct/indirect characterization methods.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Characters are the living moral and emotional engines of drama and prose. Even the cleverest plot feels hollow unless readers recognize credible human desires, fears, flaws, and contradictions inside the figures driving events forward. Literary criticism provides exact analytical binaries—round versus flat, dynamic versus static, protagonist versus antagonist, and foil pairs—to evaluate both how authors construct character complexity and what thematic purpose each character serves.',
    definitions: [
      {
        term: 'Protagonist',
        meaning:
          'The central character whose goals, struggles, and decisions form the primary axis of the plot.',
      },
      {
        term: 'Antagonist',
        meaning:
          'The rival person, social institution, or opposing force that obstructs the protagonist and creates central conflict.',
      },
      {
        term: 'Foil Character',
        meaning:
          'A character whose traits, values, or behaviour contrast sharply with another major character, highlighting key qualities of the latter.',
      },
      {
        term: 'Round Character',
        meaning:
          'A complex, multi-dimensional character possessing conflicting motives, psychological depth, and the capacity to surprise convincingly.',
      },
      {
        term: 'Dynamic Character',
        meaning:
          'A character who undergoes significant internal change in attitude, wisdom, or moral stature as a result of plot experiences.',
      },
    ],
    formulas: [
      {
        label: 'STEAL Indirect Characterization Checklist',
        expression: 'Speech + Thoughts + Effect on others + Actions + Looks',
        notes: 'Structured method for extracting character traits directly from textual evidence.',
      },
      {
        label: 'E.M. Forster Character Test',
        expression: 'Single-trait formulaic figure → Flat | Capable of surprising convincingly → Round',
        notes: 'Evaluates psychological depth across major and minor roles in novels and plays.',
      },
    ],
    sections: [
      {
        heading: 'Direct vs. Indirect Characterization',
        paragraphs: [
          'In direct characterization, an authorial narrator or stage commentary states traits explicitly ("Okonkwo was well known throughout the nine villages as unyielding and proud").',
          'In indirect characterization, authors reveal temperament through the five STEAL channels—how someone speaks under pressure, secret anxieties, how servants react to their footsteps, risky choices taken, and symbolic appearance. Skilled writers blend both modes so readers both understand traits clearly and feel they discovered them independently.',
        ],
      },
      {
        heading: 'The Strategic Power of Foil Characters',
        paragraphs: [
          'A foil (named after jewellers placing dark metal foil behind gemstones to brighten their sparkle) clarifies major character traits through contrast. In Things Fall Apart, Obierika’s calm, questioning pragmatism acts as an essential foil to Okonkwo’s rigid, impulsive fear of appearing weak.',
          'Similarly, in Julius Caesar, Brutus’s idealistic rigidity highlights Cassius’s cynical political realism. Foils prove that character defects are not universal fate—alternative moral choices visibly exist within the same world.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Flat & Static Character',
        description:
          'Built around one recognizable trait or comedic quirk and remaining unchanged throughout the story.',
        example: 'Comic gossips or stock messengers.',
      },
      {
        name: 'Stock Character',
        description:
          'A familiar, culturally recognizable stereotype recurring across folk and stage traditions.',
        example: 'The boastful soldier or wicked stepmother.',
      },
      {
        name: 'Anti-Hero',
        description:
          'A central protagonist lacking traditional nobility, courage, or idealism, yet commanding reader engagement through vulnerability or wit.',
        example: 'Okonkwo in modern critique or Willy Loman.',
      },
    ],
    characteristics: [
      'Roundness describes psychological complexity; dynamism describes internal growth across time—the two often co-occur but are distinct concepts.',
      'An antagonist is not always an evil person; an oppressive law, plague, or protagonist’s inner cowardice can serve as antagonist.',
      'Flat characters provide artistic economy in large novels, keeping focus sharp on primary arcs without clutter.',
      'Dramatic foils frequently face parallel crises yet make opposite decisions, sharpening thematic debate.',
    ],
    advantages: [
      'Using STEAL analysis ensures every essay claim is anchored in concrete textual proof.',
      'Identifying foil pairs deepens thematic essays by showing contrasting worldviews side by side.',
      'Distinguishing anti-hero from villain stops superficial moralizing about complex protagonists.',
    ],
    disadvantages: [
      'Equating "protagonist" automatically with "morally good person" breaks down in texts led by villain-heroes like Macbeth.',
      'Labeling every minor character "bad writing" misses how purposeful flat characters aid pacing and humour.',
      'Assuming every dynamic character changes for the better ignores downward arcs of moral corruption.',
    ],
    table: {
      title: 'Character Classification Matrix',
      headers: ['Dimension', 'Term A', 'Term B', 'Key Diagnostic Question'],
      rows: [
        ['Plot Role', 'Protagonist (central mover)', 'Antagonist (opposing force)', 'Whose goal drives or blocks the plot?'],
        ['Complexity', 'Round (multi-layered)', 'Flat (single dominant trait)', 'Does the character show mixed motives?'],
        ['Evolution', 'Dynamic (changes internally)', 'Static (remains unchanged)', 'Is their worldview altered by the end?'],
        ['Contrast Function', 'Primary Hero / Subject', 'Foil (contrasting mirror)', 'Whose opposite traits clarify the hero?'],
      ],
    },
    diagram: {
      title: 'Character Contrast Web & STEAL Evidence Model',
      ascii: `       [Protagonist: Impulsive]
         /       |       \\
   Speech     Actions    Effect
                 |                 <=== Parallel Contrast ===>  [Foil: Reflective]
             [Conflict]
                 |
            [Antagonist]`,
      description:
        'Relationship diagram connecting protagonist evidence channels (STEAL) with conflict against the antagonist and parallel comparison against a foil.',
    },
    workedExamples: [
      {
        problem:
          'Compare Okonkwo and Obierika in Achebe’s Things Fall Apart as a character-and-foil pair.',
        steps: [
          'Establish shared background: both are respected Igbo elders from Umuofia bound by similar custom.',
          'Isolate diverging reactions to identical custom: Okonkwo strikes Ikemefuna to prove strength; Obierika refuses to participate, questioning why earth-goddess justice punishes innocent twins.',
          'State foil effect: Obierika’s reflective dissent exposes that Okonkwo’s rigidity stems from personal terror of weakness, not inevitable tribal compulsion.',
        ],
        answer: 'Obierika serves as an intellectual foil proving traditional society allowed thoughtful compassion rather than Okonkwo’s fatal rigidity.',
      },
      {
        problem:
          'Explain why Macbeth qualifies as a dynamic character even though he becomes worse rather than wiser.',
        steps: [
          'Recall definition: Dynamic means undergoing deep internal transformation across plot events.',
          'Contrast Macbeth in Act I (hesitant, loyal warrior haunted by conscience) with Act V (numbed, desperate tyrant declaring life "signifying nothing").',
        ],
        answer: 'Macbeth transforms profoundly from conflicted honourable warrior into hardened tyrant, satisfying dynamic criteria.',
      },
    ],
    keyPoints: [
      'Round vs. flat measures psychological complexity; dynamic vs. static measures internal change over time.',
      'Protagonists can be flawed anti-heroes or even moral perpetrators (e.g., Macbeth), not merely virtuous victims.',
      'Foils illuminate major characters by reacting differently to comparable pressures.',
      'Use STEAL (Speech, Thoughts, Effect, Actions, Looks) to prove traits with direct quotes.',
      'Antagonists may be rival individuals, oppressive institutions, nature, or psychological conflict.',
    ],
    topicSummary:
      'Characterization builds believable literary figures via direct description and STEAL clues, structured around protagonists, antagonists, complexity arcs, and contrasting foils.',
    practiceQuestions: [
      {
        question: 'What is a minor character called who highlights the protagonist’s recklessness through calm caution?',
        answer: 'Foil',
        explanation: 'A foil contrasts deliberately with a central figure to throw their traits into sharp relief.',
      },
      {
        question: 'According to E.M. Forster, how is a character capable of surprising the reader convincingly classified?',
        answer: 'Round character',
        explanation: 'Round characters possess rich complexity allowing surprising yet believable choices.',
      },
      {
        question: 'Which term fits a character whose personality and outlook stay identical from start to finish?',
        answer: 'Static character',
        explanation: 'Static characters undergo no significant internal transformation during the narrative.',
      },
      {
        question: 'What is the character or force actively obstructing the protagonist’s goal?',
        answer: 'Antagonist',
        explanation: 'The antagonist opposes the protagonist, generating central narrative conflict.',
      },
      {
        question: 'What is a central hero lacking traditional glamour, courage, or idealism known as?',
        answer: 'Anti-hero',
        explanation: 'An anti-hero occupies the protagonist role while lacking heroic nobility.',
      },
      {
        question: 'Revealing a character’s stinginess by showing him re-using old envelopes rather than calling him "stingy" exemplifies which technique?',
        answer: 'Indirect characterization',
        explanation: 'Showing personality through habits and actions rather than labels is indirect characterization.',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 14,
    title: 'Prose Narrative Points of View',
    summary:
      'Evaluating first-person, second-person, third-person omniscient, third-person limited, and unreliable narrators in prose texts.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every prose story arrives filtered through a chosen lens: someone decides what details to notice, which secrets to withhold, whose mind to enter, and what emotional tone colours every sentence. That narrative lens—point of view—shapes both reader sympathy and credibility. Identifying whether a passage employs a first-person participant, a god-like omniscient observer, or a tightly restricted third-person consciousness is fundamental to WAEC and JAMB prose comprehension.',
    definitions: [
      {
        term: 'Point of View',
        meaning:
          'The narrative perspective or vantage point from which events and characters’ thoughts are selected and presented to the reader.',
      },
      {
        term: 'First-Person Narrator',
        meaning:
          'A participant narrator telling the story using pronouns "I" and "we", limited strictly to personal observation and reflection.',
      },
      {
        term: 'Third-Person Omniscient',
        meaning:
          'An all-knowing external narrator using "he", "she", or "they" who accesses the thoughts, past histories, and secrets of every character simultaneously.',
      },
      {
        term: 'Third-Person Limited',
        meaning:
          'An external third-person narrator focusing exclusively inside the perceptions and feelings of one selected character at a time.',
      },
      {
        term: 'Unreliable Narrator',
        meaning:
          'A narrator whose version of events is distorted by bias, youth, insanity, guilt, or self-deception, forcing readers to read between the lines.',
      },
    ],
    formulas: [
      {
        label: 'Pronoun & Access Diagnostic Rule',
        expression: '"I/we" → 1st Person | "You" → 2nd Person | "He/she" + All minds → Omniscient | "He/she" + 1 mind → Limited',
        notes: 'Quickly identifies narrative mode during unseen prose appreciation.',
      },
      {
        label: 'Dramatic Irony via Unreliability',
        expression: 'Narrator’s Claim ≠ Textual Evidence Revealed by Dialogue/Action → Unreliable Narrator',
        notes: 'Detects subtle authorial irony when a biased narrator unwittingly exposes their own faults.',
      },
    ],
    sections: [
      {
        heading: 'First-Person Intimacy vs. Third-Person Authority',
        paragraphs: [
          'First-person narration invites deep emotional intimacy because readers hear a distinctive personal voice—whether the naïve child narrator in Chimamanda Adichie’s Purple Hibiscus or an embittered elder recalling youth. However, its scope is strictly bounded: the narrator cannot report conversations held in another town unless told later.',
          'Third-person omniscient narration commands sweeping social scope—able to shift effortlessly across households, critique moral folly, and enter both victim and villain minds.',
        ],
      },
      {
        heading: 'Third-Person Limited, Objective Camera, and Stream of Consciousness',
        paragraphs: [
          'Third-person limited offers a shrewd compromise: it keeps third-person grammar ("she paused") while wrapping tightly around one character’s subjective fear or misjudgment—often shifting into free indirect discourse where narrator and character voices merge.',
          'Meanwhile, third-person objective ("camera-eye") reports only visible movement and audible speech without entering anyone’s mind at all, whereas stream of consciousness mimics unfiltered, leaping human thought patterns.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Second-Person Narrative',
        description:
          'Rare perspective addressing the protagonist directly as "you", drawing readers urgently into the protagonist’s shoes.',
        example: 'Experimental short fiction ("You walk into the hall...").',
      },
      {
        name: 'Third-Person Objective (Camera-Eye)',
        description:
          'Detached reporter presenting strictly observable speech and action with zero internal access to characters’ private thoughts.',
        example: 'Hemingway’s "Hills Like White Elephants".',
      },
      {
        name: 'Stream of Consciousness',
        description:
          'Modernist narrative technique capturing raw, associative, often unpunctuated flow of memories and sensory impressions inside a mind.',
        example: 'Virginia Woolf’s Mrs Dalloway.',
      },
    ],
    characteristics: [
      'A first-person narrator may be the central protagonist or an observant peripheral witness (like Nick Carraway).',
      'Third-person omniscient is intrusive when the narrator comments openly on morality, or non-intrusive when hiding behind scenes.',
      'Free indirect speech blends third-person pronouns with a character’s colloquial vocabulary and emotional panic.',
      'Unreliable narrators reward alert readers who spot contradictions between excuses and facts.',
    ],
    advantages: [
      'Choosing first-person strengthens confessional immediacy and distinctive dialect or voice.',
      'Omniscient narration suits multi-generational epics needing panoramic social judgment.',
      'Third-person limited sustains mystery because readers share one character’s blind spots.',
    ],
    disadvantages: [
      'Forgetting pronoun shifts—for instance switching from "I" to reading another character’s silent thoughts—breaks narrative plausibility.',
      'Over-intrusive omniscient lecturing feels heavy-handed to modern readers.',
      'Second-person prose can feel gimmicky or exhausting across full-length novels.',
    ],
    table: {
      title: 'Comparison of Narrative Points of View',
      headers: ['Point of View', 'Pronouns', 'Mind Access', 'Primary Literary Effect'],
      rows: [
        ['First-Person', 'I, me, we', 'Narrator’s mind only', 'Intimacy, strong personal voice, bias'],
        ['Second-Person', 'You, your', 'Addressee protagonist', 'Direct immersion or accusation'],
        ['Third-Person Limited', 'He, she, they', 'One focal character', 'Empathy combined with suspense'],
        ['Third-Person Omniscient', 'He, she, they', 'Every character freely', 'Panoramic breadth & moral authority'],
        ['Third-Person Objective', 'He, she, they', 'None (surface action only)', 'Journalistic detachment & irony'],
      ],
    },
    diagram: {
      title: 'Scope of Mind Access Across Narrative Perspectives',
      ascii: `[Omniscient]   ---> Enters Mind A + Mind B + Mind C + Broad Society
[Limited]      ---> Enters Mind A only (Mind B & C closed)
[Objective]    ---> Observes external speech & action ONLY
[First-Person] ---> Inside "I" looking outward (subjective filter)`,
      description:
        'Comparison chart illustrating depth and breadth of psychological access across major prose points of view.',
    },
    workedExamples: [
      {
        problem:
          'Read: "Amina watched Musa’s stone face across the courtroom, frantic to guess whether he had burned the deed or kept it hidden under his mattress." Identify the point of view and justify.',
        steps: [
          'Check pronouns: "Amina", "she" -> Third-person narration.',
          'Test mind access: We enter Amina’s panic ("frantic to guess"), yet Musa’s mind remains closed ("stone face... whether he had burned").',
          'Because access stays locked inside Amina without revealing Musa’s thoughts, it is Third-Person Limited.',
        ],
        answer: 'Third-person limited, restricted strictly to Amina’s anxious perspective while withholding Musa’s thoughts.',
      },
      {
        problem:
          'A narrator insists: "Everyone in the office loves my honesty, though three clerks resigned this month because they could not tolerate excellence." Explain what makes this narrator unreliable.',
        steps: [
          'Compare self-praise ("Everyone loves my honesty") against actual fact ("three clerks resigned").',
          'Notice self-serving excuse blaming others for intolerance of "excellence".',
        ],
        answer: 'Contradiction between his boast of popularity and staff resignations exposes biased self-deception.',
      },
    ],
    keyPoints: [
      'Always verify both grammatical pronouns and how many minds the passage enters.',
      'First-person narrators can be protagonists or minor eyewitnesses, reliable or unreliable.',
      'Third-person limited keeps third-person grammar while trapping readers inside one character’s limits.',
      'Third-person omniscient accesses multiple minds and panoramic times freely.',
      'Third-person objective describes actions like a silent film camera with zero thought commentary.',
    ],
    topicSummary:
      'Narrative point of view governs pronoun choice, psychological access, and reliability, fundamentally controlling intimacy, suspense, and reader judgment in prose.',
    practiceQuestions: [
      {
        question: 'A story told using "he" and "she" in which the narrator accesses the hidden motives of every character uses which perspective?',
        answer: 'Third-person omniscient',
        explanation: 'An omniscient narrator enjoys unrestricted access to all characters’ minds and histories.',
      },
      {
        question: 'Which perspective grants access strictly to outward gestures and dialogue with zero access to anyone’s thoughts?',
        answer: 'Third-person objective',
        explanation: 'Objective ("camera-eye") narration reports purely observable external behaviour.',
      },
      {
        question: 'When a narrator’s excuses contradict evident facts in the text, what do critics classify the voice as?',
        answer: 'Unreliable narrator',
        explanation: 'An unreliable narrator distorts reality due to bias, delusion, or immaturity.',
      },
      {
        question: 'Purple Hibiscus is narrated using "I" through teenage Kambili’s observations. What limitation does this impose?',
        answer: 'Kambili cannot directly witness private scenes where she is absent',
        explanation: 'First-person participant narration restricts knowledge to what the speaker experiences or hears.',
      },
      {
        question: 'What is modernist writing attempting to mimic continuous, fragmented inner thought association termed?',
        answer: 'Stream of consciousness',
        explanation: 'Stream of consciousness captures fluid, associative psychological impressions directly.',
      },
      {
        question: 'Which pronoun pattern defines second-person narration?',
        answer: 'You / your',
        explanation: 'Second-person narrative addresses the central experiencing figure directly as "you".',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 15,
    title: 'Setting, Mood, Tone & Atmosphere',
    summary:
      'Distinguishing physical/temporal/social setting, writer’s tone, emotional mood, and environmental atmosphere in unseen texts.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Four closely related concepts—setting, atmosphere, mood, and tone—regularly confuse candidates during Literature appreciation exams because all four describe how a literary world "feels." Yet each term points to a distinct artistic mechanism: setting names concrete time, place, and social context; atmosphere radiates from that setting; mood describes the emotional feeling evoked inside the reader; and tone reflects the author’s or speaker’s attitude toward the subject. Keeping these four cleanly separated unlocks precision in Paper 3 essays.',
    definitions: [
      {
        term: 'Setting',
        meaning:
          'The geographic location, historical period, season, time of day, and social-cultural environment within which action unfolds.',
      },
      {
        term: 'Atmosphere',
        meaning:
          'The enveloping emotional quality projected by a scene’s physical surroundings, weather, lighting, and sensory details.',
      },
      {
        term: 'Mood',
        meaning:
          'The prevailing emotional state or feeling (such as dread, nostalgia, or joy) awakened in the reader by a passage.',
      },
      {
        term: 'Tone',
        meaning:
          'The speaker’s or author’s implied attitude toward the subject, character, or audience, conveyed via diction and syntax.',
      },
      {
        term: 'Pathetic Fallacy',
        meaning:
          'A literary technique attributing human emotions to weather, sky, or nature so surroundings mirror a character’s inner state.',
      },
    ],
    formulas: [
      {
        label: 'Tone vs. Mood Anchor',
        expression: 'Author / Speaker Attitude = Tone | Reader Emotional Response = Mood | Environment Vibe = Atmosphere',
        notes: 'Prevents swapping tone and mood in WAEC objective and unseen prose questions.',
      },
      {
        label: 'Three Pillars of Complete Setting',
        expression: 'Setting = Spatial Place + Temporal Time (Era/Clock) + Social-Cultural Milieu',
        notes: 'Ensures setting analysis goes beyond mere town names to examine class, belief, and historical tension.',
      },
    ],
    sections: [
      {
        heading: 'Setting as Active Dramatic Force Rather Than Painted Backdrop',
        paragraphs: [
          'In enduring literature, setting is never mere wallpaper. Chinua Achebe’s rural Umuofia—with its Sacred Grove, yam barns, and wrestling ilo—embodies an entire moral and economic worldview challenged by colonial court buildings.',
          'Similarly, a stifling harmattan afternoon, a suffocating prison cell, or an isolated snowy moor actively restricts character choices, tests endurance, and mirrors inner psychological fracture through pathetic fallacy.',
        ],
      },
      {
        heading: 'Reading Tone Through Diction Rather Than Guesswork',
        paragraphs: [
          'Tone cannot be guessed carelessly; it lives in word choice (connotation), sentence pace, and figurative comparisons. Notice the difference between describing an old mansion as "venerable, weathered limestone holding ancestral memories" (tone: reverent, nostalgic) versus "peeling, damp stucco reeking of pretentious decay" (tone: scornful, satirical).',
          'Careful analysis names exact tone adjectives—such as sardonic, elegiac, clinical, indignant, or affectionate—and supports them with specific loaded words.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Physical / Geographical Setting',
        description:
          'Tangible landscape, climate, architecture, and sensory objects shaping physical survival and movement.',
        example: 'Coastal creek, urban slum, market square.',
      },
      {
        name: 'Temporal Setting',
        description:
          'Both macro-historical era (e.g., pre-independence 1950s Nigeria) and immediate micro-time (e.g., tense midnight hour).',
        example: 'Pre-colonial Umuofia; midnight curfew.',
      },
      {
        name: 'Social / Moral Milieu',
        description:
          'Prevailing customs, religious taboos, gender expectations, and class divisions dictating acceptable conduct.',
        example: 'Patriarchal lineage courts or wartime scarcity.',
      },
    ],
    characteristics: [
      'Tone and mood frequently align (scornful tone + tense mood) but can contrast deliberately for dark comedy.',
      'Atmosphere builds through accumulated sensory imagery: sound, light, smell, temperature, and texture.',
      'Shifts in setting—such as moving from sunlit village square to claustrophobic city slum—often mark moral or psychological decline.',
      'Precise tone labels avoid bland words like "good" or "sad", preferring "mournful", "ironic", "optimistic", or "contemptuous".',
    ],
    advantages: [
      'Separating spatial, temporal, and social setting elevates basic geography into thematic insight.',
      'Spot-on tone identification stops misreading satirical mockery as earnest praise.',
      'Recognizing pathetic fallacy links descriptive nature paragraphs directly to character psychology.',
    ],
    disadvantages: [
      'Confusing tone (writer’s attitude) with mood (reader’s emotion) costs clear comprehension marks.',
      'Dismissing descriptive opening paragraphs as "boring scenery" misses crucial foreshadowing of danger.',
      'Using vague emotional labels ("nice mood") fails upper-level grading rubrics.',
    ],
    table: {
      title: 'Distinguishing Setting, Atmosphere, Mood, and Tone',
      headers: ['Concept', 'Origin / Anchor', 'Key Question', 'Sample Descriptive Adjectives'],
      rows: [
        ['Setting', 'World of the text', 'Where, when, and in what society?', 'Colonial Lagos; misty winter dusk'],
        ['Atmosphere', 'Physical environment', 'What vibe radiates from the place?', 'Claustrophobic, eerie, festive, sterile'],
        ['Mood', 'Reader’s response', 'How does the scene make readers feel?', 'Anxious, melancholic, jubilant, tense'],
        ['Tone', 'Author / speaker voice', 'What is the writer’s attitude?', 'Sarcastic, elegiac, reverent, bitter'],
      ],
    },
    diagram: {
      title: 'How Language Shapes Atmosphere, Mood, and Tone',
      ascii: `  [Textual Craft: Diction + Imagery + Syntax]
              /                  \\
             v                    v
  [Speaker Attitude]        [Setting Details]
        |                          |
        v                          v
      [TONE]                [ATMOSPHERE] ---> [READER MOOD]`,
      description:
        'Diagram separating how diction conveys speaker tone while setting details project atmosphere that evokes mood in the reader.',
    },
    workedExamples: [
      {
        problem:
          'Read: "The Honourable Chairman solemnly promised clean water—while his gleaming convoy splashed muddy puddles across mothers queuing at the dry borehole." Identify the tone and mood.',
        steps: [
          'Inspect word contrasts: "solemnly promised" vs. "gleaming convoy" vs. "muddy puddles" vs. "dry borehole".',
          'Deduce writer’s attitude (Tone): ironic, biting, indignant toward political hypocrisy.',
          'Deduce emotional impact on readers (Mood): bitter, outraged sympathy for the villagers.',
        ],
        answer: 'Tone: satirical/indignant toward political deceit; Mood: bitter outrage and sympathy.',
      },
      {
        problem:
          'A funeral scene opens with "leaden skies weeping cold sleet onto cracked gravestones." Name the device and its effect on atmosphere.',
        steps: [
          'Identify human emotion projected onto weather ("skies weeping", heavy "leaden" gloom).',
          'Name technique: Pathetic fallacy (plus personification).',
          'Link to atmosphere: Makes the landscape appear to mourn alongside grieving characters, deepening gloom.',
        ],
        answer: 'Pathetic fallacy; nature mirrors human grief to intensify a bleak, mournful atmosphere.',
      },
    ],
    keyPoints: [
      'Setting encompasses physical place, historical/clock time, and cultural-social environment.',
      'Tone belongs to the writer/speaker’s attitude; mood belongs to the reader’s emotional feeling.',
      'Atmosphere emanates from sensory details of the environment and bridges setting with mood.',
      'Pathetic fallacy projects human emotion onto weather or natural scenery.',
      'Support every claim about tone by quoting specific connotative words or figurative contrasts.',
    ],
    topicSummary:
      'Setting anchors action in space, time, and culture, generating environmental atmosphere and reader mood while diction reveals the writer’s underlying tone.',
    practiceQuestions: [
      {
        question: 'Which term specifically names the author’s or narrator’s attitude toward a subject?',
        answer: 'Tone',
        explanation: 'Tone expresses the writer’s or speaker’s attitude conveyed through language choices.',
      },
      {
        question: 'Describing an angry thundercloud "frowning over the battlefield" exemplifies which literary device?',
        answer: 'Pathetic fallacy',
        explanation: 'Pathetic fallacy attributes human emotions directly to weather or natural phenomena.',
      },
      {
        question: 'Including village market taboos and post-war poverty when discussing a novel’s background describes what aspect of setting?',
        answer: 'Social-cultural setting (milieu)',
        explanation: 'Setting extends beyond physical place to customs, economics, and historical conditions.',
      },
      {
        question: 'How does "mood" differ clearly from "tone"?',
        answer: 'Mood is the emotion evoked in the reader; tone is the writer’s attitude toward the subject',
        explanation: 'Critics distinguish reader response (mood) from authorial attitude (tone).',
      },
      {
        question: 'Which tone label fits a passage praising a corrupt official as "our saintly saviour of empty treasuries"?',
        answer: 'Sardonic / ironic',
        explanation: 'Mock praise highlighting obvious contradiction ("empty treasuries") signals biting irony.',
      },
      {
        question: 'What kind of atmosphere do creaking floorboards, flickering candlelight, and howling wind in an abandoned house create?',
        answer: 'A tense, eerie, or suspenseful atmosphere',
        explanation: 'Accumulated sensory clues of darkness and isolation generate an eerie atmosphere.',
      },
    ],
  },
  {
    id: 'sss-literature-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Second Term',
    order: 16,
    title: 'Flashback, Foreshadowing & Suspense',
    summary:
      'Time-manipulation techniques, in medias res openings, cliffhangers, red herrings, and dramatic suspense construction in novels and plays.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Narrative order rarely marches mechanically from birth to death. Playwrights and novelists bend chronological time—leaping backwards into childhood trauma, opening mid-crisis, or planting subtle warning clues chapters ahead of catastrophe—to control curiosity and moral urgency. Mastering flashback, foreshadowing, in medias res, and suspense devices helps students trace how writers manipulate pacing so readers refuse to put a book down.',
    definitions: [
      {
        term: 'Flashback (Analepsis)',
        meaning:
          'A structural interruption of present action that shifts backwards to depict an earlier event essential to explaining present motives or conflict.',
      },
      {
        term: 'Foreshadowing',
        meaning:
          'Subtle hints, ominous warnings, symbols, or dialogue remarks planted early in a text to prepare readers for later plot developments.',
      },
      {
        term: 'Suspense',
        meaning:
          'A state of anxious curiosity and anticipation generated when outcomes remain uncertain and stakes feel urgent for sympathetic characters.',
      },
      {
        term: 'In Medias Res',
        meaning:
          'A Latin critical term ("in the middle of things") describing narratives that open abruptly amidst high action before filling in backstory later.',
      },
      {
        term: 'Deus ex Machina',
        meaning:
          'An artificial, improbable last-minute intervention solving an apparently hopeless plot crisis without logical cause inside earlier events.',
      },
    ],
    formulas: [
      {
        label: 'Suspense Formula',
        expression: 'Empathy with Character + High Stakes + Delayed Outcome = Narrative Suspense',
        notes: 'Explains why danger without emotional investment fails to produce genuine tension.',
      },
      {
        label: 'Chekhov’s Gun Foreshadowing Rule',
        expression: 'Prominent Early Detail (e.g., hidden key or weapon) → Crucial Plot Payoff Later',
        notes: 'Identifies purposeful foreshadowing props planted in Act I or Chapter 1.',
      },
    ],
    sections: [
      {
        heading: 'Temporal Manipulation: Flashback and In Medias Res',
        paragraphs: [
          'Chronological narration risks monotonous buildup when early years lack conflict. By opening in medias res—placing readers directly beside refugees fleeing at midnight or courtroom witnesses mid-cross-examination—an author secures instant attention.',
          'Once invested, readers welcome flashbacks (memories, nightmares, confessions, or framed testimonies) that unpack deep psychological causes behind current hatred or guilt.',
        ],
      },
      {
        heading: 'Engineering Suspense Through Foreshadowing and Red Herrings',
        paragraphs: [
          'Foreshadowing builds dread without spoiling surprise: a cracking mirror, an elder’s uneasy proverb, or a storm rattling roof sheets warns attentive readers that tragedy approaches.',
          'Writers intensify suspense through ticking clocks, agonizing delays, cliffhangers at chapter breaks, and occasional red herrings—deliberately misleading clues that trick detectives and readers toward false suspects before the true twist erupts.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Flashforward (Prolepsis)',
        description:
          'A brief leap forward into future consequences before returning to present time, highlighting tragic inevitability.',
        example: 'Opening glimpse of a hero’s trial before recounting his youth.',
      },
      {
        name: 'Red Herring',
        description:
          'A deceptive clue or suspicious side-character designed intentionally to distract readers away from the actual culprit or solution.',
        example: 'An innocent servant seen wiping a kitchen knife.',
      },
      {
        name: 'Cliffhanger',
        description:
          'Ending an episode, chapter, or act abruptly at a peak moment of unresolved peril or shocking revelation.',
        example: 'Act curtain dropping as a sealed letter is torn open.',
      },
    ],
    characteristics: [
      'Flashbacks differ from simple character reminiscence by actually dramatizing or shifting scene time into the past.',
      'Effective foreshadowing feels invisible on first reading yet completely logical in hindsight.',
      'Deus ex machina usually weakens artistic credibility because it cheats the plot’s natural cause-and-effect chain.',
      'Suspense thrives on partial information—knowing danger lurks while victims speak unsuspectingly.',
    ],
    advantages: [
      'Non-linear flashbacks prevent dull exposition dumps in opening chapters.',
      'Skillful foreshadowing binds beginning and ending into satisfying artistic unity.',
      'Controlled suspense keeps both prose fiction and stage drama compelling.',
    ],
    disadvantages: [
      'Unclear transitions between past flashbacks and present scenes confuse readers.',
      'Heavy-handed foreshadowing gives away plot twists prematurely.',
      'Overusing cliffhangers without genuine payoff irritates thoughtful audiences.',
    ],
    table: {
      title: 'Structural Time and Tension Devices',
      headers: ['Device', 'Time Direction / Function', 'Primary Purpose', 'Example Pattern'],
      rows: [
        ['Flashback (Analepsis)', 'Leaps backward', 'Reveals hidden backstory/motive', 'Soldier recalls betrayal before battle'],
        ['Flashforward (Prolepsis)', 'Leaps forward', 'Shows eventual fate / irony', 'Opening hints at protagonist’s trial'],
        ['Foreshadowing', 'Hints ahead subtly', 'Prepares mood & inevitability', 'Cracked amulet in Scene 1'],
        ['In Medias Res', 'Starts mid-crisis', 'Hooks reader immediately', 'Story opens mid-shipwreck'],
        ['Red Herring', 'Misdirects attention', 'Protects mystery twist', 'Innocent butler seen holding knife'],
      ],
    },
    diagram: {
      title: 'Non-Linear Plot Structure (In Medias Res + Flashback)',
      ascii: `Story Order:  [Opening: Mid-Crisis] ---> [Flashback: Past Cause] ---> [Climax] ---> [Resolution]
                   (In Medias Res)          (Analepsis)`,
      description:
        'Timeline showing how a narrative opening in medias res loops back via flashback to explain present causes before advancing to climax.',
    },
    workedExamples: [
      {
        problem:
          'Classify both extracts: (a) "In Chapter 4, Bisi’s nightmare suddenly replays the market fire of ten years ago that killed her twin." (b) "Before boarding the bus, the mechanic muttered that those brakes looked tired."',
        steps: [
          'Check time reference in (a): shifts 10 years backward into past trauma explaining present fear -> Flashback (analepsis).',
          'Check clue function in (b): casual warning about weak brakes before journey signals upcoming accident -> Foreshadowing.',
        ],
        answer: '(a) is a flashback (analepsis); (b) is foreshadowing.',
      },
      {
        problem:
          'A kidnapped hero is tied in an airtight vault with no allies nearby, when an unmentioned wealthy uncle suddenly arrives by helicopter and catches the villains. Why do critics fault this ending?',
        steps: [
          'Check whether the rescue grew from earlier established clues or character preparation -> No.',
          'Identify label: Deus ex machina ("god from the machine").',
          'Explain weakness: It violates cause-and-effect plausibility and cheats earlier suspense.',
        ],
        answer: 'It is a contrived deus ex machina ending lacking logical preparation in earlier chapters.',
      },
    ],
    keyPoints: [
      'Flashback (analepsis) disrupts chronological time to dramatize past events; flashforward (prolepsis) leaps ahead.',
      'In medias res begins directly in the middle of urgent action rather than static backstory.',
      'Foreshadowing plants early clues making tragic or ironic endings feel earned.',
      'Suspense depends on sympathetic character stakes combined with uncertain outcome.',
      'Avoid contrived deus ex machina rescues and recognize red herrings as deliberate misdirection.',
    ],
    topicSummary:
      'Time-shifting devices like flashback and in medias res combine with foreshadowing and suspense techniques to sustain reader curiosity and structural unity.',
    practiceQuestions: [
      {
        question: 'Beginning an epic novel right in the heat of a shipwreck before explaining why the sailors set sail uses which Latin technique?',
        answer: 'In medias res',
        explanation: 'In medias res plunges readers directly into the middle of dramatic action.',
      },
      {
        question: 'What is a sudden scene showing the protagonist’s childhood beating to explain why he distrusts elders today?',
        answer: 'Flashback (analepsis)',
        explanation: 'A flashback inserts an earlier past event into present narrative sequence.',
      },
      {
        question: 'What is a false clue planted in a detective novel to divert suspicion away from the real murderer?',
        answer: 'Red herring',
        explanation: 'A red herring intentionally misleads readers and characters to preserve suspense.',
      },
      {
        question: 'What do critics call an unconvincing, contrived last-second rescue arriving out of nowhere to fix an impossible conflict?',
        answer: 'Deus ex machina',
        explanation: 'Deus ex machina denotes an artificial external fix unsupported by prior plot logic.',
      },
      {
        question: 'Early mention of a rusted safety latch in Scene 1 that fails fatally in Act IV illustrates which device?',
        answer: 'Foreshadowing',
        explanation: 'Planting early causal hints that pay off later is classic foreshadowing.',
      },
      {
        question: 'What is the alternative formal literary term for a flashforward?',
        answer: 'Prolepsis',
        explanation: 'Analepsis refers to flashback, whereas prolepsis refers to flashforward.',
      },
    ],
  },
];
