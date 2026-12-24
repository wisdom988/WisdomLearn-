import type {ClassLevel, QuizQuestion, SubjectId} from '../types';

export const QUIZ_BANK: QuizQuestion[] = [
  // ===================== MATHEMATICS =====================
  {id: 'q-m-1', classLevel: 'SS1', subject: 'mathematics', question: 'Convert 1101₂ to base 10.', options: ['11', '12', '13', '14'], correctIndex: 2, explanation: '8 + 4 + 0 + 1 = 13.'},
  {id: 'q-m-2', classLevel: 'SS1', subject: 'mathematics', question: 'Simplify 2³ × 2⁴ ÷ 2⁵.', options: ['2', '4', '8', '16'], correctIndex: 1, explanation: '2^(3+4−5) = 2² = 4.'},
  {id: 'q-m-3', classLevel: 'SS1', subject: 'mathematics', question: 'Evaluate log₁₀ 1000.', options: ['1', '2', '3', '4'], correctIndex: 2, explanation: '10³ = 1000, so log₁₀ 1000 = 3.'},
  {id: 'q-m-4', classLevel: 'SS1', subject: 'mathematics', question: 'Write 0.0052 in standard form.', options: ['5.2 × 10⁻²', '5.2 × 10⁻³', '52 × 10⁻⁴', '0.52 × 10⁻²'], correctIndex: 1, explanation: 'Decimal moves 3 places right.'},
  {id: 'q-m-5', classLevel: 'SS1', subject: 'mathematics', question: 'Solve x² − 5x + 6 = 0.', options: ['x = 2 or 3', 'x = −2 or −3', 'x = 1 or 6', 'x = −1 or 6'], correctIndex: 0, explanation: '(x − 2)(x − 3) = 0.'},
  {id: 'q-m-6', classLevel: 'SS1', subject: 'mathematics', question: 'If n(A) = 15, n(B) = 12, and n(A ∩ B) = 4, find n(A ∪ B).', options: ['21', '23', '27', '31'], correctIndex: 1, explanation: '15 + 12 − 4 = 23.'},
  {id: 'q-m-7', classLevel: 'SS1', subject: 'mathematics', question: 'What is the value of tan 45°?', options: ['0', '1/2', '1', '√3'], correctIndex: 2, explanation: 'sin 45° / cos 45° = 1.'},
  {id: 'q-m-8', classLevel: 'SS1', subject: 'mathematics', question: 'Find the sum of interior angles of a pentagon (5 sides).', options: ['360°', '540°', '720°', '900°'], correctIndex: 1, explanation: '(5 − 2) × 180° = 540°.'},
  {id: 'q-m-9', classLevel: 'SS1', subject: 'mathematics', question: 'If y varies directly as x and y = 12 when x = 3, find y when x = 7.', options: ['21', '24', '28', '36'], correctIndex: 2, explanation: 'k = 12/3 = 4 ⇒ y = 4 × 7 = 28.'},
  {id: 'q-m-10', classLevel: 'SS1', subject: 'mathematics', question: 'Find the volume of a cube of side 4 cm.', options: ['16 cm³', '32 cm³', '48 cm³', '64 cm³'], correctIndex: 3, explanation: '4³ = 64 cm³.'},

  {id: 'q-m-11', classLevel: 'SS2', subject: 'mathematics', question: 'Find the 6th term of the AP: 2, 5, 8, 11, ...', options: ['14', '17', '20', '23'], correctIndex: 1, explanation: 'a=2, d=3 ⇒ T₆ = 2 + 5(3) = 17.'},
  {id: 'q-m-12', classLevel: 'SS2', subject: 'mathematics', question: 'Find the sum to infinity of 10 + 5 + 2.5 + ...', options: ['15', '18', '20', '25'], correctIndex: 2, explanation: 'a/(1−r) = 10/(1−0.5) = 20.'},
  {id: 'q-m-13', classLevel: 'SS2', subject: 'mathematics', question: 'Opposite angles of a cyclic quadrilateral add up to:', options: ['90°', '120°', '180°', '360°'], correctIndex: 2, explanation: 'They are supplementary.'},
  {id: 'q-m-14', classLevel: 'SS2', subject: 'mathematics', question: 'An angle subtended by a diameter at the circumference is:', options: ['45°', '60°', '90°', '180°'], correctIndex: 2, explanation: 'Angle in a semicircle is always 90°.'},
  {id: 'q-m-15', classLevel: 'SS2', subject: 'mathematics', question: 'What is the back bearing of 065°?', options: ['155°', '205°', '245°', '295°'], correctIndex: 2, explanation: '065° + 180° = 245°.'},
  {id: 'q-m-16', classLevel: 'SS2', subject: 'mathematics', question: 'Solve −2x ≤ 8.', options: ['x ≤ −4', 'x ≥ −4', 'x ≤ 4', 'x ≥ 4'], correctIndex: 1, explanation: 'Dividing by −2 flips the inequality sign.'},
  {id: 'q-m-17', classLevel: 'SS2', subject: 'mathematics', question: 'In a fair die roll, what is the probability of getting a number greater than 4?', options: ['1/6', '1/3', '1/2', '2/3'], correctIndex: 1, explanation: '{5, 6} = 2/6 = 1/3.'},
  {id: 'q-m-18', classLevel: 'SS2', subject: 'mathematics', question: 'Find the area of ΔABC if b = 8 cm, c = 5 cm, and ∠A = 30°.', options: ['10 cm²', '20 cm²', '30 cm²', '40 cm²'], correctIndex: 0, explanation: '½ × 8 × 5 × 0.5 = 10 cm².'},
  {id: 'q-m-19', classLevel: 'SS2', subject: 'mathematics', question: 'Round 0.03684 to 2 significant figures.', options: ['0.03', '0.036', '0.037', '0.04'], correctIndex: 2, explanation: '8 rounds 6 up to 7.'},
  {id: 'q-m-20', classLevel: 'SS2', subject: 'mathematics', question: 'What is the cumulative frequency position of the median for N = 80?', options: ['20', '40', '60', '80'], correctIndex: 1, explanation: 'N/2 = 40.'},

  {id: 'q-m-21', classLevel: 'SS3', subject: 'mathematics', question: 'Simplify √75.', options: ['3√5', '5√3', '5√5', '15√3'], correctIndex: 1, explanation: '√(25 × 3) = 5√3.'},
  {id: 'q-m-22', classLevel: 'SS3', subject: 'mathematics', question: 'Find the determinant of [[5, 2], [3, 4]].', options: ['14', '16', '20', '26'], correctIndex: 0, explanation: '5(4) − 2(3) = 20 − 6 = 14.'},
  {id: 'q-m-23', classLevel: 'SS3', subject: 'mathematics', question: 'Find the gradient of the line through (1, 2) and (3, 8).', options: ['2', '3', '4', '6'], correctIndex: 1, explanation: '(8 − 2)/(3 − 1) = 6/2 = 3.'},
  {id: 'q-m-24', classLevel: 'SS3', subject: 'mathematics', question: 'Differentiate y = 4x³ − 2x.', options: ['12x² − 2', '12x² − 2x', '4x² − 2', '12x − 2'], correctIndex: 0, explanation: 'Power rule applied term by term.'},
  {id: 'q-m-25', classLevel: 'SS3', subject: 'mathematics', question: 'Evaluate ∫ 3x² dx.', options: ['x³ + C', '3x³ + C', '6x + C', 'x² + C'], correctIndex: 0, explanation: '3x³/3 + C = x³ + C.'},
  {id: 'q-m-26', classLevel: 'SS3', subject: 'mathematics', question: 'Simple interest on ₦20,000 at 5% for 2 years is:', options: ['₦1,000', '₦2,000', '₦2,500', '₦4,000'], correctIndex: 1, explanation: '(20000 × 5 × 2)/100 = ₦2,000.'},
  {id: 'q-m-27', classLevel: 'SS3', subject: 'mathematics', question: 'Evaluate 15 (mod 4).', options: ['1', '2', '3', '0'], correctIndex: 2, explanation: '15 = 3×4 + 3.'},
  {id: 'q-m-28', classLevel: 'SS3', subject: 'mathematics', question: 'Angular difference between 25°N and 15°S along a meridian is:', options: ['10°', '20°', '30°', '40°'], correctIndex: 3, explanation: 'Opposite hemispheres: 25° + 15° = 40°.'},
  {id: 'q-m-29', classLevel: 'SS3', subject: 'mathematics', question: 'When is the implication p ⇒ q FALSE?', options: ['T ⇒ T', 'T ⇒ F', 'F ⇒ T', 'F ⇒ F'], correctIndex: 1, explanation: 'False only when true premise yields false conclusion.'},
  {id: 'q-m-30', classLevel: 'SS3', subject: 'mathematics', question: 'Two lines are perpendicular if the product of their gradients is:', options: ['0', '1', '−1', '2'], correctIndex: 2, explanation: 'm₁ · m₂ = −1.'},

  // ===================== PHYSICS =====================
  {id: 'q-p-1', classLevel: 'SS1', subject: 'physics', question: 'Which of these is a vector quantity?', options: ['Mass', 'Speed', 'Displacement', 'Temperature'], correctIndex: 2, explanation: 'Displacement has both magnitude and direction.'},
  {id: 'q-p-2', classLevel: 'SS1', subject: 'physics', question: 'A car starts from rest and accelerates at 2 m/s² for 5 s. Find its final velocity.', options: ['5 m/s', '7 m/s', '10 m/s', '25 m/s'], correctIndex: 2, explanation: 'v = u + at = 0 + 2(5) = 10 m/s.'},
  {id: 'q-p-3', classLevel: 'SS1', subject: 'physics', question: 'SI unit of work and energy is:', options: ['Watt', 'Newton', 'Joule', 'Pascal'], correctIndex: 2, explanation: '1 Joule = 1 N·m.'},
  {id: 'q-p-4', classLevel: 'SS1', subject: 'physics', question: 'What is the kinetic energy of a 2 kg object moving at 4 m/s?', options: ['8 J', '12 J', '16 J', '32 J'], correctIndex: 2, explanation: '½ × 2 × 4² = 16 J.'},
  {id: 'q-p-5', classLevel: 'SS1', subject: 'physics', question: 'A vacuum flask reduces heat loss by radiation using:', options: ['Cork stopper', 'Silvered walls', 'Plastic cap', 'Thick glass'], correctIndex: 1, explanation: 'Shiny silvered surfaces reflect thermal radiation.'},
  {id: 'q-p-6', classLevel: 'SS1', subject: 'physics', question: 'Within the elastic limit, extension is directly proportional to applied force. This is:', options: ['Boyle’s law', 'Ohm’s law', 'Hooke’s law', 'Snell’s law'], correctIndex: 2, explanation: 'F = ke.'},
  {id: 'q-p-7', classLevel: 'SS1', subject: 'physics', question: 'Two 4 Ω resistors in parallel give total resistance of:', options: ['1 Ω', '2 Ω', '4 Ω', '8 Ω'], correctIndex: 1, explanation: '1/R = 1/4 + 1/4 = 1/2 ⇒ R = 2 Ω.'},
  {id: 'q-p-8', classLevel: 'SS1', subject: 'physics', question: 'An ammeter is always connected in a circuit in:', options: ['Parallel', 'Series', 'Across battery', 'Outside circuit'], correctIndex: 1, explanation: 'Measures current flowing through the loop.'},
  {id: 'q-p-9', classLevel: 'SS1', subject: 'physics', question: 'Which instrument measures wire diameter to 0.01 mm?', options: ['Meter rule', 'Tape measure', 'Micrometer screw gauge', 'Spring balance'], correctIndex: 2, explanation: 'Highest precision among school lab length tools.'},
  {id: 'q-p-10', classLevel: 'SS1', subject: 'physics', question: 'Find the weight of a 6 kg mass on Earth (g = 10 m/s²).', options: ['6 N', '16 N', '60 N', '600 N'], correctIndex: 2, explanation: 'W = mg = 6 × 10 = 60 N.'},

  {id: 'q-p-11', classLevel: 'SS2', subject: 'physics', question: 'At what launch angle does a projectile achieve maximum range?', options: ['30°', '45°', '60°', '90°'], correctIndex: 1, explanation: 'sin 2θ peaks at θ = 45°.'},
  {id: 'q-p-12', classLevel: 'SS2', subject: 'physics', question: 'The period of a simple pendulum depends on its:', options: ['Bob mass', 'Amplitude', 'Length and g', 'Bob color'], correctIndex: 2, explanation: 'T = 2π√(l/g).'},
  {id: 'q-p-13', classLevel: 'SS2', subject: 'physics', question: 'Convert 100°C to Kelvin.', options: ['173 K', '273 K', '373 K', '473 K'], correctIndex: 2, explanation: '100 + 273 = 373 K.'},
  {id: 'q-p-14', classLevel: 'SS2', subject: 'physics', question: 'Which property proves that light is a transverse wave?', options: ['Reflection', 'Refraction', 'Diffraction', 'Polarization'], correctIndex: 3, explanation: 'Only transverse waves can be polarized.'},
  {id: 'q-p-15', classLevel: 'SS2', subject: 'physics', question: 'Pitch of a sound note depends mainly on its:', options: ['Amplitude', 'Frequency', 'Speed', 'Medium'], correctIndex: 1, explanation: 'Higher frequency = higher pitch.'},
  {id: 'q-p-16', classLevel: 'SS2', subject: 'physics', question: 'Which mirror is used as a car rear-view/side mirror for wide view?', options: ['Plane', 'Concave', 'Convex', 'Parabolic'], correctIndex: 2, explanation: 'Forms upright, diminished, wide-field images.'},
  {id: 'q-p-17', classLevel: 'SS2', subject: 'physics', question: 'Short-sightedness (myopia) is corrected with a:', options: ['Convex lens', 'Concave lens', 'Plane glass', 'Prism'], correctIndex: 1, explanation: 'Diverging lens focuses light back onto the retina.'},
  {id: 'q-p-18', classLevel: 'SS2', subject: 'physics', question: 'Machine efficiency equals:', options: ['VR/MA × 100%', 'MA/VR × 100%', 'MA × VR', 'Load × Effort'], correctIndex: 1, explanation: 'Always below 100% due to friction.'},
  {id: 'q-p-19', classLevel: 'SS2', subject: 'physics', question: 'When a wave enters a new medium, which quantity remains constant?', options: ['Speed', 'Wavelength', 'Frequency', 'Amplitude'], correctIndex: 2, explanation: 'Frequency is set by the source.'},
  {id: 'q-p-20', classLevel: 'SS2', subject: 'physics', question: 'Two plane mirrors at 90° form how many images?', options: ['2', '3', '4', '5'], correctIndex: 1, explanation: '(360/90) − 1 = 3.'},

  {id: 'q-p-21', classLevel: 'SS3', subject: 'physics', question: 'Which EM wave has the shortest wavelength?', options: ['Radio waves', 'Infrared', 'X-rays', 'Gamma rays'], correctIndex: 3, explanation: 'Gamma rays have the highest frequency and energy.'},
  {id: 'q-p-22', classLevel: 'SS3', subject: 'physics', question: 'Two 6 μF capacitors in parallel give equivalent capacitance:', options: ['3 μF', '6 μF', '12 μF', '36 μF'], correctIndex: 2, explanation: 'Parallel capacitors add: 6 + 6 = 12 μF.'},
  {id: 'q-p-23', classLevel: 'SS3', subject: 'physics', question: 'Transformers work ONLY with:', options: ['Direct current', 'Alternating current', 'Batteries', 'Static charge'], correctIndex: 1, explanation: 'Requires changing magnetic flux.'},
  {id: 'q-p-24', classLevel: 'SS3', subject: 'physics', question: 'Why are transformer cores laminated?', options: ['Increase weight', 'Reduce eddy currents', 'Save copper', 'Cool faster'], correctIndex: 1, explanation: 'Thin insulated plates break eddy current paths.'},
  {id: 'q-p-25', classLevel: 'SS3', subject: 'physics', question: 'Which radiation is stopped by a sheet of paper?', options: ['Alpha (α)', 'Beta (β)', 'Gamma (γ)', 'X-rays'], correctIndex: 0, explanation: 'Alpha has lowest penetrating power.'},
  {id: 'q-p-26', classLevel: 'SS3', subject: 'physics', question: 'A 40 g isotope with half-life 4 days leaves how much after 8 days?', options: ['20 g', '10 g', '5 g', '2.5 g'], correctIndex: 1, explanation: '2 half-lives: 40 → 20 → 10 g.'},
  {id: 'q-p-27', classLevel: 'SS3', subject: 'physics', question: 'In an n-type semiconductor, majority charge carriers are:', options: ['Holes', 'Protons', 'Free electrons', 'Neutrons'], correctIndex: 2, explanation: 'Pentavalent dopants donate electrons.'},
  {id: 'q-p-28', classLevel: 'SS3', subject: 'physics', question: 'Period of a geostationary satellite is:', options: ['12 hours', '24 hours', '7 days', '365 days'], correctIndex: 1, explanation: 'Matches Earth’s rotation period.'},
  {id: 'q-p-29', classLevel: 'SS3', subject: 'physics', question: 'At resonance in an RLC series circuit:', options: ['Z is maximum', 'X_L = X_C', 'I is zero', 'R = 0'], correctIndex: 1, explanation: 'Inductive and capacitive reactances cancel out.'},
  {id: 'q-p-30', classLevel: 'SS3', subject: 'physics', question: 'Increasing light intensity in photoelectric effect increases:', options: ['Threshold frequency', 'Work function', 'Photoelectric current', 'Max KE of electrons'], correctIndex: 2, explanation: 'More photons eject more electrons per second.'},

  // ===================== CHEMISTRY =====================
  {id: 'q-c-1', classLevel: 'SS1', subject: 'chemistry', question: 'Which technique separates palm oil and water?', options: ['Filtration', 'Sublimation', 'Separating funnel', 'Evaporation'], correctIndex: 2, explanation: 'They are immiscible liquids with different densities.'},
  {id: 'q-c-2', classLevel: 'SS1', subject: 'chemistry', question: 'Isotopes of an element have the same number of:', options: ['Neutrons', 'Protons', 'Mass number', 'Density'], correctIndex: 1, explanation: 'Same atomic (proton) number, different neutron counts.'},
  {id: 'q-c-3', classLevel: 'SS1', subject: 'chemistry', question: 'What is the electron configuration of Sodium (Z = 11)?', options: ['2, 8, 1', '2, 8, 2', '2, 7, 2', '2, 8, 3'], correctIndex: 0, explanation: 'K=2, L=8, M=1.'},
  {id: 'q-c-4', classLevel: 'SS1', subject: 'chemistry', question: 'Volume of 1 mole of any gas at STP is:', options: ['11.2 dm³', '22.4 dm³', '33.6 dm³', '44.8 dm³'], correctIndex: 1, explanation: 'Molar gas volume at STP.'},
  {id: 'q-c-5', classLevel: 'SS1', subject: 'chemistry', question: 'A solution with pH 3 is:', options: ['Strongly alkaline', 'Neutral', 'Acidic', 'Weakly alkaline'], correctIndex: 2, explanation: 'pH below 7 is acidic.'},
  {id: 'q-c-6', classLevel: 'SS1', subject: 'chemistry', question: 'Which gas turns limewater milky?', options: ['O₂', 'H₂', 'CO₂', 'N₂'], correctIndex: 2, explanation: 'Forms insoluble white CaCO₃ precipitate.'},
  {id: 'q-c-7', classLevel: 'SS1', subject: 'chemistry', question: 'Which carbon allotrope conducts electricity?', options: ['Diamond', 'Graphite', 'Coal', 'Coke'], correctIndex: 1, explanation: 'Contains mobile delocalized electrons.'},
  {id: 'q-c-8', classLevel: 'SS1', subject: 'chemistry', question: 'Temporary hardness of water is removed by:', options: ['Filtering', 'Boiling', 'Adding sand', 'Freezing'], correctIndex: 1, explanation: 'Decomposes soluble Ca(HCO₃)₂.'},
  {id: 'q-c-9', classLevel: 'SS1', subject: 'chemistry', question: 'General formula of alkanes is:', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₁'], correctIndex: 1, explanation: 'Saturated single-bonded hydrocarbons.'},
  {id: 'q-c-10', classLevel: 'SS1', subject: 'chemistry', question: 'Which gas diffuses fastest?', options: ['CO₂ (44)', 'O₂ (32)', 'NH₃ (17)', 'H₂ (2)'], correctIndex: 3, explanation: 'Smallest molar mass diffuses fastest.'},

  {id: 'q-c-11', classLevel: 'SS2', subject: 'chemistry', question: 'Which element is the most electronegative?', options: ['Oxygen', 'Chlorine', 'Fluorine', 'Sodium'], correctIndex: 2, explanation: 'Top-right halogen with highest electron pull.'},
  {id: 'q-c-12', classLevel: 'SS2', subject: 'chemistry', question: 'Find the oxidation number of S in H₂SO₄.', options: ['+2', '+4', '+6', '−2'], correctIndex: 2, explanation: '2(+1) + x + 4(−2) = 0 ⇒ x = +6.'},
  {id: 'q-c-13', classLevel: 'SS2', subject: 'chemistry', question: 'During electrolysis, oxidation always takes place at the:', options: ['Cathode', 'Anode', 'Salt bridge', 'Electrolyte'], correctIndex: 1, explanation: 'AN OX: Anode Oxidation.'},
  {id: 'q-c-14', classLevel: 'SS2', subject: 'chemistry', question: 'Value of 1 Faraday is:', options: ['9,650 C', '96,500 C', '965,000 C', '6.02 × 10²³ C'], correctIndex: 1, explanation: 'Charge on 1 mole of electrons.'},
  {id: 'q-c-15', classLevel: 'SS2', subject: 'chemistry', question: 'A reaction with ΔH < 0 is:', options: ['Endothermic', 'Exothermic', 'Reversible', 'Catalytic'], correctIndex: 1, explanation: 'Releases heat to surroundings.'},
  {id: 'q-c-16', classLevel: 'SS2', subject: 'chemistry', question: 'Catalyst used in the Haber process is:', options: ['V₂O₅', 'MnO₂', 'Iron (Fe)', 'Nickel'], correctIndex: 2, explanation: 'Finely divided iron speeds up NH₃ synthesis.'},
  {id: 'q-c-17', classLevel: 'SS2', subject: 'chemistry', question: 'Which drying agent is used for ammonia gas?', options: ['Conc. H₂SO₄', 'CaCl₂', 'Quicklime (CaO)', 'Silica gel'], correctIndex: 2, explanation: 'Acidic agents react with alkaline NH₃.'},
  {id: 'q-c-18', classLevel: 'SS2', subject: 'chemistry', question: 'Cu²⁺ ions give what color precipitate with NaOH?', options: ['White', 'Dirty green', 'Red-brown', 'Pale blue'], correctIndex: 3, explanation: 'Copper(II) hydroxide is pale blue.'},
  {id: 'q-c-19', classLevel: 'SS2', subject: 'chemistry', question: 'Which gas relights a glowing splint?', options: ['H₂', 'CO₂', 'O₂', 'NH₃'], correctIndex: 2, explanation: 'Standard confirmatory test for oxygen.'},
  {id: 'q-c-20', classLevel: 'SS2', subject: 'chemistry', question: 'Which reagent confirms chloride (Cl⁻) ions?', options: ['BaCl₂', 'Acidified AgNO₃', 'NaOH', 'Limewater'], correctIndex: 1, explanation: 'Gives white curdy AgCl precipitate.'},

  {id: 'q-c-21', classLevel: 'SS3', subject: 'chemistry', question: 'Alkenes undergo mainly:', options: ['Substitution', 'Addition', 'Combustion only', 'Neutralization'], correctIndex: 1, explanation: 'Double bond opens readily for addition.'},
  {id: 'q-c-22', classLevel: 'SS3', subject: 'chemistry', question: 'Reaction of ethanol with ethanoic acid produces:', options: ['Soap', 'Alkane', 'Ethyl ethanoate (ester)', 'Glucose'], correctIndex: 2, explanation: 'Esterification reaction.'},
  {id: 'q-c-23', classLevel: 'SS3', subject: 'chemistry', question: 'Alkaline hydrolysis of palm oil to make soap is called:', options: ['Fermentation', 'Saponification', 'Cracking', 'Polymerization'], correctIndex: 1, explanation: 'Yields soap + glycerol.'},
  {id: 'q-c-24', classLevel: 'SS3', subject: 'chemistry', question: 'Iodine turns starch:', options: ['Brick-red', 'Purple', 'Blue-black', 'Yellow'], correctIndex: 2, explanation: 'Classic starch indicator test.'},
  {id: 'q-c-25', classLevel: 'SS3', subject: 'chemistry', question: 'Aluminium is extracted industrially by:', options: ['Reduction with C', 'Electrolysis', 'Roasting in air', 'Filtration'], correctIndex: 1, explanation: 'Too reactive for carbon reduction.'},
  {id: 'q-c-26', classLevel: 'SS3', subject: 'chemistry', question: 'The molecular formula of benzene is:', options: ['C₆H₁₂', 'C₆H₆', 'C₆H₁₄', 'C₆H₁₀'], correctIndex: 1, explanation: 'Aromatic six-carbon ring.'},
  {id: 'q-c-27', classLevel: 'SS3', subject: 'chemistry', question: 'Conditions needed for iron to rust are:', options: ['Oil and air', 'Water and oxygen', 'Heat only', 'Sunlight only'], correctIndex: 1, explanation: 'Preventing either halts rust.'},
  {id: 'q-c-28', classLevel: 'SS3', subject: 'chemistry', question: 'During beta decay, the atomic number of a nucleus:', options: ['Decreases by 2', 'Decreases by 1', 'Increases by 1', 'Stays same'], correctIndex: 2, explanation: 'Neutron converts to proton + beta electron.'},
  {id: 'q-c-29', classLevel: 'SS3', subject: 'chemistry', question: 'Gas released during fermentation of glucose by yeast is:', options: ['O₂', 'H₂', 'CO₂', 'CH₄'], correctIndex: 2, explanation: 'Forms ethanol + CO₂.'},
  {id: 'q-c-30', classLevel: 'SS3', subject: 'chemistry', question: 'Primary gas responsible for acid rain is:', options: ['SO₂', 'N₂', 'O₂', 'Ar'], correctIndex: 0, explanation: 'Dissolves in rainwater forming acidic solutions.'},

  // ===================== BIOLOGY =====================
  {id: 'q-b-1', classLevel: 'SS1', subject: 'biology', question: 'Which organelle is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Vacuole'], correctIndex: 2, explanation: 'Site of aerobic respiration (ATP production).'},
  {id: 'q-b-2', classLevel: 'SS1', subject: 'biology', question: 'Which kingdom do mushrooms and yeast belong to?', options: ['Monera', 'Protista', 'Fungi', 'Plantae'], correctIndex: 2, explanation: 'Eukaryotes with chitin walls.'},
  {id: 'q-b-3', classLevel: 'SS1', subject: 'biology', question: 'Shrinkage of plant cell cytoplasm in salt water is called:', options: ['Turgidity', 'Plasmolysis', 'Diffusion', 'Osmoregulation'], correctIndex: 1, explanation: 'Water leaves cell by osmosis.'},
  {id: 'q-b-4', classLevel: 'SS1', subject: 'biology', question: 'Which mineral ion is essential to make chlorophyll?', options: ['Calcium', 'Magnesium', 'Sodium', 'Iodine'], correctIndex: 1, explanation: 'Deficiency causes chlorosis (yellowing).'},
  {id: 'q-b-5', classLevel: 'SS1', subject: 'biology', question: 'Malaria is transmitted by which vector?', options: ['Housefly', 'Tsetse fly', 'Female Anopheles mosquito', 'Cockroach'], correctIndex: 2, explanation: 'Carries Plasmodium parasite.'},
  {id: 'q-b-6', classLevel: 'SS1', subject: 'biology', question: 'Bacteria in legume root nodules that fix nitrogen are:', options: ['Rhizobium', 'Vibrio', 'Plasmodium', 'Amoeba'], correctIndex: 0, explanation: 'Symbiotic nitrogen-fixing bacteria.'},
  {id: 'q-b-7', classLevel: 'SS1', subject: 'biology', question: 'Which tissue connects bone to bone?', options: ['Tendon', 'Ligament', 'Cartilage', 'Muscle'], correctIndex: 1, explanation: 'Tendons connect muscle to bone.'},
  {id: 'q-b-8', classLevel: 'SS1', subject: 'biology', question: 'Where is bile produced?', options: ['Stomach', 'Pancreas', 'Liver', 'Kidney'], correctIndex: 2, explanation: 'Stored in the gall bladder.'},
  {id: 'q-b-9', classLevel: 'SS1', subject: 'biology', question: 'Plant vessel carrying water from roots to leaves is:', options: ['Phloem', 'Xylem', 'Cortex', 'Pith'], correctIndex: 1, explanation: 'Transports water and mineral salts.'},
  {id: 'q-b-10', classLevel: 'SS1', subject: 'biology', question: 'Percentage of energy passed to the next trophic level is roughly:', options: ['1%', '10%', '50%', '90%'], correctIndex: 1, explanation: 'Most energy is lost as heat.'},

  {id: 'q-b-11', classLevel: 'SS2', subject: 'biology', question: 'Which hormone lowers high blood sugar?', options: ['Adrenaline', 'Insulin', 'Glucagon', 'Thyroxine'], correctIndex: 1, explanation: 'Converts excess glucose into glycogen.'},
  {id: 'q-b-12', classLevel: 'SS2', subject: 'biology', question: 'Part of the brain controlling balance and posture is:', options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Hypothalamus'], correctIndex: 1, explanation: 'Coordinates voluntary muscles.'},
  {id: 'q-b-13', classLevel: 'SS2', subject: 'biology', question: 'After fertilization, the ovary develops into the:', options: ['Seed', 'Fruit', 'Root', 'Leaf'], correctIndex: 1, explanation: 'Ovule becomes the seed.'},
  {id: 'q-b-14', classLevel: 'SS2', subject: 'biology', question: 'Cell division that produces gametes is:', options: ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'], correctIndex: 1, explanation: 'Halves chromosome number.'},
  {id: 'q-b-15', classLevel: 'SS2', subject: 'biology', question: 'Mangrove trees possess stilt roots mainly to:', options: ['Store sugar', 'Support & breathe in mud', 'Attract insects', 'Stop fire'], correctIndex: 1, explanation: 'Adapted to waterlogged coastal delta soils.'},
  {id: 'q-b-16', classLevel: 'SS2', subject: 'biology', question: 'Which hormone controls water reabsorption in kidneys?', options: ['Insulin', 'ADH', 'Auxin', 'Estrogen'], correctIndex: 1, explanation: 'Antidiuretic hormone from pituitary.'},
  {id: 'q-b-17', classLevel: 'SS2', subject: 'biology', question: 'Plant growth hormone responsible for phototropism is:', options: ['Auxin', 'Insulin', 'Pepsin', 'Amylase'], correctIndex: 0, explanation: 'Elongates shaded stem cells.'},
  {id: 'q-b-18', classLevel: 'SS2', subject: 'biology', question: 'Respiratory organ in grasshoppers/insects is:', options: ['Gills', 'Lungs', 'Tracheal system', 'Skin'], correctIndex: 2, explanation: 'Air enters via spiracles.'},
  {id: 'q-b-19', classLevel: 'SS2', subject: 'biology', question: 'Which tool estimates plant density in a field?', options: ['Thermometer', 'Quadrat', 'Rain gauge', 'Potometer'], correctIndex: 1, explanation: 'Square sampling frame.'},
  {id: 'q-b-20', classLevel: 'SS2', subject: 'biology', question: 'Human diploid chromosome number is:', options: ['23', '44', '46', '48'], correctIndex: 2, explanation: '23 pairs in body cells.'},

  {id: 'q-b-21', classLevel: 'SS3', subject: 'biology', question: 'F₂ phenotypic ratio of a Mendelian monohybrid cross is:', options: ['1:1', '3:1', '1:2:1', '9:3:3:1'], correctIndex: 1, explanation: 'Three dominant to one recessive.'},
  {id: 'q-b-22', classLevel: 'SS3', subject: 'biology', question: 'Chance of two AS parents having an SS child is:', options: ['0%', '25%', '50%', '75%'], correctIndex: 1, explanation: '1 out of 4 outcomes in Punnett square.'},
  {id: 'q-b-23', classLevel: 'SS3', subject: 'biology', question: 'Which blood group is the universal recipient?', options: ['O', 'A', 'B', 'AB'], correctIndex: 3, explanation: 'Lacks anti-A and anti-B antibodies.'},
  {id: 'q-b-24', classLevel: 'SS3', subject: 'biology', question: 'Which organ converts excess amino acids into urea?', options: ['Kidney', 'Liver', 'Heart', 'Lungs'], correctIndex: 1, explanation: 'Via deamination.'},
  {id: 'q-b-25', classLevel: 'SS3', subject: 'biology', question: 'Which is an example of discontinuous variation?', options: ['Height', 'Weight', 'ABO blood group', 'Leaf length'], correctIndex: 2, explanation: 'Sharp non-overlapping categories.'},
  {id: 'q-b-26', classLevel: 'SS3', subject: 'biology', question: 'Light-sensitive inner layer of the eye is:', options: ['Iris', 'Cornea', 'Retina', 'Sclera'], correctIndex: 2, explanation: 'Contains rods and cones.'},
  {id: 'q-b-27', classLevel: 'SS3', subject: 'biology', question: 'Where does human fertilization occur?', options: ['Uterus', 'Oviduct (Fallopian tube)', 'Ovary', 'Vagina'], correctIndex: 1, explanation: 'Sperm meets ovum inside oviduct.'},
  {id: 'q-b-28', classLevel: 'SS3', subject: 'biology', question: 'Cotyledons push above soil in which germination type?', options: ['Hypogeal', 'Epigeal', 'Asexual', 'Vegetative'], correctIndex: 1, explanation: 'Seen in cowpea/beans.'},
  {id: 'q-b-29', classLevel: 'SS3', subject: 'biology', question: 'Antibiotics are effective ONLY against:', options: ['Viruses', 'Bacteria', 'Fungi only', 'All diseases'], correctIndex: 1, explanation: 'Do not cure viral flu or HIV.'},
  {id: 'q-b-30', classLevel: 'SS3', subject: 'biology', question: 'Honeybees communicate flower location using:', options: ['Singing', 'Waggle dance', 'Color change', 'Web building'], correctIndex: 1, explanation: 'Encodes distance and direction.'},

  // ===================== ENGLISH LANGUAGE =====================
  {id: 'q-e-1', classLevel: 'SS1', subject: 'english', question: 'Choose the correct verb: "Everyone in the hall ___ seated."', options: ['are', 'is', 'were', 'have'], correctIndex: 1, explanation: '"Everyone" takes a singular verb.'},
  {id: 'q-e-2', classLevel: 'SS1', subject: 'english', question: 'A formal letter closes with:', options: ['Yours sincerely,', 'Your friend,', 'Yours faithfully,', 'Love,'], correctIndex: 2, explanation: 'Followed by signature and full name.'},
  {id: 'q-e-3', classLevel: 'SS1', subject: 'english', question: 'Which article correctly fits "___ honest boy"?', options: ['a', 'an', 'the one', 'some'], correctIndex: 1, explanation: '"h" is silent, so it starts with a vowel sound.'},
  {id: 'q-e-4', classLevel: 'SS2', subject: 'english', question: 'Change to passive: "Ada wrote the letter."', options: ['The letter is written by Ada.', 'The letter was written by Ada.', 'Ada was written by the letter.', 'The letter wrote Ada.'], correctIndex: 1, explanation: 'Past simple active → was + past participle.'},
  {id: 'q-e-5', classLevel: 'SS2', subject: 'english', question: 'Which word has the same vowel sound as "seat"?', options: ['sit', 'sheep', 'bread', 'set'], correctIndex: 1, explanation: 'Both contain long /iː/.'},
  {id: 'q-e-6', classLevel: 'SS2', subject: 'english', question: 'Identify the silent letter in "receipt".', options: ['r', 'c', 'p', 't'], correctIndex: 2, explanation: 'Pronounced /rɪˈsiːt/.'},
  {id: 'q-e-7', classLevel: 'SS3', subject: 'english', question: 'What does "turn down an offer" mean?', options: ['Accept it', 'Reject it', 'Postpone it', 'Increase it'], correctIndex: 1, explanation: 'Common phrasal verb.'},
  {id: 'q-e-8', classLevel: 'SS3', subject: 'english', question: 'The idiom "burn the midnight oil" means:', options: ['Waste kerosene', 'Study late into the night', 'Sleep early', 'Cook dinner'], correctIndex: 1, explanation: 'Describes intense late-night study.'},
  {id: 'q-e-9', classLevel: 'SS3', subject: 'english', question: 'In emphatic stress, the right question contradicts:', options: ['First word', 'Last word', 'Capitalized word', 'Verb only'], correctIndex: 2, explanation: 'Every other word remains unchanged.'},
  {id: 'q-e-10', classLevel: 'SS3', subject: 'english', question: '"The classroom was a furnace" is a:', options: ['Simile', 'Metaphor', 'Irony', 'Pun'], correctIndex: 1, explanation: 'Direct comparison without like/as.'},

  // ===================== BASIC SCIENCE =====================
  {id: 'q-bs-1', classLevel: 'JSS1', subject: 'basic-science', question: 'Which gas forms about 78% of clean dry air?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], correctIndex: 1, explanation: 'Nitrogen is the most abundant gas in air.'},
  {id: 'q-bs-2', classLevel: 'JSS1', subject: 'basic-science', question: 'Example of a renewable energy source is:', options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'], correctIndex: 2, explanation: 'Replenished daily by sunlight.'},
  {id: 'q-bs-3', classLevel: 'JSS1', subject: 'basic-science', question: 'Changing liquid water directly to vapor below boiling point is:', options: ['Freezing', 'Evaporation', 'Melting', 'Sublimation'], correctIndex: 1, explanation: 'Happens at the liquid surface.'},
  {id: 'q-bs-4', classLevel: 'JSS2', subject: 'basic-science', question: 'A wheelbarrow is an example of which lever class?', options: ['First-class', 'Second-class', 'Third-class', 'Pulley'], correctIndex: 1, explanation: 'Load lies between fulcrum and effort.'},
  {id: 'q-bs-5', classLevel: 'JSS2', subject: 'basic-science', question: 'Work done pushing 10 N through 4 m is:', options: ['14 J', '2.5 J', '40 J', '400 J'], correctIndex: 2, explanation: 'W = F × d = 10 × 4 = 40 J.'},
  {id: 'q-bs-6', classLevel: 'JSS2', subject: 'basic-science', question: 'Severe protein deficiency in young children causes:', options: ['Rickets', 'Kwashiorkor', 'Scurvy', 'Malaria'], correctIndex: 1, explanation: 'Proteins build body tissues.'},
  {id: 'q-bs-7', classLevel: 'JSS3', subject: 'basic-science', question: 'During a solar eclipse, which body sits in the middle?', options: ['Sun', 'Moon', 'Earth', 'Mars'], correctIndex: 1, explanation: 'Moon blocks sunlight from hitting Earth.'},
  {id: 'q-bs-8', classLevel: 'JSS3', subject: 'basic-science', question: 'Which device melts to stop dangerous excess current?', options: ['Switch', 'Fuse', 'Plug', 'Bulb'], correctIndex: 1, explanation: 'Safety device wired on the live line.'},
  {id: 'q-bs-9', classLevel: 'JSS3', subject: 'basic-science', question: 'Which atmospheric layer blocks harmful UV rays?', options: ['Troposphere', 'Ozone layer', 'Exosphere', 'Mantle'], correctIndex: 1, explanation: 'O₃ shield in the stratosphere.'},
  {id: 'q-bs-10', classLevel: 'SS1', subject: 'basic-science', question: 'To avoid parallax error when reading a ruler, keep your eye:', options: ['Far left', 'Far right', 'Directly above mark', 'Closed'], correctIndex: 2, explanation: 'Perpendicular viewing eliminates offset.'},
];

export function buildQuizQuestions(classLevel: ClassLevel, subject: SubjectId, count = 10): QuizQuestion[] {
  // Prioritize exact class + subject matches first
  const exact = QUIZ_BANK.filter((q) => q.classLevel === classLevel && q.subject === subject);
  // Next pull same subject from other classes (useful for JSS / English / Basic Science)
  const sameSubject = QUIZ_BANK.filter((q) => q.subject === subject && q.classLevel !== classLevel);
  // Fallback pool if ever short
  const others = QUIZ_BANK.filter((q) => q.subject !== subject);

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const combined = [...shuffle(exact), ...shuffle(sameSubject), ...shuffle(others)];
  return combined.slice(0, count);
}
