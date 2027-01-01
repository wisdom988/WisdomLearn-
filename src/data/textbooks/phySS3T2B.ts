import type {LessonTopic} from '../../types';

export const PHY_SS3_T2B_TOPICS: LessonTopic[] = [
  {
    "id": "ss3-physics-t2-s2",
    "classLevel": "SS3",
    "term": "Second Term",
    "subject": "physics",
    "order": 13,
    "title": "X-Rays, Line Spectra & Energy Levels",
    "summary": "Continuous vs characteristic X-ray spectra, Duane–Hunt cutoff, hydrogen energy-level transitions (Lyman, Balmer, Paschen), emission vs absorption spectra, and ionization energy.",
    "readMinutes": 19,
    "notes": [],
    "introduction": "Every element stamps a unique optical barcode onto light—discrete bright or dark spectral lines caused by electrons jumping between quantized energy levels. The same quantum architecture explains both optical spectra (like hydrogen’s glowing red-blue Balmer lines) and sharp characteristic spikes superimposed on a continuous X-ray tube spectrum. In this chapter we analyze X-ray spectra, calculate photon energies and wavelengths from energy-level diagrams, distinguish emission from absorption spectra, and compute ionization energies.",
    "definitions": [
      {
        "term": "Line Emission Spectrum",
        "meaning": "A series of sharp, isolated bright lines of specific wavelengths emitted by a low-pressure glowing gas or vapour when excited electrons fall to lower energy levels."
      },
      {
        "term": "Line Absorption Spectrum",
        "meaning": "A continuous bright spectrum crossed by dark lines at the exact wavelengths absorbed by a cooler gas placed between a white-light source and a spectroscope."
      },
      {
        "term": "Continuous Spectrum",
        "meaning": "An unbroken band of all visible wavelengths (rainbow) emitted by incandescent solids, liquids, or dense gases at high pressure."
      },
      {
        "term": "Characteristic X-Ray Peaks",
        "meaning": "Sharp high-intensity lines (Kα, Kβ) superimposed on the continuous X-ray background, produced when outer-shell electrons drop to fill vacancies knocked out of inner K or L shells of the target atom."
      },
      {
        "term": "Excitation Energy",
        "meaning": "The minimum energy required to raise an electron from the ground state to a specified higher bound energy level inside an atom."
      },
      {
        "term": "Ionization Energy",
        "meaning": "The minimum energy needed to remove an electron completely from the ground state of an isolated atom to infinity (E = 0 eV); 13.6 eV for hydrogen."
      },
      {
        "term": "Continuous X-Ray Cutoff (Duane–Hunt Limit)",
        "meaning": "The shortest wavelength λ_min produced in an X-ray tube, shifting to shorter values solely as accelerating voltage V increases."
      }
    ],
    "formulas": [
      {
        "label": "Photon Transition Between Energy Levels",
        "expression": "ΔE = |E_upper − E_lower| = hf = hc / λ",
        "notes": "ΔE in J when using h = 6.63 × 10⁻³⁴ J s; 1 eV = 1.60 × 10⁻¹⁹ J."
      },
      {
        "label": "Hydrogen Atom Energy Levels (Bohr)",
        "expression": "E_n = −13.6 / n²  eV   (n = 1, 2, 3, ...)",
        "notes": "n = 1 ground state (−13.6 eV); n = ∞ ionized state (0 eV)."
      },
      {
        "label": "Rydberg Formula for Hydrogen Lines",
        "expression": "1 / λ = R_H (1/n_f² − 1/n_i²)",
        "notes": "R_H = 1.097 × 10⁷ m⁻¹; Lyman (n_f=1, UV), Balmer (n_f=2, visible), Paschen (n_f=3, IR)."
      },
      {
        "label": "Duane–Hunt X-Ray Cutoff Wavelength",
        "expression": "λ_min = hc / (eV)",
        "notes": "Independent of target metal; depends only on tube voltage V."
      }
    ],
    "sections": [
      {
        "heading": "Continuous vs Characteristic X-Ray Spectra",
        "paragraphs": [
          "Plotting X-ray intensity against wavelength reveals two superimposed features. First, a smooth continuous hump (bremsstrahlung) begins abruptly at cutoff wavelength λ_min = hc/(eV); electrons decelerating gradually near nuclei emit photons of many different energies, while the rare electron stopping in a single collision emits λ_min. Second, sharp Kα and Kβ spikes appear at fixed wavelengths unique to the target metal (e.g., tungsten or molybdenum). These spikes arise when a fast beam electron knocks a K-shell (n=1) electron right out of a target atom, and an L-shell (n=2) or M-shell (n=3) electron drops in to fill the hole, emitting an X-ray photon equal to the exact inner-shell energy gap."
        ]
      },
      {
        "heading": "Hydrogen Spectral Series & Energy-Level Diagrams",
        "paragraphs": [
          "In an energy-level diagram, bound energies are drawn negative relative to E = 0 eV (free electron at infinity). Downward arrows represent photon emission (E_i > E_f); upward arrows represent photon absorption (E_f > E_i). For hydrogen, jumps ending at n = 1 emit high-energy ultraviolet photons (Lyman series); jumps ending at n = 2 emit visible lines (Balmer series: red Hα 656 nm, cyan Hβ 486 nm); and jumps ending at n = 3 emit infrared photons (Paschen series). The larger the vertical arrow, the greater ΔE and the shorter the wavelength emitted."
        ]
      },
      {
        "heading": "Spectroscopy & Fraunhofer Dark Lines",
        "paragraphs": [
          "Because no two elements share identical electron energy levels, line spectra function as unmistakable atomic fingerprints. Astronomers analyze dark absorption lines (Fraunhofer lines) in sunlight and starlight to identify hydrogen, helium, sodium, and iron millions of light-years away. Sodium vapour lamps emit a bright yellow doublet (589 nm), while neon signs glow bright orange-red from specific upper-level transitions."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Continuous spectrum",
        "description": "hot filament lamp, glowing molten steel"
      },
      {
        "name": "Line emission spectrum",
        "description": "mercury lamp, sodium lamp, hydrogen discharge tube"
      },
      {
        "name": "Line absorption spectrum",
        "description": "solar Fraunhofer lines passing through cooler solar atmosphere"
      },
      {
        "name": "Band spectrum",
        "description": "vibrating/rotating gas molecules such as N₂ or CO₂"
      },
      {
        "name": "Lyman series",
        "description": "UV, n_f = 1 — , Balmer series (visible, n_f = 2), Paschen series (IR, n_f = 3)"
      },
      {
        "name": "Characteristic X-rays",
        "description": "Kα: n=2→1; Kβ: n=3→1 in heavy target atoms"
      }
    ],
    "characteristics": [
      "Characteristic X-ray peak wavelengths depend solely on target element Z, not on tube voltage.",
      "Cutoff wavelength λ_min depends solely on tube voltage V, not on target element Z.",
      "Ground state (n = 1) has the most negative energy; energy levels crowd closer as n increases.",
      "Absorption lines match the exact wavelengths of the element’s own emission lines from the ground state.",
      "Transition n_i → n_f releases energy exactly equal to E_i − E_f; excess energy fails to excite bound levels (except ionization)."
    ],
    "advantages": [
      "Spectroscopy identifies trace elements in chemistry, forensics, and metallurgy rapidly.",
      "Stellar absorption lines reveal star composition, temperature, and Doppler redshift.",
      "Fluorescent tubes convert invisible mercury UV emission lines into bright visible room light.",
      "Characteristic X-rays enable precise X-ray fluorescence (XRF) elemental testing of ores and alloys."
    ],
    "disadvantages": [
      "High-resolution spectroscopes and diffraction gratings require careful alignment and dark rooms.",
      "Spectral lines broaden under high gas pressure or intense magnetic fields (Zeeman effect).",
      "K-shell excitation demands very high X-ray tube voltages (tens of kV) for heavy elements.",
      "Spectral overlap in complex transition metals requires computer-aided peak matching."
    ],
    "table": {
      "title": "X-Rays, Line Spectra & Energy Levels — Key Comparison",
      "headers": [
        "Hydrogen Series",
        "Final Level (n_f)",
        "Starting Levels (n_i)",
        "Spectral Region",
        "Photon Energy Range"
      ],
      "rows": [
        [
          "Lyman",
          "n = 1",
          "2, 3, 4, ..., ∞",
          "Ultraviolet (UV)",
          "10.2 eV – 13.6 eV"
        ],
        [
          "Balmer",
          "n = 2",
          "3, 4, 5, ..., ∞",
          "Visible (Hα–Hδ)",
          "1.89 eV – 3.40 eV"
        ],
        [
          "Paschen",
          "n = 3",
          "4, 5, 6, ..., ∞",
          "Infrared (IR)",
          "0.66 eV – 1.51 eV"
        ],
        [
          "Brackett",
          "n = 4",
          "5, 6, 7, ..., ∞",
          "Far Infrared",
          "0.31 eV – 0.85 eV"
        ]
      ]
    },
    "diagram": {
      "title": "X-Ray Tube Spectrum (Continuous Bremsstrahlung + Kα, Kβ Peaks)",
      "ascii": "Intensity\n    ^            | Kα (L->K)\n    |            |\n    |            |   | Kβ (M->K)\n    |          __|   |\n    |         /  |___|__\n    |        /          \\___\n    |       /               \\_____\n    +------+------------------------> Wavelength λ\n         λ_min = hc/(eV)  (cutoff set by V)",
      "description": "A typical X-ray tube spectrum showing the smooth continuous bremsstrahlung background rising steeply from cutoff λ_min = hc/(eV), topped by sharp characteristic Kα and Kβ peaks fixed by the target metal."
    },
    "workedExamples": [
      {
        "problem": "Balmer Red Line (Hα) Photon Energy & Wavelength: In hydrogen, an electron drops from n = 3 (E₃ = −1.51 eV) to n = 2 (E₂ = −3.40 eV). Calculate the energy (in eV and J) and wavelength of the emitted photon.",
        "steps": [
          "Energy difference: ΔE = E₃ − E₂ = −1.51 − (−3.40) = 1.89 eV.",
          "Convert to joules: ΔE = 1.89 × 1.60 × 10⁻¹⁹ = 3.024 × 10⁻¹⁹ J.",
          "Wavelength: λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.0 × 10⁸) / (3.024 × 10⁻¹⁹) = 6.58 × 10⁻⁷ m = 658 nm (visible red)."
        ],
        "answer": "ΔE = 1.89 eV (3.02 × 10⁻¹⁹ J); λ ≈ 658 nm (red)."
      },
      {
        "problem": "Ionization Energy & Excitation Threshold: An atom has energy levels E₁ = −10.4 eV, E₂ = −5.5 eV, E₃ = −3.7 eV, and E_∞ = 0 eV. State (a) the first excitation energy, (b) the ionization energy, and (c) whether a 6.0 eV photon is absorbed.",
        "steps": [
          "(a) First excitation energy (n=1 → n=2): E₂ − E₁ = −5.5 − (−10.4) = 4.9 eV.",
          "(b) Ionization energy (n=1 → ∞): 0 − (−10.4) = 10.4 eV.",
          "(c) Check energy gaps from ground state: 4.9 eV (to E₂) and 6.7 eV (to E₃). A 6.0 eV photon matches neither gap and is below ionization (10.4 eV), so it is NOT absorbed."
        ],
        "answer": "(a) 4.9 eV; (b) 10.4 eV; (c) Not absorbed (no matching energy gap)."
      },
      {
        "problem": "Characteristic X-Ray Kα Photon Wavelength: In a tungsten target, the K-shell energy is −69.5 keV and the L-shell energy is −10.2 keV. Calculate the wavelength of the emitted Kα X-ray photon.",
        "steps": [
          "ΔE = −10.2 − (−69.5) = 59.3 keV = 59,300 eV.",
          "Convert to joules: ΔE = 59,300 × 1.60 × 10⁻¹⁹ = 9.488 × 10⁻¹⁵ J.",
          "λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.0 × 10⁸) / (9.488 × 10⁻¹⁵) ≈ 2.10 × 10⁻¹¹ m (0.0210 nm)."
        ],
        "answer": "λ(Kα) ≈ 2.10 × 10⁻¹¹ m."
      }
    ],
    "keyPoints": [
      "Line emission spectra come from excited electrons falling to lower energy levels; absorption spectra arise when cooler gas absorbs those exact wavelengths.",
      "Continuous X-rays come from electron braking (bremsstrahlung) and start at λ_min = hc/(eV).",
      "Characteristic X-ray peaks (Kα, Kβ) identify the target element; λ_min depends only on accelerating voltage.",
      "For hydrogen: E_n = −13.6/n² eV; Lyman (UV, n_f=1), Balmer (visible, n_f=2), Paschen (IR, n_f=3).",
      "An atom absorbs a photon only if hf exactly matches an allowed upward level gap, OR if hf ≥ ionization energy."
    ],
    "topicSummary": "Discrete atomic energy levels generate unique emission and absorption line spectra as electrons jump between quantized states (ΔE = hf = hc/λ). Inside X-ray tubes, sudden braking creates a continuous spectrum cut off at λ_min = hc/(eV), while inner-shell vacancies produce sharp element-specific Kα and Kβ spikes.",
    "practiceQuestions": [
      {
        "question": "1. Distinguish clearly between a continuous spectrum, a line emission spectrum, and a line absorption spectrum.",
        "answer": "A continuous spectrum is an unbroken band of colours from hot solids/dense gases. A line emission spectrum shows isolated bright lines from excited low-pressure gas. A line absorption spectrum shows dark missing lines inside a continuous spectrum caused by a cooler gas absorbing specific wavelengths."
      },
      {
        "question": "2. If the voltage on an X-ray tube is raised from 40 kV to 80 kV while keeping the same tungsten target, what happens to (a) λ_min and (b) the wavelength of the Kα line?",
        "answer": "(a) λ_min halves (since λ_min ∝ 1/V). (b) The Kα wavelength stays completely unchanged because it depends only on the target element’s inner-shell energy gap."
      },
      {
        "question": "3. Why are electron energy levels labelled with negative values such as −13.6 eV?",
        "answer": "Because the zero-energy reference is a free electron at rest completely outside the atom (n = ∞). Bound electrons require positive energy input to pull them free, so their bound energies lie below zero."
      },
      {
        "question": "4. Find the shortest wavelength (series limit) of the hydrogen Lyman series (E₁ = −13.6 eV to E_∞ = 0).",
        "answer": "ΔE = 13.6 eV = 2.176×10⁻¹⁸ J. λ = hc/ΔE = (6.63×10⁻³⁴ × 3.0×10⁸) / 2.176×10⁻¹⁸ ≈ 9.14 × 10⁻⁸ m (91.4 nm, ultraviolet)."
      },
      {
        "question": "5. An electron falls from −2.1 eV to −5.6 eV inside a mercury atom. What is the frequency of the emitted photon?",
        "answer": "ΔE = 3.5 eV = 5.60×10⁻¹⁹ J. f = ΔE/h = 5.60×10⁻¹⁹ / 6.63×10⁻³⁴ ≈ 8.45 × 10¹⁴ Hz (ultraviolet)."
      },
      {
        "question": "6. How do astronomers know the Sun’s outer atmosphere contains sodium and hydrogen?",
        "answer": "Dark Fraunhofer absorption lines in the Sun’s continuous spectrum match the exact laboratory emission wavelengths of sodium and hydrogen atoms."
      }
    ]
  },
  {
    "id": "ss3-physics-t2-s3",
    "classLevel": "SS3",
    "term": "Second Term",
    "subject": "physics",
    "order": 14,
    "title": "Radioactivity, Half-Life & Binding Energy",
    "summary": "Exponential radioactive decay law, decay constant and half-life, activity in becquerels, carbon-14 dating, mass defect, Einstein’s E = Δmc², and binding energy per nucleon.",
    "readMinutes": 21,
    "notes": [],
    "introduction": "While individual radioactive decays occur purely by chance, large populations of unstable nuclei obey an exact exponential decay law governed by the half-life T½. Equally astonishing is Einstein’s mass–energy equivalence, E = Δmc²: when protons and neutrons bind into a nucleus, a tiny fraction of mass vanishes and emerges as immense nuclear binding energy. This chapter develops the mathematics of half-life, decay constants, activity, radiocarbon dating, mass defect, and binding energy in MeV.",
    "definitions": [
      {
        "term": "Half-Life (T½)",
        "meaning": "The average time required for half of the undecayed radioactive nuclei (or half of the count rate/activity) in a given sample to disintegrate."
      },
      {
        "term": "Decay Constant (λ)",
        "meaning": "The fractional probability per unit time that an individual unstable nucleus will decay; measured in s⁻¹ (or day⁻¹, year⁻¹), with λ = ln 2 / T½ ≈ 0.693 / T½."
      },
      {
        "term": "Activity (A)",
        "meaning": "The number of nuclear disintegrations occurring per second in a radioactive sample (A = λN), measured in becquerels (1 Bq = 1 decay s⁻¹)."
      },
      {
        "term": "Mass Defect (Δm)",
        "meaning": "The difference between the combined mass of a nucleus’s separate free protons and neutrons and the actual measured mass of the bound nucleus."
      },
      {
        "term": "Nuclear Binding Energy (BE)",
        "meaning": "The minimum energy required to break an entire nucleus apart into separate free protons and neutrons, equal to Δm c²."
      },
      {
        "term": "Unified Atomic Mass Unit (u)",
        "meaning": "One-twelfth the mass of a neutral carbon-12 atom: 1 u = 1.66 × 10⁻²⁷ kg, whose mass–energy equivalent is 931.5 MeV."
      },
      {
        "term": "Binding Energy per Nucleon",
        "meaning": "The total nuclear binding energy divided by the mass number A (BE/A); a measure of nuclear stability peaking near iron-56 (~8.8 MeV/nucleon)."
      }
    ],
    "formulas": [
      {
        "label": "Half-Life Fraction Remaining",
        "expression": "N / N₀ = A / A₀ = (½)ⁿ,   where n = t / T½",
        "notes": "Use directly whenever elapsed time t is a neat multiple of T½."
      },
      {
        "label": "Exponential Decay Law & Activity",
        "expression": "N(t) = N₀ e⁻ˡᵗ,   A(t) = A₀ e⁻ˡᵗ = λN",
        "notes": "Exact for any elapsed time t; λ = 0.693 / T½."
      },
      {
        "label": "Decay Constant – Half-Life Relation",
        "expression": "λ T½ = ln 2 ≈ 0.693",
        "notes": "Keep λ and T½ in matching reciprocal time units (e.g., s⁻¹ and s)."
      },
      {
        "label": "Einstein Mass–Energy & Atomic Mass Conversion",
        "expression": "E = Δm c²,   1 u ≡ 931.5 MeV   (1 MeV = 1.60 × 10⁻¹³ J)",
        "notes": "Speed of light c = 3.0 × 10⁸ m s⁻¹; Δm in kg (or u × 931.5 for MeV)."
      }
    ],
    "sections": [
      {
        "heading": "Exponential Decay Law, Activity & Radiocarbon Dating",
        "paragraphs": [
          "Because each unstable nucleus decays independently at random, the rate of decay (−dN/dt) is strictly proportional to the number of undecayed nuclei N remaining. Integrating yields the smooth exponential curve N = N₀ e⁻ˡᵗ, which falls to N₀/2 after 1 T½, N₀/4 after 2 T½, N₀/8 after 3 T½, and so on—never abruptly hitting zero. Always subtract background count rate before applying half-life ratios to GM-tube readings! Living organisms absorb carbon-14 alongside carbon-12 continuously, keeping their ¹⁴C ratio steady; once they die, ¹⁴C decays with T½ = 5,730 years, letting archaeologists date ancient bones, wood, and scrolls accurately."
        ]
      },
      {
        "heading": "Mass Defect & Binding Energy Curve",
        "paragraphs": [
          "Measuring masses precisely with a mass spectrometer reveals a surprising deficit: every stable nucleus weighs slightly less than the sum of its separate protons and neutrons. That missing mass (Δm) was radiated away as binding energy (E = Δmc²) when the nucleus formed. Plotting binding energy per nucleon (BE/A) against mass number A rises steeply for light nuclei, peaks broadly around iron-56 and nickel-62 (~8.8 MeV/nucleon, the most stable nuclei), and slopes gently down toward uranium-238 (~7.6 MeV/nucleon). Both fusing light nuclei (left side climbing up) AND splitting heavy nuclei (right side climbing up) move products toward higher BE/A, liberating huge net energy."
        ]
      },
      {
        "heading": "Selecting Radioisotopes by Half-Life",
        "paragraphs": [
          "Real applications match isotope half-life precisely to the task. Medical tracers like technetium-99m (T½ = 6 hours) remain active long enough for hospital scans but decay harmlessly within days. Smoke-detector americium-241 (T½ = 432 years) gives steady alpha ionization for decades without replacement. Industrial thickness gauges use strontium-90 (28.8 years), whereas geological dating of billion-year-old rocks relies on uranium-238 (4.5 × 10⁹ years)."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Short half-life tracers",
        "description": "e.g., Tc-99m, 6 h — medical imaging"
      },
      {
        "name": "Medium half-life sources",
        "description": "e.g., Co-60, 5.3 y — radiotherapy; Sr-90, 29 y — industry"
      },
      {
        "name": "Archaeological dating isotope",
        "description": "C-14, T½ = 5,730 y"
      },
      {
        "name": "Geological dating isotope",
        "description": "U-238, T½ = 4.5 × 10⁹ y"
      },
      {
        "name": "Exothermic nuclear reactions",
        "description": "fission of heavy nuclei (A > 60) & fusion of light nuclei (A < 56)"
      }
    ],
    "characteristics": [
      "Half-life is a fixed nuclear constant unaffected by heating, pressure, or chemical state.",
      "Background count rate must always be subtracted from measured GM-tube counts before computing T½.",
      "A steep decay constant λ corresponds to a short half-life and high initial activity.",
      "Fe-56 sits near the maximum of the BE/A curve, making it exceptionally stable.",
      "Even 1 kg of mass converted totally to energy yields 9.0 × 10¹⁶ J (enough to power a city for weeks)."
    ],
    "advantages": [
      "Exact decay math enables reliable dating of archaeological and geological specimens.",
      "Mass–energy calculations predict exact reactor thermal outputs and fusion yields.",
      "Short-lived medical isotopes minimize long-term radiation dose inside patients.",
      "Nuclear fuel energy density (~8×10⁷ MJ/kg) dwarfs chemical coal (~30 MJ/kg)."
    ],
    "disadvantages": [
      "Very long-lived fission wastes (e.g., Pu-239, T½ = 24,100 y) demand secure geological isolation.",
      "Statistical fluctuations cause error in low-count GM-tube half-life experiments.",
      "Carbon-14 dating becomes unreliable beyond ~50,000 years as remaining ¹⁴C drops too low.",
      "Mass defects are tiny (<1%), requiring ultra-precise 5–6 significant-figure atomic masses."
    ],
    "table": {
      "title": "Radioactivity, Half-Life & Binding Energy — Key Comparison",
      "headers": [
        "Number of Half-Lives (n)",
        "Elapsed Time",
        "Fraction Undecayed (N/N₀)",
        "Fraction Decayed",
        "Example (N₀ = 800 Bq)"
      ],
      "rows": [
        [
          "0",
          "0",
          "1 (100%)",
          "0 (0%)",
          "800 Bq"
        ],
        [
          "1",
          "1 T½",
          "1/2 (50%)",
          "1/2 (50%)",
          "400 Bq"
        ],
        [
          "2",
          "2 T½",
          "1/4 (25%)",
          "3/4 (75%)",
          "200 Bq"
        ],
        [
          "3",
          "3 T½",
          "1/8 (12.5%)",
          "7/8 (87.5%)",
          "100 Bq"
        ],
        [
          "4",
          "4 T½",
          "1/16 (6.25%)",
          "15/16 (93.75%)",
          "50 Bq"
        ]
      ]
    },
    "diagram": {
      "title": "Exponential Radioactive Decay Curve & Binding Energy per Nucleon",
      "ascii": "Activity A                       BE/A (MeV)\n A0 |*                                  |       ___Fe-56 (~8.8 MeV)\n    | *                                 |     /     \\_____ U-238 (7.6)\nA0/2|---*                               |   /  Fusion      Fission\n    |     *                             |  /  (releases    (releases\nA0/4|-------*                           | /    energy)      energy)\nA0/8|----------*__                      |/ He-4\n    +----+----+----+----> t             +-------------------------> A\n    0   T½   2T½  3T½                     0    56             238",
      "description": "Left: Exponential activity curve halving every T½. Right: Binding energy per nucleon (BE/A) rising to a peak near Fe-56, showing why both fusion of light nuclei and fission of heavy nuclei release net energy."
    },
    "workedExamples": [
      {
        "problem": "Half-Life with Background Count Subtraction: A GM tube placed near a radioactive source reads 260 counts/min initially and 80 counts/min after 24 minutes. If the steady background count is 20 counts/min, determine the source’s half-life and decay constant.",
        "steps": [
          "Subtract background from both readings: A₀ = 260 − 20 = 240 cpm; A = 80 − 20 = 60 cpm.",
          "Ratio remaining: A / A₀ = 60 / 240 = 1/4 = (½)² ⇒ n = 2 half-lives.",
          "Half-life: T½ = t / n = 24 min / 2 = 12 min = 720 s.",
          "Decay constant: λ = 0.693 / T½ = 0.693 / 720 s ≈ 9.63 × 10⁻⁴ s⁻¹."
        ],
        "answer": "T½ = 12 min (720 s); λ ≈ 9.63 × 10⁻⁴ s⁻¹."
      },
      {
        "problem": "Carbon-14 Dating of an Ancient Wooden Artefact: Fresh wood shows a ¹⁴C activity of 16.0 decays min⁻¹ g⁻¹. An ancient wooden mask gives 2.0 decays min⁻¹ g⁻¹. Calculate the age of the mask. (T½ of ¹⁴C = 5,730 years)",
        "steps": [
          "Ratio remaining: A / A₀ = 2.0 / 16.0 = 1/8 = (½)³ ⇒ n = 3 half-lives.",
          "Age t = n × T½ = 3 × 5,730 years = 17,190 years."
        ],
        "answer": "Age ≈ 17,190 years."
      },
      {
        "problem": "Mass Defect & Binding Energy per Nucleon of Helium-4: Calculate the mass defect (in u), total binding energy (in MeV), and binding energy per nucleon of ⁴₂He. Given: m_p = 1.00728 u, m_n = 1.00867 u, actual mass of ⁴₂He nucleus = 4.00151 u (1 u = 931.5 MeV).",
        "steps": [
          "Mass of separate nucleons: 2 m_p + 2 m_n = 2(1.00728) + 2(1.00867) = 2.01456 + 2.01734 = 4.03190 u.",
          "Mass defect: Δm = 4.03190 − 4.00151 = 0.03039 u.",
          "Total binding energy: BE = 0.03039 × 931.5 MeV ≈ 28.31 MeV.",
          "Binding energy per nucleon: BE / A = 28.31 / 4 ≈ 7.08 MeV/nucleon."
        ],
        "answer": "Δm = 0.03039 u; BE ≈ 28.31 MeV; BE/A ≈ 7.08 MeV/nucleon."
      }
    ],
    "keyPoints": [
      "Half-life T½ is constant and linked to decay constant λ by λ = 0.693 / T½.",
      "Always subtract background count rate before applying A/A₀ = (½)ⁿ.",
      "1 Bq = 1 disintegration per second; A = λN.",
      "Mass defect Δm = (Z m_p + N m_n) − M_nucleus; BE = Δm × 931.5 MeV (with Δm in u).",
      "BE/A peaks around Fe-56 (~8.8 MeV/nucleon); moving upward on either side of the curve releases energy."
    ],
    "topicSummary": "Radioactive nuclei obey exponential decay N = N₀e⁻ˡᵗ with half-life T½ = 0.693/λ, enabling exact count-rate tracking and carbon-14 dating. The missing mass defect between free nucleons and bound nuclei equals binding energy E = Δmc² (1 u ≡ 931.5 MeV), peaking near Fe-56.",
    "practiceQuestions": [
      {
        "question": "1. Define half-life and decay constant, and write the equation connecting them.",
        "answer": "Half-life (T½) is the time taken for half of the undecayed radioactive nuclei in a sample to decay. Decay constant (λ) is the probability per unit time that a nucleus will decay. Relation: λ = ln 2 / T½ ≈ 0.693 / T½."
      },
      {
        "question": "2. A sample has a half-life of 8.0 days and initial mass 160 g. What mass remains undecayed after 32 days, and what mass has decayed?",
        "answer": "n = 32 / 8.0 = 4 half-lives. Remaining = 160 × (½)⁴ = 160 / 16 = 10 g. Decayed mass = 160 − 10 = 150 g."
      },
      {
        "question": "3. Why must you subtract background radiation before calculating half-life from a Geiger–Müller counter?",
        "answer": "Background counts come from cosmic rays, radon, and surrounding rocks that do not decay with the sample’s half-life; leaving them in distorts the decay ratio and yields an erroneously long half-life."
      },
      {
        "question": "4. Find the activity (in Bq) of a sample containing 5.0 × 10¹² nuclei whose decay constant is 2.0 × 10⁻⁴ s⁻¹.",
        "answer": "A = λN = (2.0 × 10⁻⁴ s⁻¹)(5.0 × 10¹²) = 1.0 × 10⁹ Bq (1.0 GBq)."
      },
      {
        "question": "5. A nuclear fission reaction shows a total mass loss of 0.215 u. Calculate the energy released in MeV and joules.",
        "answer": "E = 0.215 × 931.5 = 200.3 MeV. In joules: 200.3 × 1.60 × 10⁻¹³ ≈ 3.20 × 10⁻¹¹ J."
      },
      {
        "question": "6. Use the BE/A curve to explain why iron-56 is far more stable than both deuterium (²H) and uranium-235.",
        "answer": "Iron-56 has a binding energy per nucleon near the global maximum (~8.8 MeV/nucleon), meaning far more energy per nucleon is required to pull it apart than either deuterium (~1.1 MeV/nucleon) or U-235 (~7.6 MeV/nucleon)."
      }
    ]
  },
  {
    "id": "ss3-physics-t2-s4",
    "classLevel": "SS3",
    "term": "Second Term",
    "subject": "physics",
    "order": 15,
    "title": "Semiconductors, Diodes & Transistors",
    "summary": "Energy bands, intrinsic vs extrinsic (n-type and p-type) silicon, p-n junction diode forward/reverse bias, NPN/PNP transistors as switches and amplifiers, and basic logic gates.",
    "readMinutes": 20,
    "notes": [],
    "introduction": "Every smartphone, computer processor, solar panel, and LED lamp depends on semiconductors—materials like silicon and germanium whose electrical conductivity sits between copper and glass and can be tuned precisely by doping. Forming junctions between p-type and n-type regions creates diodes (one-way current valves), bipolar transistors (tiny electronic switches and amplifiers), and digital logic gates that power modern computing. In this chapter we build semiconductor physics from energy bands to diodes, transistors, and truth tables.",
    "definitions": [
      {
        "term": "Intrinsic Semiconductor",
        "meaning": "An ultra-pure semiconductor crystal (e.g., pure Si or Ge) in which conduction electrons and holes exist in equal numbers created solely by thermal breaking of covalent bonds."
      },
      {
        "term": "Doping",
        "meaning": "The deliberate addition of tiny controlled traces (~1 in 10⁷ atoms) of impurity atoms to a pure semiconductor to dramatically increase its electrical conductivity."
      },
      {
        "term": "n-Type Semiconductor",
        "meaning": "Silicon or germanium doped with pentavalent donor atoms (P, As, Sb, 5 valence electrons), making free electrons the majority charge carriers and holes the minority carriers."
      },
      {
        "term": "p-Type Semiconductor",
        "meaning": "Silicon or germanium doped with trivalent acceptor atoms (B, Al, Ga, In, 3 valence electrons), making positively charged holes the majority charge carriers."
      },
      {
        "term": "Depletion Layer",
        "meaning": "The narrow region straddling a p-n junction that is stripped of free charge carriers due to electron–hole recombination, creating an internal barrier potential (~0.7 V for Si, ~0.3 V for Ge)."
      },
      {
        "term": "Bipolar Junction Transistor (BJT)",
        "meaning": "A three-layer semiconductor device (NPN or PNP) with Emitter, Base, and Collector terminals where a tiny base current controls a much larger collector current."
      },
      {
        "term": "Logic Gate",
        "meaning": "An electronic circuit built from diodes and transistors that takes binary inputs (0 or 1) and outputs a single logical state defined by a truth table (AND, OR, NOT, NAND, NOR)."
      }
    ],
    "formulas": [
      {
        "label": "BJT Transistor Current Law",
        "expression": "I_E = I_B + I_C",
        "notes": "Emitter current equals tiny base current plus large collector current."
      },
      {
        "label": "DC Current Gain (Beta)",
        "expression": "β = h_FE = I_C / I_B",
        "notes": "Typical silicon BJT gain ranges from 50 to 300 (dimensionless)."
      },
      {
        "label": "Intrinsic Carrier Relation (Mass-Action)",
        "expression": "n × p = n_i²",
        "notes": "Raising majority carriers by doping suppresses minority carriers proportionally."
      },
      {
        "label": "Boolean Gate Expressions",
        "expression": "AND: Y = A·B,   OR: Y = A+B,   NOT: Y = Ā,   NAND: Y = (A·B)̅",
        "notes": "1 represents HIGH voltage (e.g., 5 V); 0 represents LOW (0 V)."
      }
    ],
    "sections": [
      {
        "heading": "Energy Bands, Temperature Effect & Doping",
        "paragraphs": [
          "In conductors, the valence band and conduction band overlap, leaving free electrons abundant. In insulators, a huge forbidden energy gap (>5 eV) blocks conduction. Semiconductors have a modest gap (~1.1 eV for Si, ~0.7 eV for Ge): heating gives more electrons enough energy to jump into the conduction band, so semiconductor RESISTANCE DECREASES as temperature rises (opposite to metals!). Doping replaces occasional silicon atoms (4 valence electrons) with phosphorus (5 electrons → extra mobile electron, n-type) or boron (3 electrons → vacant mobile hole, p-type). Note that BOTH n-type and p-type crystals remain electrically neutral overall!"
        ]
      },
      {
        "heading": "p-n Junction Diode: Forward Bias vs Reverse Bias",
        "paragraphs": [
          "Joining p-type and n-type regions creates a depletion layer with a built-in barrier (~0.7 V in silicon). Connecting the positive battery terminal to p-type and negative to n-type (forward bias) shrinks the depletion layer; once voltage exceeds ~0.7 V, current surges easily. Reversing polarity (reverse bias) widens the depletion layer, halting majority carriers so only a tiny leakage current flows—unless breakdown voltage is exceeded. Light-emitting diodes (LEDs) emit photons when electrons recombine across the band gap; photodiodes and solar cells run the reverse process to turn photons into current."
        ]
      },
      {
        "heading": "NPN/PNP Transistors & Digital Logic Gates",
        "paragraphs": [
          "An NPN transistor sandwiches a whisper-thin, lightly doped p-type base between an n-type emitter and n-type collector. Forward-biasing the base–emitter junction (~0.7 V) lets a tiny microampere base current I_B flood the base; over 98% of electrons injected by the emitter sweep across into the reverse-biased collector, yielding a huge controlled current I_C = β I_B. Thus a transistor operates either as a linear amplifier or as a fast ON/OFF electronic switch inside digital logic gates (AND, OR, NOT, NAND, NOR). Microprocessors pack billions of transistor switches onto a fingernail-sized silicon die."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Intrinsic semiconductors",
        "description": "pure Si, Ge — vs Extrinsic (doped n-type, p-type)"
      },
      {
        "name": "Signal / rectifier p-n junction diode",
        "description": "conducts one way above ~0.7 V Si / 0.3 V Ge"
      },
      {
        "name": "Light-Emitting Diode",
        "description": "LED — — emits narrow-band visible or IR light in forward bias"
      },
      {
        "name": "Photodiode / LDR — conductivity increases when light strikes the junction",
        "description": "Photodiode / LDR — conductivity increases when light strikes the junction"
      },
      {
        "name": "NPN & PNP bipolar junction transistors",
        "description": "Emitter, Base, Collector"
      },
      {
        "name": "Basic logic gates",
        "description": "NOT, AND, OR, NAND, NOR (universal building blocks: NAND & NOR)"
      }
    ],
    "characteristics": [
      "Semiconductor resistance drops sharply as temperature increases (negative temperature coefficient).",
      "Both n-type and p-type doped crystals remain overall electrically neutral.",
      "A silicon diode shows a forward knee voltage of ~0.7 V (germanium ~0.3 V).",
      "In a working NPN transistor, the base–emitter junction is forward biased and collector–base is reverse biased.",
      "A NAND gate outputs 0 ONLY when all inputs are 1; every other logic gate can be built from NAND gates alone."
    ],
    "advantages": [
      "Semiconductor devices are tiny, lightweight, shockproof, and consume microwatts to milliwatts.",
      "No heated filaments or warm-up delay (unlike bulky glass vacuum tubes).",
      "Extremely long operational lifespans and rapid switching speeds (billions of operations/sec).",
      "Easily integrated onto silicon chips for cheap mass production of computers and phones."
    ],
    "disadvantages": [
      "Very sensitive to overheating (>150 °C damages silicon junctions) and electrostatic discharge (ESD).",
      "Lower voltage/power tolerance than heavy mechanical relays unless specially packaged.",
      "Forward voltage drop (~0.7 V) causes small energy loss in low-voltage rectifier paths.",
      "Fabrication requires ultra-clean rooms and expensive lithography equipment."
    ],
    "table": {
      "title": "Semiconductors, Diodes & Transistors — Key Comparison",
      "headers": [
        "Feature",
        "Conductor (Copper)",
        "Intrinsic Si",
        "n-Type Si (P-doped)",
        "p-Type Si (B-doped)"
      ],
      "rows": [
        [
          "Band Gap (E_g)",
          "0 eV (overlapping)",
          "~1.1 eV",
          "~1.1 eV (donor near CB)",
          "~1.1 eV (acceptor near VB)"
        ],
        [
          "Majority Carriers",
          "Free electrons",
          "Equal e⁻ and holes",
          "Free electrons",
          "Holes"
        ],
        [
          "Minority Carriers",
          "None",
          "Equal e⁻ and holes",
          "Holes",
          "Free electrons"
        ],
        [
          "Net Crystal Charge",
          "Neutral",
          "Neutral",
          "Neutral",
          "Neutral"
        ],
        [
          "Effect of Heating",
          "Resistance rises",
          "Resistance drops",
          "Resistance drops",
          "Resistance drops"
        ]
      ]
    },
    "diagram": {
      "title": "p-n Junction Biasing & NPN Transistor Symbol",
      "ascii": "FORWARD BIAS (conducts >0.7V):    NPN Transistor Symbol:\n  (+) [  p  |  n  ] (-)                  C (Collector)\n   I ===>  (thin layer)                 /\n                                   B --|\nREVERSE BIAS (blocks current):          \\v E (Emitter, arrow Out)\n  (-) [ p  |   |  n ] (+)            I_E = I_B + I_C\n      (wide depletion layer)         Current gain: β = I_C / I_B",
      "description": "Left: Forward bias narrows the p-n depletion layer so current flows; reverse bias widens it to block current. Right: NPN transistor symbol showing Emitter arrow pointing out, Base control terminal, and Collector."
    },
    "workedExamples": [
      {
        "problem": "Transistor Collector Current, Emitter Current & Gain: An NPN silicon transistor has a DC current gain β = 120. If a base current I_B = 25 µA enters the base, find (a) collector current I_C in mA and (b) emitter current I_E in mA.",
        "steps": [
          "(a) I_C = β × I_B = 120 × (25 × 10⁻⁶ A) = 3.0 × 10⁻³ A = 3.0 mA.",
          "(b) I_E = I_B + I_C = 0.025 mA + 3.0 mA = 3.025 mA."
        ],
        "answer": "I_C = 3.0 mA; I_E = 3.025 mA."
      },
      {
        "problem": "Series Resistor for a Forward-Biased LED: A red LED has a forward voltage drop of 2.0 V and requires a safe operating current of 15 mA from a 9.0 V battery. Calculate the required series protective resistor R.",
        "steps": [
          "Voltage dropped across resistor: V_R = V_supply − V_LED = 9.0 − 2.0 = 7.0 V.",
          "Convert current: I = 15 mA = 0.015 A.",
          "Resistance: R = V_R / I = 7.0 V / 0.015 A = 466.7 Ω (choose standard 470 Ω resistor)."
        ],
        "answer": "R ≈ 467 Ω (use standard 470 Ω)."
      },
      {
        "problem": "Evaluating a Combined Logic Gate Circuit: Inputs A = 1 and B = 0 enter an AND gate whose output passes into a NOT gate. Determine the final output Y and name the equivalent single gate.",
        "steps": [
          "AND gate output: A · B = 1 · 0 = 0.",
          "NOT gate inverts that result: Y = (0)̅ = 1.",
          "An AND followed by a NOT is identical to a single NAND gate (Y = (A·B)̅)."
        ],
        "answer": "Y = 1; equivalent single gate is NAND."
      }
    ],
    "keyPoints": [
      "Pure semiconductors have negative temperature coefficient: resistance drops when heated.",
      "Group-V donors create n-type (majority electrons); Group-III acceptors create p-type (majority holes); both stay neutral.",
      "Forward-biased silicon diode conducts above ~0.7 V; reverse bias widens the depletion layer and blocks current.",
      "Transistor rule: I_E = I_B + I_C and current gain β = I_C / I_B.",
      "Logic gates implement binary rules: AND (all 1), OR (any 1), NOT (invert), NAND (not all 1), NOR (all 0)."
    ],
    "topicSummary": "Doping pure silicon with pentavalent or trivalent impurities creates neutral n-type and p-type semiconductors. Joining them forms one-way p-n junction diodes and three-terminal NPN/PNP transistors (I_E = I_B + I_C, β = I_C/I_B), which serve as amplifiers and ultra-fast digital switches inside logic gates.",
    "practiceQuestions": [
      {
        "question": "1. Why is an n-type silicon crystal electrically neutral even though it contains extra mobile electrons?",
        "answer": "Each pentavalent phosphorus donor atom added is itself neutral (equal protons and electrons). Donating one conduction electron leaves a fixed +1 donor ion in the lattice, so total positive and negative charges balance exactly."
      },
      {
        "question": "2. Explain why raising the temperature of a pure silicon rod lowers its resistance whereas copper’s resistance rises.",
        "answer": "Heating silicon breaks covalent bonds and frees many new electron–hole pairs, strongly boosting conductivity. In copper, free electron count is already fixed, so heating only intensifies lattice vibrations that scatter electrons more."
      },
      {
        "question": "3. Draw or state the truth table for a 2-input NAND gate.",
        "answer": "(A=0, B=0 → Y=1); (A=0, B=1 → Y=1); (A=1, B=0 → Y=1); (A=1, B=1 → Y=0)."
      },
      {
        "question": "4. An NPN transistor carries I_E = 5.10 mA and I_C = 5.00 mA. Find I_B and current gain β.",
        "answer": "I_B = I_E − I_C = 5.10 − 5.00 = 0.10 mA. β = I_C / I_B = 5.00 / 0.10 = 50."
      },
      {
        "question": "5. State what happens to the depletion layer of a p-n junction in forward bias versus reverse bias.",
        "answer": "Forward bias drives majority carriers toward the junction, narrowing the depletion layer and allowing current to flow easily. Reverse bias pulls majority carriers away, widening the depletion layer and blocking current."
      },
      {
        "question": "6. State two practical applications of diodes and two of transistors.",
        "answer": "Diodes: AC-to-DC rectification in phone chargers; voltage indicators/lighting using LEDs. Transistors: audio/radio signal amplification; high-speed electronic switching in microprocessors and automatic night lamps."
      }
    ]
  },
  {
    "id": "ss3-physics-t2-s5",
    "classLevel": "SS3",
    "term": "Second Term",
    "subject": "physics",
    "order": 16,
    "title": "Wave-Particle Duality & de Broglie",
    "summary": "Dual nature of light and matter, de Broglie wavelength λ = h/p, Davisson–Germer electron diffraction, Heisenberg uncertainty principle, and electron microscopes.",
    "readMinutes": 19,
    "notes": [],
    "introduction": "Does nature divide cleanly into waves (like light) and particles (like electrons)? Twentieth-century physics shocked the world by answering NO: light behaves like waves during interference and diffraction yet acts like particle-like photons during photoelectric emission; conversely, moving electrons, protons, and atoms display genuine wave diffraction! Proposed by Louis de Broglie in 1924, this universal wave–particle duality reshaped quantum mechanics and gave us electron microscopes capable of imaging individual atoms.",
    "definitions": [
      {
        "term": "Wave–Particle Duality",
        "meaning": "The fundamental quantum principle that both electromagnetic radiation and material particles exhibit wave-like properties (interference, diffraction) and particle-like properties (localized momentum, energy packets) depending on the experiment."
      },
      {
        "term": "de Broglie Wavelength (λ)",
        "meaning": "The wavelength associated with any moving particle of momentum p = mv, given by λ = h / p = h / (mv)."
      },
      {
        "term": "Photon Momentum",
        "meaning": "The linear momentum carried by a massless quantum of light of wavelength λ, equal to p = E / c = h / λ."
      },
      {
        "term": "Electron Diffraction",
        "meaning": "The formation of bright concentric circular rings when a beam of fast electrons scatters off regular crystal atom planes—direct proof that electrons behave as waves."
      },
      {
        "term": "Compton Effect",
        "meaning": "The slight increase in wavelength observed when X-ray photons scatter off free electrons, proving photons exchange momentum like billiard balls."
      },
      {
        "term": "Heisenberg Uncertainty Principle",
        "meaning": "The quantum limit stating that the exact position (x) and exact linear momentum (p_x) of a particle cannot be measured simultaneously with arbitrary precision: Δx · Δp_x ≥ h / (4π)."
      },
      {
        "term": "Resolving Power (Microscope)",
        "meaning": "The ability of a microscope to distinguish two closely spaced objects; shorter illuminating wavelengths give dramatically finer resolution."
      }
    ],
    "formulas": [
      {
        "label": "de Broglie Matter-Wave Equation",
        "expression": "λ = h / p = h / (mv)",
        "notes": "h = 6.63 × 10⁻³⁴ J s; m in kg; v in m s⁻¹."
      },
      {
        "label": "de Broglie Wavelength of Accelerated Electron",
        "expression": "λ = h / √(2 m_e e V)",
        "notes": "Shortcut for non-relativistic electrons: λ ≈ 1.226 / √V  (in nm)."
      },
      {
        "label": "Photon Momentum & Energy",
        "expression": "p = h / λ = E / c",
        "notes": "Explains radiation pressure, solar sails, and Compton scattering."
      },
      {
        "label": "Heisenberg Uncertainty Relations",
        "expression": "Δx · Δp_x ≥ h / (4π),   ΔE · Δt ≥ h / (4π)",
        "notes": "Fundamental quantum property of nature, NOT a flaw of lab instruments."
      }
    ],
    "sections": [
      {
        "heading": "Dual Evidence for Light & de Broglie’s Bold Hypothesis",
        "paragraphs": [
          "Young’s double-slit fringes, thin-film colours, and polarization demonstrate beyond doubt that light behaves as a wave. Yet the photoelectric effect and Compton X-ray scattering prove light transfers energy and momentum in localized particle packets (photons). In 1924, Louis de Broglie asked: if waves act like particles, why shouldn’t particles like electrons act like waves? Substituting p = h/λ into electron motion yielded λ = h/(mv). Macroscopic objects (like footballs or cars) have tiny wavelengths around 10⁻³⁴ m—completely undetectable—whereas lightweight electrons carry wavelengths comparable to atomic spacing in crystals (~10⁻¹⁰ m)!"
        ]
      },
      {
        "heading": "Davisson–Germer Experiment & Electron Diffraction",
        "paragraphs": [
          "In 1927, Davisson and Germer (and independently G. P. Thomson firing electrons through thin gold foil) observed distinct concentric bright and dark diffraction rings on a phosphor screen—identical to X-ray diffraction patterns! Measuring ring diameter confirmed the exact wavelength predicted by de Broglie’s λ = h/√(2m_e eV). Increasing the accelerating voltage V makes electrons move faster, shrinking λ and visibly contracting the diffraction rings closer to the central spot."
        ]
      },
      {
        "heading": "Uncertainty Principle & Electron Microscopes",
        "paragraphs": [
          "Wave–particle duality leads directly to Werner Heisenberg’s uncertainty principle: squeezing a matter wave into a narrow region (tiny Δx) forces a broad mix of wave numbers and momenta (large Δp_x). Crucially, duality also powers technology: optical microscopes cannot resolve features smaller than half the wavelength of visible light (~200 nm). By accelerating electrons through 100 kV, an electron microscope produces de Broglie wavelengths around 0.004 nm—50,000 times shorter than visible light—revealing viruses, cell membranes, and crystal lattices directly."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Wave behaviour of light",
        "description": "interference, diffraction, refraction, polarization"
      },
      {
        "name": "Particle behaviour of light",
        "description": "photoelectric effect, Compton scattering, atomic line absorption"
      },
      {
        "name": "Wave behaviour of matter",
        "description": "electron diffraction rings, neutron crystallography"
      },
      {
        "name": "Particle behaviour of matter",
        "description": "cathode-ray tracks, Millikan charge, momentum collisions"
      },
      {
        "name": "Transmission Electron Microscope",
        "description": "TEM — & Scanning Electron Microscope (SEM)"
      }
    ],
    "characteristics": [
      "Wave effects dominate propagation (moving across slits); particle effects dominate detection/emission.",
      "Doubling an electron’s speed halves its de Broglie wavelength (λ ∝ 1/v).",
      "Quadrupling an electron’s accelerating voltage halves its de Broglie wavelength (λ ∝ 1/√V).",
      "For equal kinetic energy, a heavier particle (proton) has a much shorter λ than a lighter particle (electron).",
      "Macroscopic bodies never show visible diffraction because h = 6.63 × 10⁻³⁴ J s makes λ astronomically tiny."
    ],
    "advantages": [
      "Electron microscopes resolve structures down to ~0.1 nm, revolutionizing medicine and nanotechnology.",
      "Neutron diffraction locates hydrogen atoms inside crystals invisible to X-rays.",
      "Quantum mechanics built on duality accurately explains chemical bonds, lasers, and semiconductors.",
      "Photon momentum enables laser optical tweezers to manipulate single living cells."
    ],
    "disadvantages": [
      "Electron microscopes require deep vacuum, expensive magnetic lenses, and thin dry specimens.",
      "Electron beams can burn or damage delicate biological samples during high-magnification imaging.",
      "Uncertainty sets a hard physical limit on simultaneous measurement of position and momentum.",
      "Wave–particle concepts cannot be visualized cleanly with everyday classical billiard-ball analogies."
    ],
    "table": {
      "title": "Wave-Particle Duality & de Broglie — Key Comparison",
      "headers": [
        "Phenomenon",
        "Dominant Nature Shown",
        "Key Evidence / Law"
      ],
      "rows": [
        [
          "Young’s Double-Slit Interference",
          "Wave nature of light",
          "Bright & dark fringes; Δy = λD/a"
        ],
        [
          "Photoelectric Effect",
          "Particle nature of light",
          "Instant emission; K_max = hf − W₀"
        ],
        [
          "Compton X-Ray Scattering",
          "Particle nature of light",
          "Photon–electron billiard collision; p = h/λ"
        ],
        [
          "Electron Diffraction Rings",
          "Wave nature of matter",
          "Rings shrink as √V increases; λ = h/p"
        ],
        [
          "Cloud Chamber Tracks",
          "Particle nature of matter",
          "Localized discrete ionisation paths"
        ]
      ]
    },
    "diagram": {
      "title": "Electron Diffraction Tube & Concentric Ring Pattern",
      "ascii": "  Electron Gun         Thin Graphite     Phosphor Screen\n   (-)====> e- beam ===>  Target         (front view)\n      V (3–5 kV)         (crystal)        .-\"\"\"\"-.\n                                         /  .--.  \\\n                                        |  ( () )  |  bright rings\n                                         \\  '--'  /   (λ = h/√2m_e eV)\n                                          '-....-'\n  Raise V  ==>  electrons move faster  ==>  λ drops  ==>  rings shrink!",
      "description": "Fast electrons strike a thin polycrystalline graphite foil and diffract off atomic planes, forming concentric bright rings on a phosphor screen. Raising accelerating voltage shortens λ and shrinks the rings."
    },
    "workedExamples": [
      {
        "problem": "Comparing de Broglie Wavelength: Football vs Electron: Calculate the de Broglie wavelength of (a) a 0.45 kg football kicked at 20 m s⁻¹ and (b) an electron moving at 6.0 × 10⁶ m s⁻¹. (h = 6.63 × 10⁻³⁴ J s, m_e = 9.11 × 10⁻³¹ kg)",
        "steps": [
          "(a) Football: λ = h / (mv) = 6.63 × 10⁻³⁴ / (0.45 × 20) = 6.63 × 10⁻³⁴ / 9.0 ≈ 7.37 × 10⁻³⁵ m (immeasurably tiny!).",
          "(b) Electron: λ = h / (m_e v) = 6.63 × 10⁻³⁴ / (9.11 × 10⁻³¹ × 6.0 × 10⁶) = 6.63 × 10⁻³⁴ / (5.466 × 10⁻²⁴) ≈ 1.21 × 10⁻¹⁰ m (0.121 nm, atomic spacing!)."
        ],
        "answer": "Football: 7.37 × 10⁻³⁵ m; Electron: 1.21 × 10⁻¹⁰ m."
      },
      {
        "problem": "de Broglie Wavelength from Accelerating Voltage: In a school electron diffraction tube, electrons are accelerated from rest through 3600 V. Calculate their de Broglie wavelength.",
        "steps": [
          "Use λ = h / √(2 m_e e V).",
          "Compute denominator: 2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 3600 = 1.0495 × 10⁻⁴⁵.",
          "Square root: √(1.0495 × 10⁻⁴⁵) = 3.240 × 10⁻²³ kg m s⁻¹.",
          "λ = 6.63 × 10⁻³⁴ / (3.240 × 10⁻²³) ≈ 2.05 × 10⁻¹¹ m (0.0205 nm).",
          "Check shortcut: 1.226 / √3600 = 1.226 / 60 = 0.0204 nm."
        ],
        "answer": "λ ≈ 2.05 × 10⁻¹¹ m (0.0205 nm)."
      },
      {
        "problem": "Heisenberg Position–Momentum Uncertainty Limit: An electron is confined within an atomic nucleus-sized box of width Δx = 1.0 × 10⁻¹⁰ m (atomic diameter). Estimate the minimum uncertainty in its momentum Δp_x and speed Δv.",
        "steps": [
          "Uncertainty relation: Δx · Δp_x ≥ h / (4π).",
          "Δp_x ≥ 6.63 × 10⁻³⁴ / (4π × 1.0 × 10⁻¹⁰) = 5.28 × 10⁻²⁵ kg m s⁻¹.",
          "Speed uncertainty: Δv = Δp_x / m_e = 5.28 × 10⁻²⁵ / (9.11 × 10⁻³¹) ≈ 5.79 × 10⁵ m s⁻¹."
        ],
        "answer": "Δp_x ≥ 5.28 × 10⁻²⁵ kg m s⁻¹; Δv ≥ 5.79 × 10⁵ m s⁻¹."
      }
    ],
    "keyPoints": [
      "Light shows wave behaviour in propagation (interference/diffraction) and particle behaviour in energy transfer (photoelectric/Compton).",
      "de Broglie wavelength λ = h/(mv) applies universally to all moving matter.",
      "For electrons accelerated across voltage V: λ = h/√(2m_e eV) ∝ 1/√V.",
      "Electron diffraction rings shrink when accelerating voltage increases because λ decreases.",
      "Heisenberg uncertainty (Δx Δp ≥ h/4π) is an inescapable consequence of wave–particle duality."
    ],
    "topicSummary": "Wave–particle duality unifies optics and matter: photons carry momentum p = h/λ, and moving particles carry de Broglie wavelength λ = h/(mv) confirmed by electron diffraction rings. This quantum limit underpins Heisenberg’s uncertainty principle and enables electron microscopes with far sharper resolution than light microscopes.",
    "practiceQuestions": [
      {
        "question": "1. Name one experiment that proves light acts as a wave and one that proves it acts as a particle.",
        "answer": "Wave: Young’s double-slit interference (or diffraction/polarization). Particle: photoelectric effect (or Compton X-ray scattering)."
      },
      {
        "question": "2. Why do we never observe diffraction fringes when walking through a doorway?",
        "answer": "Because a human’s large mass makes their de Broglie wavelength λ = h/(mv) ~10⁻³⁵ m—trillions of billions of times smaller than the doorway width."
      },
      {
        "question": "3. In an electron diffraction tube, what happens to the diameter of the bright rings if the anode voltage is increased from 2 kV to 8 kV?",
        "answer": "Since V increases by 4×, λ = h/√(2m_e eV) halves. Because diffraction angle sin θ ∝ λ, the bright rings contract to about half their previous diameter."
      },
      {
        "question": "4. Calculate the momentum of a photon of green light of wavelength 550 nm.",
        "answer": "p = h/λ = 6.63×10⁻³⁴ / (5.50×10⁻⁷) ≈ 1.21 × 10⁻²⁷ kg m s⁻¹."
      },
      {
        "question": "5. A proton (m_p = 1.67 × 10⁻²⁷ kg) and an electron (m_e = 9.11 × 10⁻³¹ kg) share the same kinetic energy. Which has the longer de Broglie wavelength and why?",
        "answer": "The electron has the longer wavelength because λ = h/√(2mK) is inversely proportional to √m, and the electron is 1,836 times lighter than the proton."
      },
      {
        "question": "6. Explain why an electron microscope resolves viruses clearly while a standard optical microscope cannot.",
        "answer": "Viruses (~20–200 nm) are smaller than half the wavelength of visible light (~200–350 nm), so light diffracts past them. Fast electrons have de Broglie wavelengths below 0.01 nm, giving thousands of times finer resolving power."
      }
    ]
  }
];
