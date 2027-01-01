import type {LessonTopic} from '../../types';

export const CHEM_JSS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-chemistry-t1-s1',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Atomic Structure (p, n, e)',
    summary: 'Subatomic particles (protons, neutrons, electrons), relative charges & masses, atomic number (Z), mass number (A), and calculating p, n, e cleanly.',
    readMinutes: 12,
    notes: [
      'Every **atom** has a tiny dense **nucleus** (**protons + neutrons**) surrounded by fast **electrons** in shells.',
      'Charges: **Proton (+1)**, **Neutron (0)**, **Electron (−1)**; Masses: **p = 1, n = 1, e ≈ 1/1840 (tiny!)**.',
      '**Atomic number (Z)** = protons (**= electrons** in neutral atom!). **Neutrons = A − Z**.',
    ],
    introduction:
      'Gold, oxygen, water, and you are ALL built from just **three tiny Lego bricks**: **protons, neutrons, and electrons**! Change the number of protons by just one and invisible nitrogen gas suddenly transforms into breathable oxygen!',
    definitions: [
      {term: 'Atomic Number (Z)', meaning: 'Number of **protons** in an atom’s nucleus — defines the **element’s identity**!'},
      {term: 'Mass Number (A)', meaning: 'Total number of **protons + neutrons** (nucleons) in the nucleus.'},
      {term: 'Neutral Atom', meaning: 'Atom with **equal protons and electrons**, giving zero overall electric charge.'},
    ],
    formulas: [
      {label: 'Finding p, n, and e', expression: 'p = Z   |   e = Z (neutral)   |   n = A − Z', notes: 'Written in notation **ᴬ_Z X** (e.g. **²³₁₁Na** → p = 11, e = 11, n = 23 − 11 = **12**!).'},
    ],
    sections: [
      {
        heading: 'Why Atoms Are Mostly Empty Space',
        paragraphs: [
          'If an atom were magnified to a football stadium, its **nucleus** would be a **single marble** sitting on the centre spot holding 99.9% of the mass, while feather-light electrons buzz far out around the stands!',
        ],
      },
      {
        heading: 'Why Overall Atom Charge Is Zero',
        paragraphs: [
          'Every positive **proton (+1)** cancels exactly one negative **electron (−1)**; neutrons are neutral (**0**), so total charge = **0**!',
        ],
      },
    ],
    typesList: [
      {name: 'Proton (p⁺)', description: 'In nucleus; mass 1; charge +1.', example: 'Determines element identity.'},
      {name: 'Neutron (n⁰)', description: 'In nucleus; mass 1; charge 0.', example: 'Stabilises nucleus; varies in isotopes.'},
      {name: 'Electron (e⁻)', description: 'In shells; mass ~0 (1/1840); charge −1.', example: 'Controls chemical bonding & reactions.'},
    ],
    characteristics: [
      '**Mass number (A)** is ALWAYS the larger number (top or bottom — check size!).',
      '**Protons = Atomic Number (Z)** strictly.',
      'Chemical reactions rearrange **electrons**, never the nucleus!',
    ],
    advantages: [
      'Explains periodic trends, chemical bonding, electricity, and medical imaging.',
    ],
    disadvantages: [
      'Mixing up A and Z swaps neutron count with proton count.',
    ],
    table: {
      title: 'The Three Subatomic Particles',
      headers: ['Particle', 'Location', 'Relative Mass', 'Relative Charge'],
      rows: [
        ['Proton (p)', 'Nucleus', '1', '+1'],
        ['Neutron (n)', 'Nucleus', '1', '0 (neutral)'],
        ['Electron (e)', 'Shells / orbits', '1/1840 (negligible)', '−1'],
      ],
    },
    diagram: {
      title: 'Atomic Structure of Carbon (¹²₆C)',
      ascii:
        '              e-\n' +
        '         .---------.\n' +
        '       /    (6p+)    \\\n' +
        '   e- |    [ 6n0 ]    | e-   (6 electrons total:\n' +
        '       \\             /        2 inner, 4 outer)\n' +
        '         ' + "'" + '---------' + "'" + '\n' +
        '            e-   e-',
      description: 'Schematic carbon atom depicting central nucleus (6 protons, 6 neutrons) surrounded by 6 electrons in shells.',
    },
    workedExamples: [
      {
        problem: 'Find the number of protons, neutrons, and electrons in a neutral chlorine atom ³⁵₁₇Cl.',
        steps: [
          'Z (smaller) = 17 → p = 17, e = 17.',
          'A (larger) = 35 → n = A − Z = 35 − 17 = 18.',
        ],
        answer: '**p = 17, n = 18, e = 17**.',
      },
    ],
    keyPoints: [
      'Charges: **p (+1), n (0), e (−1)**; Mass mostly in **nucleus (p + n)**.',
      '**p = Z**; neutral **e = Z**; **n = A − Z**.',
      'Neutral atoms have **equal protons and electrons**.',
      '**Electrons** drive chemical bonding.',
    ],
    topicSummary: 'Atoms hold positive protons and neutral neutrons in a dense nucleus orbited by negative electrons, quantified precisely by atomic number Z and mass number A (n = A − Z).',
    practiceQuestions: [
      {question: 'Name the three subatomic particles and state their charges.', answer: 'Proton (+1), neutron (0), and electron (−1).'},
      {question: 'Where is almost all the mass of an atom concentrated?', answer: 'Inside the central nucleus (protons and neutrons).'},
      {question: 'Define atomic number and mass number.', answer: 'Atomic number (Z) = number of protons; Mass number (A) = protons + neutrons.'},
      {question: 'Calculate p, n, and e for ²³₁₁Na.', answer: 'p = 11, e = 11, n = 23 − 11 = 12.'},
      {question: 'Why is a neutral atom electrically uncharged overall?', answer: 'Because it contains equal numbers of positive protons and negative electrons that cancel out.'},
      {question: 'An atom has 16 protons and 16 neutrons. Write its A and Z.', answer: 'Z = 16; A = 16 + 16 = 32 (Sulphur, ³²₁₆S).'},
    ],
  },
  {
    id: 'jss2-chemistry-t1-s2',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Electron Shells (2, 8, 8 Rule)',
    summary: 'Filling K, L, M shells for the first 20 elements (2, 8, 8, 2), spotting valence electrons, and predicting metallic/non-metallic reactivity & noble stability.',
    readMinutes: 12,
    notes: [
      'Electrons fill **inner shells FIRST** (**K → L → M → N**): max **2, 8, 8, 2** for the **first 20 elements**!',
      '**Valence electrons** = electrons in the **OUTERMOST shell** — they decide **Group number** and **chemical reactions**!',
      'Full outer shell (**2 for He**, **8 for Ne/Ar**) = **stable, unreactive noble gas**!',
    ],
    introduction:
      'Think of electrons like students taking seats in a lecture hall: **front row (Shell 1) holds only 2**, **row 2 holds 8**, and **row 3 holds 8** (for the first 20 elements)! Once you can write `2, 8, 1`, you immediately unlock the whole **Periodic Table**!',
    definitions: [
      {term: 'Electron Configuration', meaning: 'Comma-separated arrangement of electrons across shells (e.g. **Sodium = 2, 8, 1**).'},
      {term: 'Valence Electrons', meaning: 'Electrons sitting in the **outermost shell**, involved in **chemical bonding**.'},
      {term: 'Octet / Duplet Rule', meaning: 'Atoms react to attain a **full stable outer shell** (**8** electrons, or **2** for H/He/Li).'},
    ],
    formulas: [
      {label: 'First 20 Elements Shell Limits', expression: 'Shell 1 (K): max 2  |  Shell 2 (L): max 8  |  Shell 3 (M): max 8  |  Shell 4 (N): max 2', notes: 'Always verify the **sum of shell numbers = atomic number (Z)**!'},
    ],
    sections: [
      {
        heading: 'How Shell Numbers Reveal Metals vs Non-Metals',
        paragraphs: [
          'Atoms with **1, 2, or 3 valence electrons** (**Na: 2,8,1; Mg: 2,8,2; Al: 2,8,3**) are **metals** — they easily **lose** outer electrons to become **positive ions**. Atoms with **5, 6, or 7 valence electrons** (**N: 2,5; O: 2,6; Cl: 2,8,7**) are **non-metals** — they **gain** electrons to become **negative ions**!',
        ],
      },
      {
        heading: 'Reading Period & Group Straight From Shells',
        paragraphs: [
          '**Number of shells = Period number**. **Outer (valence) electrons = Group number** (e.g. `Mg = 2, 8, 2` → **3 shells = Period 3**, **2 outer e⁻ = Group 2**!).',
        ],
      },
    ],
    typesList: [
      {name: 'Shell K (1st)', description: 'Holds up to 2 electrons.', example: 'Hydrogen (1), Helium (2).'},
      {name: 'Shell L (2nd)', description: 'Holds up to 8 electrons.', example: 'Carbon (2,4), Oxygen (2,6), Neon (2,8).'},
      {name: 'Shell M (3rd) & N (4th)', description: '2, 8, 8, 2 up to Calcium (Z=20).', example: 'Sodium (2,8,1), Chlorine (2,8,7), Calcium (2,8,8,2).'},
    ],
    characteristics: [
      'Always fill **inside → outside** without skipping shells.',
      'Check sum equals atomic number **Z**.',
      'Full outer shell = **zero reactivity (noble gas)**.',
    ],
    advantages: [
      'Predicts valency, bonding type, ions, Group, and Period instantly.',
    ],
    disadvantages: [
      'Overfilling Shell 1 with 3 electrons (e.g. writing `3, 1`) breaks quantum shell rules.',
    ],
    table: {
      title: 'Electron Configurations of Key Elements',
      headers: ['Element (Z)', 'Shells (K, L, M, N)', 'Valence e⁻', 'Period / Group'],
      rows: [
        ['Carbon (6)', '2, 4', '4', 'Period 2, Group IV'],
        ['Oxygen (8)', '2, 6', '6', 'Period 2, Group VI'],
        ['Sodium (11)', '2, 8, 1', '1', 'Period 3, Group I'],
        ['Chlorine (17)', '2, 8, 7', '7', 'Period 3, Group VII'],
        ['Calcium (20)', '2, 8, 8, 2', '2', 'Period 4, Group II'],
      ],
    },
    diagram: {
      title: 'Sodium (2, 8, 1) Concentric Shells',
      ascii:
        '            .-------(1e-)-------.\n' +
        '          /   .---(8e-)---.      \\\n' +
        '         |   |  (2e-) [11p] |     |   => Period 3 (3 shells)\n' +
        '          \\   ' + "'" + '-----------' + "'" + '      /    => Group I (1 valence e-)\n' +
        '            ' + "'" + '-------------------' + "'" + '',
      description: 'Three concentric electron rings around a sodium nucleus holding 2, 8, and 1 electrons.',
    },
    workedExamples: [
      {
        problem: 'Write the electron configuration of Potassium (Z = 19) and state its Period, Group, and metal/non-metal class.',
        steps: [
          'Fill inside out: 2 (K) + 8 (L) + 8 (M) = 18; remaining 1 goes into N.',
          'Configuration: **2, 8, 8, 1**.',
          '4 shells → **Period 4**; 1 outer electron → **Group I** (reactive **metal**!).',
        ],
        answer: '**2, 8, 8, 1**; Period 4, Group I, **metal**.',
      },
    ],
    keyPoints: [
      'First 20 elements fill **2, 8, 8, 2** inside-out.',
      '**Shells count = Period**; **Valence electrons = Group**.',
      '1–3 outer e⁻ → **metal (loses)**; 5–7 → **non-metal (gains)**; 8 (or He 2) → **noble gas**.',
      'Always sum digits to double-check against **Z**!',
    ],
    topicSummary: 'Electron configurations (2, 8, 8, 2) map outer valence electrons directly to Periodic Table groups, periods, metal/non-metal behaviour, and noble-gas octet stability.',
    practiceQuestions: [
      {question: 'Write the electron configuration of Magnesium (Z = 12).', answer: '2, 8, 2.'},
      {question: 'Write the electron configuration of Argon (Z = 18).', answer: '2, 8, 8.'},
      {question: 'How many valence electrons does Oxygen (Z = 8) have?', answer: '6 (configuration 2, 6).'},
      {question: 'Which Period and Group hold Chlorine (Z = 17)?', answer: 'Period 3, Group VII (2, 8, 7).'},
      {question: 'Why is Neon (2, 8) chemically unreactive?', answer: 'It already possesses a complete, stable outer shell of 8 electrons (octet).'},
      {question: 'Will Sodium (2, 8, 1) lose or gain electrons to achieve stability?', answer: 'Lose 1 outer electron (forming Na⁺ with stable 2, 8).'},
    ],
  },
  {
    id: 'jss2-chemistry-t1-s3',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 4,
    title: 'Isotopes & Relative Atomic Mass',
    summary: 'Defining isotopes (same Z, different A/neutrons), identical chemical properties, chlorine 35/37 average Ar calculation, and real-world medical/dating uses.',
    readMinutes: 12,
    notes: [
      '**Isotopes** = atoms of the **SAME element** with the **SAME atomic number (protons)** but **DIFFERENT mass numbers (neutrons)**!',
      'Isotopes share **identical CHEMICAL properties** (same electrons!), yet **slightly different PHYSICAL properties** (mass/density).',
      'Example: **Chlorine-35 (75%)** and **Chlorine-37 (25%)** → average **Aᵣ = 35.5**!',
    ],
    introduction:
      'Ever wondered why **Chlorine’s** relative atomic mass on the Periodic Table is a weird decimal (**35.5**) instead of a whole number? It is NOT half a proton — it is a **weighted average** of two twin versions called **isotopes**!',
    definitions: [
      {term: 'Isotopes', meaning: 'Atoms of the **same element** having identical **proton count (Z)** but **different neutron count (n)**.'},
      {term: 'Relative Atomic Mass (Aᵣ)', meaning: 'Weighted average mass of an element’s natural isotopes compared to **1/12 of carbon-12**.'},
      {term: 'Radioisotope', meaning: 'Unstable isotope emitting radiation (used in **cancer therapy, tracing, carbon dating**).'},
    ],
    formulas: [
      {label: 'Weighted Average Aᵣ Formula', expression: 'Aᵣ = (m₁ × %₁  +  m₂ × %₂) / 100', notes: 'Check: your answer MUST sit **strictly between m₁ and m₂**, closer to the more abundant isotope!'},
    ],
    sections: [
      {
        heading: 'Why Isotopes React Identically',
        paragraphs: [
          'Chemical reactions depend strictly on **electrons**! Because isotopes share the exact same proton count, neutral isotopes share the exact same **electron configuration** — so ¹²C, ¹³C, and ¹⁴C all burn in oxygen to make CO₂!',
        ],
      },
      {
        heading: 'Useful Radioisotopes in Everyday Science',
        paragraphs: [
          '**Carbon-14** dates ancient bones/archaeological wood. **Cobalt-60** treats cancer tumours (radiotherapy). **Iodine-131** checks thyroid disorders.',
        ],
      },
    ],
    typesList: [
      {name: 'Hydrogen Isotopes', description: 'Protium (¹H), Deuterium (²H), Tritium (³H).', example: '0, 1, and 2 neutrons respectively.'},
      {name: 'Carbon Isotopes', description: '¹²₆C, ¹³₆C, ¹⁴₆C.', example: '¹⁴C used in radiocarbon dating.'},
      {name: 'Chlorine Isotopes', description: '³⁵₁₇Cl (75%) & ³⁷₁₇Cl (25%).', example: 'Gives Aᵣ = 35.5.'},
    ],
    characteristics: [
      '**Same p, same e** → **identical chemical reactions**.',
      '**Different n** → slightly different **mass, density, boiling point**.',
      'Natural percentages of isotopes always add to **100%**.',
    ],
    advantages: [
      'Enables cancer treatment, leak detection in pipelines, and dating ancient fossils.',
    ],
    disadvantages: [
      'Careless handling of radioactive isotopes damages living DNA and causes burns/cancer.',
    ],
    table: {
      title: 'Comparing Chlorine-35 and Chlorine-37',
      headers: ['Isotope', 'Protons', 'Electrons', 'Neutrons', 'Abundance'],
      rows: [
        ['³⁵₁₇Cl', '17', '17', '18', '75% (3/4)'],
        ['³⁷₁₇Cl', '17', '17', '20', '25% (1/4)'],
      ],
    },
    diagram: {
      title: 'Three Isotopes of Hydrogen',
      ascii:
        '   Protium (¹H)       Deuterium (²H)     Tritium (³H)\n' +
        '    ( 1p, 0n )         ( 1p, 1n )        ( 1p, 2n )\n' +
        '     Same 1 e-!         Same 1 e-!        Same 1 e-!',
      description: 'Three hydrogen nuclei holding 1 proton each with 0, 1, or 2 neutrons while keeping 1 identical outer electron.',
    },
    workedExamples: [
      {
        problem: 'Calculate the relative atomic mass of chlorine given 75% ³⁵Cl and 25% ³⁷Cl.',
        steps: [
          'Aᵣ = [(35 × 75) + (37 × 25)] ÷ 100.',
          'Aᵣ = (2,625 + 925) ÷ 100 = 3,550 ÷ 100 = 35.5.',
        ],
        answer: '**Aᵣ = 35.5** (closer to 35 because 75% > 25% ✓).',
      },
    ],
    keyPoints: [
      '**Isotopes**: **same protons (Z)**, **different neutrons (A)**.',
      '**Same chemical properties** (identical electrons); slight **physical differences**.',
      '**Aᵣ = Σ(mass × %) ÷ 100**.',
      'Uses: **C-14 dating**, **Co-60 cancer therapy**, **I-131 thyroid scans**.',
    ],
    topicSummary: 'Isotopes are same-element atoms differing only in neutron count, producing identical chemistry, slight physical differences, and weighted-average relative atomic masses such as chlorine’s 35.5.',
    practiceQuestions: [
      {question: 'Define isotopes.', answer: 'Atoms of the same element having the same atomic number (protons) but different mass numbers (neutrons).'},
      {question: 'Why do isotopes have identical chemical properties?', answer: 'They have the same number of protons and therefore the exact same electron configuration.'},
      {question: 'State the neutron count in ¹²₆C and ¹⁴₆C.', answer: '¹²C has 6 neutrons; ¹⁴C has 8 neutrons.'},
      {question: 'Calculate Aᵣ of boron: 20% ¹⁰B and 80% ¹¹B.', answer: '[(10×20) + (11×80)] ÷ 100 = (200 + 880)/100 = 10.8.'},
      {question: 'Give one practical use of carbon-14.', answer: 'Dating ancient fossils, bones, and wooden archaeological artefacts.'},
      {question: 'Name one element whose relative atomic mass is a decimal due to isotopes.', answer: 'Chlorine (35.5) (or copper 63.5, bromine 79.9).'},
    ],
  },
  {
    id: 'jss2-chemistry-t1-s4',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 5,
    title: 'Periodic Table Groups & Periods',
    summary: 'Modern periodic law (ordered by atomic number Z), metals left vs non-metals right, and spotlight on Group I, Group VII (halogens), and Group 0 (noble gases).',
    readMinutes: 12,
    notes: [
      'Modern Periodic Table arranges elements in order of increasing **ATOMIC NUMBER (Z)**.',
      '**Periods (horizontal rows, 1–7)** = number of **electron shells**.',
      '**Groups (vertical columns, I–VIII/0)** = number of **valence electrons** (elements in the same group share **similar chemical properties**!).',
    ],
    introduction:
      'Instead of memorising 118 random elements, chemists use the greatest cheat-sheet ever invented: the **Periodic Table**! Know **one family member** in a column and you automatically predict all its cousins!',
    definitions: [
      {term: 'Group', meaning: 'Vertical column of elements sharing the **same valence electrons** and **similar chemistry**.'},
      {term: 'Period', meaning: 'Horizontal row of elements sharing the **same number of electron shells**.'},
      {term: 'Metalloid', meaning: 'Staircase element (**silicon, boron**) showing **intermediate metal/non-metal properties**.'},
    ],
    formulas: [
      {label: 'Location Shortcut', expression: 'Period = # of Shells   |   Group = # of Outer (Valence) Electrons', notes: 'Works cleanly for main-group elements across **Periods 1–3**!'},
    ],
    sections: [
      {
        heading: 'Three Famous Groups You Must Know',
        paragraphs: [
          '**Group I (Alkali Metals — Li, Na, K)**: soft, silvery, 1 outer e⁻, react violently with water (**reactivity INCREASES down the group**!). **Group VII (Halogens — F, Cl, Br, I)**: colourful toxic non-metals, 7 outer e⁻, form salts with metals (**reactivity DECREASES down the group**!). **Group 0 (Noble Gases — He, Ne, Ar)**: full outer shell, **colourless, unreactive** (used in lamps & balloons!).',
        ],
      },
      {
        heading: 'Left-to-Right Trend Across a Period',
        paragraphs: [
          'Moving left → right across Period 3 (**Na → Mg → Al → Si → P → S → Cl → Ar**), elements shift smoothly from **reactive metals → metalloid → reactive non-metals → noble gas**!',
        ],
      },
    ],
    typesList: [
      {name: 'Group I (Alkali Metals)', description: '1 valence e⁻; stored under oil.', example: 'Li, Na, K (K reacts most violently!).'},
      {name: 'Group II (Alkaline Earth)', description: '2 valence e⁻; harder than Group I.', example: 'Be, Mg, Ca.'},
      {name: 'Group VII (Halogens)', description: '7 valence e⁻; diatomic (Cl₂, Br₂, I₂).', example: 'F (most reactive!), Cl, Br, I.'},
      {name: 'Group 0 (Noble Gases)', description: 'Full shell (2 or 8); inert.', example: 'He (balloons), Ne (signs), Ar (bulbs).'},
    ],
    characteristics: [
      '**Metals** sit on the **LEFT/centre**; **non-metals** sit on the **RIGHT**.',
      '**Group I**: gets **MORE reactive going DOWN**; **Group VII**: gets **LESS reactive going DOWN**.',
      'Arranged strictly by **atomic number Z** (NOT mass!).',
    ],
    advantages: [
      'Unifies all 118 elements, predicting reactions, bonding, and properties of unknown elements.',
    ],
    disadvantages: [
      'Forgetting Group I vs Group VII opposite reactivity trends reverses exam predictions.',
    ],
    table: {
      title: 'Key Periodic Table Families',
      headers: ['Group', 'Family Name', 'Outer e⁻', 'Key Trend / Example'],
      rows: [
        ['I', 'Alkali metals', '1', 'Reactivity ↑ down (K > Na > Li)'],
        ['II', 'Alkaline earth metals', '2', 'Form +2 ions (Mg²⁺, Ca²⁺)'],
        ['VII', 'Halogens', '7', 'Reactivity ↓ down (F > Cl > Br > I)'],
        ['0 / VIII', 'Noble gases', '8 (He: 2)', 'Unreactive / full outer shell'],
      ],
    },
    diagram: {
      title: 'Simplified Periodic Table Layout',
      ascii:
        '   [ Grp I | II ]  [ Transition Metals ]  [ III | IV | V | VI | VII | 0 ]\n' +
        '    <-- METALS (lose e-) -->   \\Metalloids/  <-- NON-METALS -->   Inert!',
      description: 'Block layout showing metals on the left, staircase metalloids, non-metals on the right, and inert noble gases in Group 0.',
    },
    workedExamples: [
      {
        problem: 'Element X has electron configuration 2, 8, 7. Predict its group, period, and whether it is a metal or non-metal.',
        steps: [
          '3 shells → **Period 3**.',
          '7 valence electrons → **Group VII (Halogen)**.',
          'Non-metal (needs 1 electron to fill shell → likely Chlorine!).',
        ],
        answer: '**Period 3, Group VII, non-metal (Chlorine)**.',
      },
    ],
    keyPoints: [
      'Ordered by **atomic number (Z)**.',
      '**Periods** = horizontal (**shell count**); **Groups** = vertical (**valence e⁻**).',
      '**Group I** reactivity **↑ down**; **Group VII** reactivity **↓ down**.',
      '**Group 0** (He, Ne, Ar) are **inert** due to full outer shells.',
    ],
    topicSummary: 'The modern Periodic Table organises elements by atomic number into periods (shell count) and groups (valence electrons), revealing smooth shifts from metals to non-metals and predictable family trends.',
    practiceQuestions: [
      {question: 'How are elements ordered in the modern Periodic Table?', answer: 'By increasing atomic number (number of protons).'},
      {question: 'Distinguish between a group and a period.', answer: 'A group is a vertical column (same valence electrons); a period is a horizontal row (same number of electron shells).'},
      {question: 'Why are sodium and potassium stored under paraffin oil?', answer: 'They are very reactive Group I metals that react rapidly with air and moisture.'},
      {question: 'Which is more reactive: lithium or potassium? Why?', answer: 'Potassium — Group I reactivity increases going down the group.'},
      {question: 'Name two Group VII halogens and two Group 0 noble gases.', answer: 'Halogens: fluorine, chlorine (or bromine, iodine). Noble gases: helium, neon (or argon).'},
      {question: 'Why do helium balloons stay safe compared to hydrogen balloons?', answer: 'Helium is a noble gas with a full outer shell, so it is completely non-flammable and unreactive.'},
    ],
  },
  {
    id: 'jss2-chemistry-t1-s5',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 6,
    title: 'Valency & Formula Writing',
    summary: 'Combining power (valency) of common ions & radicals (OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻, NH₄⁺), and the swap-and-drop criss-cross formula rule.',
    readMinutes: 13,
    notes: [
      '**Valency** = combining power (number of electrons **lost, gained, or shared** to become stable).',
      '**Swap-and-Drop (Criss-Cross)**: swap numerical valencies to subscripts, then **simplify ratio** (**Mg²⁺ + O²⁻ → MgO**, NOT Mg₂O₂!).',
      'Wrap **polyatomic radicals** in **brackets** whenever subscript ≥ 2 (**Ca(OH)₂**, NOT CaOH₂!).',
    ],
    introduction:
      'Why is table salt **NaCl**, magnesium chloride **MgCl₂**, and aluminium oxide **Al₂O₃**? Every element holds a fixed number of "bonding hands" called **valency** — swap the numbers and you write ANY chemical formula flawlessly in 3 seconds!',
    definitions: [
      {term: 'Valency', meaning: 'Number of electrons an atom **loses, gains, or shares** during chemical bonding.'},
      {term: 'Radical (Polyatomic Ion)', meaning: 'Tight group of atoms carrying a **shared electric charge** acting as one unit (**SO₄²⁻, CO₃²⁻, NO₃⁻, OH⁻, NH₄⁺**).'},
      {term: 'Chemical Formula', meaning: 'Symbolic shorthand showing exact **element ratios** in one unit of a compound.'},
    ],
    formulas: [
      {label: 'Criss-Cross Rule', expression: 'A^(m+)   +   B^(n-)   --->   A_n B_m   (simplify if possible!)', notes: 'Drop the **+ / − signs** and NEVER write subscript **`1`**!'},
    ],
    sections: [
      {
        heading: 'Brackets Around Radicals Are Mandatory!',
        paragraphs: [
          'For **Magnesium nitrate**: Mg = **2**, NO₃ = **1**. Swap → **Mg(NO₃)₂**! Without brackets, `MgNO₃₂` would falsely mean 32 oxygens!',
        ],
      },
      {
        heading: 'Reading Valency Directly From Groups',
        paragraphs: [
          'Groups **I, II, III** → valency **1, 2, 3**. Group **IV** → **4**. Groups **V, VI, VII** → **8 − Group** (**3, 2, 1**!). Group **0** → **0**!',
        ],
      },
    ],
    typesList: [
      {name: 'Valency 1 Ions', description: 'Na⁺, K⁺, H⁺, Ag⁺, NH₄⁺ | Cl⁻, Br⁻, OH⁻, NO₃⁻.', example: 'NaCl, KNO₃, NH₄Cl.'},
      {name: 'Valency 2 Ions', description: 'Mg²⁺, Ca²⁺, Zn²⁺, Fe²⁺, Cu²⁺ | O²⁻, SO₄²⁻, CO₃²⁻.', example: 'CaCO₃, MgSO₄, CuO.'},
      {name: 'Valency 3 Ions', description: 'Al³⁺, Fe³⁺ | N³⁻.', example: 'Al₂O₃, FeCl₃.'},
    ],
    characteristics: [
      'Sum of **positive charges + negative charges = 0** in every neutral compound.',
      'Simplify common factors (**Ca₂O₂ → CaO**; **Mg₂(SO₄)₂ → MgSO₄**).',
      'Always write the **metal/cation FIRST**, non-metal/anion **SECOND**.',
    ],
    advantages: [
      'Lets you write hundreds of accurate salt, oxide, acid, and base formulas from memory.',
    ],
    disadvantages: [
      'Dropping brackets around radicals or leaving unsimplified `Mg₂O₂` loses marks immediately.',
    ],
    table: {
      title: 'Essential Valency Cheat-Sheet',
      headers: ['Valency', 'Cations (+)', 'Anions (−)'],
      rows: [
        ['1', 'Na⁺, K⁺, H⁺, NH₄⁺', 'Cl⁻, OH⁻, NO₃⁻'],
        ['2', 'Mg²⁺, Ca²⁺, Cu²⁺, Zn²⁺, Fe²⁺', 'O²⁻, S²⁻, SO₄²⁻, CO₃²⁻'],
        ['3', 'Al³⁺, Fe³⁺', 'N³⁻, PO₄³⁻'],
      ],
    },
    diagram: {
      title: 'Criss-Cross Swap for Aluminium Oxide',
      ascii:
        '     Al³⁺        O²⁻          (swap digits, drop signs)\n' +
        '        \\       /\n' +
        '         \\     /\n' +
        '          X   X\n' +
        '         /     \\\n' +
        '       Al₂      O₃   ===>   Al₂O₃  ✓  (2×+3 + 3×-2 = 0)',
      description: 'Crossing diagonal arrows swapping aluminium valency 3 and oxygen valency 2 to form Al₂O₃.',
    },
    workedExamples: [
      {
        problem: 'Write the chemical formula for (a) Calcium hydroxide, (b) Iron(III) sulphate.',
        steps: [
          '(a) Ca²⁺ (2) and OH⁻ (1) → swap → Ca(OH)₂ (brackets around OH!).',
          '(b) Fe³⁺ (3) and SO₄²⁻ (2) → swap → Fe₂(SO₄)₃ (brackets around SO₄!).',
        ],
        answer: '(a) **Ca(OH)₂**; (b) **Fe₂(SO₄)₃**.',
      },
    ],
    keyPoints: [
      '**Criss-cross valencies**, drop signs, simplify ratios, **omit `1`**.',
      'Wrap **radicals** in **brackets** when subscript ≥ 2 (**Ca(OH)₂**).',
      'Total charge in neutral formula **always equals zero**.',
      'Memorise **OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻, NH₄⁺**.',
    ],
    topicSummary: 'Chemical formulas follow valency (combining power) through the criss-cross swap rule, bracketed polyatomic radicals, and ratio simplification so charges balance to zero.',
    practiceQuestions: [
      {question: 'Write the formula for sodium oxide (Na⁺, O²⁻).', answer: 'Na₂O.'},
      {question: 'Write the formula for magnesium hydroxide (Mg²⁺, OH⁻).', answer: 'Mg(OH)₂.'},
      {question: 'Write the formula for aluminium chloride (Al³⁺, Cl⁻).', answer: 'AlCl₃.'},
      {question: 'Write the formula for calcium carbonate (Ca²⁺, CO₃²⁻).', answer: 'CaCO₃ (simplified from Ca₂(CO₃)₂).'},
      {question: 'Write the formula for ammonium sulphate (NH₄⁺, SO₄²⁻).', answer: '(NH₄)₂SO₄.'},
      {question: 'Why is the formula of calcium hydroxide NOT CaOH₂?', answer: 'Without brackets, the 2 applies only to hydrogen (H) instead of the entire hydroxide radical (OH).'},
    ],
  },
  {
    id: 'jss2-chemistry-t1-s6',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 7,
    title: 'Word & Balanced Symbol Equations',
    summary: 'Translating word reactions into formulas, balancing ONLY with front coefficients (never changing subscripts!), and adding state symbols (s, l, g, aq).',
    readMinutes: 13,
    notes: [
      '**Reactants** (left) **→** **Products** (right).',
      '**GOLDEN RULE**: Balance equations by placing **big coefficients IN FRONT** — **NEVER change tiny subscripts inside formulas!**',
      'Diatomic elements (**HOFBrINCl**): **H₂, O₂, F₂, Br₂, I₂, N₂, Cl₂** always appear in pairs when free!',
    ],
    introduction:
      'Atoms can neither be created out of thin air nor vanish during reactions! A **balanced chemical equation** is Chemistry’s accounting ledger: every single atom entering on the left **must exit intact on the right**!',
    definitions: [
      {term: 'Reactants & Products', meaning: '**Reactants** = starting substances (left of `→`); **Products** = new substances formed (right).'},
      {term: 'Coefficient', meaning: 'Large whole number written **in front** of a formula multiplying every atom inside it.'},
      {term: 'State Symbols', meaning: '**(s)** solid, **(l)** liquid, **(g)** gas, **(aq)** dissolved in water (aqueous).'},
    ],
    formulas: [
      {label: 'Classic Diatomic Set', expression: 'H₂,  O₂,  N₂,  F₂,  Cl₂,  Br₂,  I₂', notes: 'Mnemonic: **I Have No Bright Or Clever Friends** (write `₂` whenever uncombined!).'},
    ],
    sections: [
      {
        heading: 'Four-Step Balancing Strategy',
        paragraphs: [
          '1. Write correct **formulas** first (**never touch subscripts again!**). 2. Count atoms of each element on **LHS vs RHS**. 3. Adjust **big front coefficients** (leave **H and O** till last!). 4. Recount both sides to confirm exact match!',
        ],
      },
      {
        heading: 'Why Changing H₂O to H₂O₂ Is Strictly Forbidden',
        paragraphs: [
          '**H₂O** is harmless drinking water; **H₂O₂** is corrosive hydrogen peroxide bleach! Changing subscripts changes the actual substance!',
        ],
      },
    ],
    typesList: [
      {name: 'Word Equation', description: 'Names only, clear arrow.', example: 'Hydrogen + Oxygen → Water.'},
      {name: 'Unbalanced Skeleton', description: 'Right formulas, unequal atom counts.', example: 'H₂ + O₂ → H₂O (O unequal!).'},
      {name: 'Balanced Symbol Equation', description: 'Equal atom counts + state symbols.', example: '2H₂(g) + O₂(g) → 2H₂O(l).'},
    ],
    characteristics: [
      'Always use **smallest whole-number coefficients**.',
      'Coefficient `2` in `2MgO` means **2 Mg AND 2 O**.',
      'Keep polyatomic radicals (**SO₄, NO₃**) grouped together if unchanged on both sides!',
    ],
    advantages: [
      'Tells chemists exact reacting masses, volumes, and products cleanly worldwide.',
    ],
    disadvantages: [
      'Forgetting diatomic `₂` on O₂/H₂/Cl₂ makes balancing impossible.',
    ],
    table: {
      title: 'Common Balanced Symbol Equations',
      headers: ['Reaction', 'Balanced Equation'],
      rows: [
        ['Magnesium burning in O₂', '2Mg(s) + O₂(g) → 2MgO(s)'],
        ['Hydrogen + Oxygen → Water', '2H₂(g) + O₂(g) → 2H₂O(l)'],
        ['Zinc + Hydrochloric acid', 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)'],
        ['Sodium + Water', '2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)'],
      ],
    },
    diagram: {
      title: 'Atom Count Ledger: 2H₂ + O₂ -> 2H₂O',
      ascii:
        '   LHS (Reactants)         RHS (Products)\n' +
        '   H: 2 × 2 = 4            H: 2 × 2 = 4   ✓\n' +
        '   O: 1 × 2 = 2            O: 2 × 1 = 2   ✓\n' +
        '   [ Balanced! Zero atoms created or destroyed! ]',
      description: 'Two-column atom inventory verifying identical H and O counts across reactants and products.',
    },
    workedExamples: [
      {
        problem: 'Balance: Fe + O₂ → Fe₂O₃.',
        steps: [
          'Oxygen has 2 on left, 3 on right → LCM = 6! Put **3** before O₂ and **2** before Fe₂O₃.',
          'Now RHS has 2 × 2 = 4 Fe atoms → put **4** before Fe.',
          'Recount: LHS 4Fe, 6O; RHS 4Fe, 6O ✓.',
        ],
        answer: '**4Fe + 3O₂ → 2Fe₂O₃**.',
      },
    ],
    keyPoints: [
      'Only adjust **front coefficients** — **never alter subscripts**!',
      'Remember 7 diatomics: **H₂, O₂, N₂, F₂, Cl₂, Br₂, I₂**.',
      'State symbols: **(s), (l), (g), (aq)**.',
      'Balance **metals/non-metals first**, **H and O last**.',
    ],
    topicSummary: 'Balanced symbol equations obey atom conservation by pairing exact chemical formulas and state symbols with front coefficients — never altering subscripts inside molecules.',
    practiceQuestions: [
      {question: 'Write the four state symbols and their meanings.', answer: '(s) solid, (l) liquid, (g) gas, (aq) aqueous/dissolved in water.'},
      {question: 'Balance: Na + Cl₂ → NaCl.', answer: '2Na + Cl₂ → 2NaCl.'},
      {question: 'Balance: N₂ + H₂ → NH₃.', answer: 'N₂ + 3H₂ → 2NH₃.'},
      {question: 'Balance: Mg + HCl → MgCl₂ + H₂.', answer: 'Mg + 2HCl → MgCl₂ + H₂.'},
      {question: 'Balance: CaCO₃ → CaO + CO₂.', answer: 'Already balanced (1 Ca, 1 C, 3 O on each side).'},
      {question: 'Why must you NEVER change H₂O to H₂O₂ when balancing?', answer: 'Changing subscripts turns water into a completely different chemical compound (hydrogen peroxide).'},
    ],
  },
  {
    id: 'jss2-chemistry-t1-s7',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 8,
    title: 'Law of Conservation of Mass',
    summary: 'Understanding Lavoisier’s law (mass before = mass after), closed vs open flask experiments, why burning wood seems lighter or rusting heavier.',
    readMinutes: 11,
    notes: [
      '**Law of Conservation of Mass**: Matter can **neither be created nor destroyed** in a chemical reaction — **Total Mass of Reactants = Total Mass of Products**!',
      'If mass **seems to drop**, a **GAS escaped** (open flask — e.g. CO₂, H₂O steam)!',
      'If mass **seems to rise**, a **GAS entered from air** (e.g. **O₂** joining burning magnesium or rusting iron)!',
    ],
    introduction:
      'Burn a 10 kg bundle of firewood and only **0.5 kg of ash** stays behind — did 9.5 kg vanish into nothingness? **NO!** If you trapped every puff of invisible CO₂ and steam inside a sealed glass jar, the scale would STILL read **exactly 10.0 kg**!',
    definitions: [
      {term: 'Law of Conservation of Mass', meaning: 'Total mass of substances **before** a chemical reaction **equals** total mass **after** (in a closed system).'},
      {term: 'Closed System', meaning: 'Sealed vessel allowing **no gas or matter to enter or escape**.'},
      {term: 'Open System', meaning: 'Uncovered beaker/crucible where gases **escape out** or oxygen **enters from air**.'},
    ],
    formulas: [
      {label: 'Mass Balance Equation', expression: 'Mass(Reactants)  =  Mass(Products)', notes: 'Missing mass? Simply **subtract** known mass from total mass!'},
    ],
    sections: [
      {
        heading: 'Explaining Two Classic Exam Apparent-Change Puzzles',
        paragraphs: [
          '1. **Limestone + acid in open flask**: mass **DECREASES** because **CO₂ gas bubbles out** into the room. 2. **Burning magnesium ribbon in open air**: white ash weighs **MORE** than ribbon because magnesium combined chemically with **oxygen gas (O₂) from air**!',
        ],
      },
      {
        heading: 'Proof Inside a Sealed Conical Flask',
        paragraphs: [
          'Weigh a corked flask holding a test tube of sodium carbonate standing upright in dilute acid (**no mixing yet**). Tilt to mix — fizzing CO₂ builds up yet **cannot escape**. Re-weigh: **exact identical reading!**',
        ],
      },
    ],
    typesList: [
      {name: 'Closed-Flask Reaction', description: 'Zero mass change on digital balance.', example: 'Precipitation (BaCl₂ + Na₂SO₄).'},
      {name: 'Open Flask (Gas Lost)', description: 'Balance drops by mass of escaped gas.', example: 'CaCO₃ + HCl → CO₂ escapes.'},
      {name: 'Open Dish (Gas Gained)', description: 'Balance rises by mass of added O₂.', example: '2Mg + O₂ → 2MgO.'},
    ],
    characteristics: [
      'Atoms are merely **rearranged**, never destroyed.',
      'Balances chemical equations directly!',
      'Always test whether a **gas escaped or joined** when mass appears to shift.',
    ],
    advantages: [
      'Lets chemists predict exact missing masses of products or reactants without weighing gases.',
    ],
    disadvantages: [
      'Forgetting atmospheric oxygen makes burning reactions look like magic mass creation.',
    ],
    table: {
      title: 'Explaining Apparent Mass Changes in Open Systems',
      headers: ['Experiment (Open)', 'Scale Reading', 'Scientific Explanation'],
      rows: [
        ['Burning firewood in air', 'Looks lighter (ash only)', 'CO₂ & water vapour escaped into air'],
        ['Magnesium burning in crucible', 'Gets heavier', 'Added mass of **O₂** pulled from air'],
        ['Acid + marble chips (open)', 'Gets lighter', '**CO₂ gas** bubbles out of flask'],
        ['Precipitation in corked flask', 'Unchanged (exact!)', 'No gas enters or escapes'],
      ],
    },
    diagram: {
      title: 'Closed System Balance Verification',
      ascii:
        '   BEFORE (sealed):               AFTER (mixed, sealed):\n' +
        '     [ Corked Flask ]               [ Corked Flask ]\n' +
        '     [ 24.0 g + 26.0 g ]            [ New products + gas ]\n' +
        '      ===== 120.0 g =====            ===== 120.0 g =====  ✓',
      description: 'Before-and-after sealed flask resting on digital balances displaying an identical 120.0 g reading.',
    },
    workedExamples: [
      {
        problem: 'When 50 g of CaCO₃ is heated completely, it leaves 28 g of solid CaO. What mass of CO₂ gas escaped?',
        steps: [
          'Mass(CaCO₃) = Mass(CaO) + Mass(CO₂).',
          '50 g = 28 g + Mass(CO₂).',
          'Mass(CO₂) = 50 − 28 = 22 g.',
        ],
        answer: '**22 g** of CO₂ escaped.',
      },
      {
        problem: '24 g of magnesium burns completely in oxygen to form 40 g of MgO. What mass of oxygen reacted?',
        steps: [
          'Mass(O₂) = Mass(MgO) − Mass(Mg) = 40 − 24 = 16 g.',
        ],
        answer: '**16 g** of oxygen combined.',
      },
    ],
    keyPoints: [
      '**Total mass of reactants = total mass of products**.',
      'Apparent **loss** in open system → **gas escaped**.',
      'Apparent **gain** in open system → **gas (O₂) entered from air**.',
      'Always test inside a **sealed closed flask** for exact balance proof.',
    ],
    topicSummary: 'The Law of Conservation of Mass states matter is neither created nor destroyed in chemical reactions — apparent gains or losses in open dishes are always caused by gases entering from or escaping into the air.',
    practiceQuestions: [
      {question: 'State the Law of Conservation of Mass.', answer: 'Matter can neither be created nor destroyed during a chemical reaction; total mass of reactants equals total mass of products.'},
      {question: 'Why does burning wood appear to weigh far less after turning to ash?', answer: 'Most mass escaped into the air as invisible gases (carbon dioxide and water vapour).'},
      {question: 'Why does heated magnesium ribbon weigh MORE after burning in open air?', answer: 'It chemically combines with oxygen gas from the air to form heavier magnesium oxide.'},
      {question: '10 g of reactant A combines completely with 14 g of B. Find mass of product AB.', answer: '10 + 14 = 24 g.'},
      {question: 'Heating 100 g of CaCO₃ gives 56 g of CaO. What mass of CO₂ is released?', answer: '100 − 56 = 44 g.'},
      {question: 'Why is a cork/stopper needed when demonstrating mass conservation with gas-producing reactions?', answer: 'To create a closed system preventing the product gas from escaping into the surrounding air.'},
    ],
  },
];
