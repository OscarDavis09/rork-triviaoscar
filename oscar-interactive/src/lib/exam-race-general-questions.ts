export type GeneralExamRaceQuestion = {
  subject: string;
  level: "GCSE" | "A-level";
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

export const GENERAL_EXAM_RACE_QUESTIONS: GeneralExamRaceQuestion[] = [
  // GCSE
  { subject: "Maths", level: "GCSE", question: "What is 15% of 200?", answers: ["20", "25", "30", "35"], correct: 2, explanation: "15% of 200 = 0.15 × 200 = 30." },
  { subject: "Maths", level: "GCSE", question: "Solve: 3x + 7 = 22.", answers: ["3", "5", "7", "9"], correct: 1, explanation: "Subtract 7, then divide by 3. x = 5." },
  { subject: "English", level: "GCSE", question: "What is a metaphor?", answers: ["A direct comparison", "An exaggeration", "A sound word", "A repeated vowel"], correct: 0, explanation: "A metaphor describes something as something else to create meaning." },
  { subject: "English", level: "GCSE", question: "Which word is an adjective?", answers: ["Quickly", "Beautiful", "Running", "Happiness"], correct: 1, explanation: "Beautiful is an adjective because it describes a noun." },
  { subject: "Biology", level: "GCSE", question: "Where does aerobic respiration mainly take place?", answers: ["Nucleus", "Ribosome", "Mitochondria", "Cell membrane"], correct: 2, explanation: "Aerobic respiration takes place mainly in the mitochondria." },
  { subject: "Biology", level: "GCSE", question: "What is the function of red blood cells?", answers: ["Fight infection", "Carry oxygen", "Clot blood", "Produce hormones"], correct: 1, explanation: "Haemoglobin in red blood cells binds to and transports oxygen." },
  { subject: "Chemistry", level: "GCSE", question: "What is the chemical symbol for sodium?", answers: ["S", "So", "Na", "N"], correct: 2, explanation: "Sodium has the chemical symbol Na." },
  { subject: "Chemistry", level: "GCSE", question: "What is the pH of a neutral solution at room temperature?", answers: ["0", "5", "7", "14"], correct: 2, explanation: "A neutral solution has a pH of 7." },
  { subject: "Physics", level: "GCSE", question: "What is the unit of electrical current?", answers: ["Volt", "Ampere", "Ohm", "Watt"], correct: 1, explanation: "Electrical current is measured in amperes (A)." },
  { subject: "Physics", level: "GCSE", question: "What is the equation for speed?", answers: ["Distance ÷ time", "Mass × acceleration", "Force ÷ area", "Energy × time"], correct: 0, explanation: "Speed = distance travelled divided by time taken." },

  // A-level
  { subject: "Maths", level: "A-level", question: "Differentiate y = 3x² + 4x.", answers: ["6x + 4", "3x + 4", "6x² + 4", "3x² + 4"], correct: 0, explanation: "Using the power rule, dy/dx = 6x + 4." },
  { subject: "Maths", level: "A-level", question: "What is the integral of 2x?", answers: ["2", "x² + C", "2x² + C", "x + C"], correct: 1, explanation: "Integrating 2x gives x² + C." },
  { subject: "English", level: "A-level", question: "What is dramatic irony?", answers: ["The audience knows more than a character", "A humorous metaphor", "An unexpected rhyme", "A change in narrator"], correct: 0, explanation: "Dramatic irony occurs when the audience knows something a character does not." },
  { subject: "English", level: "A-level", question: "What is a semantic field?", answers: ["A type of rhyme", "A group of related words", "A narrative viewpoint", "A sentence structure"], correct: 1, explanation: "A semantic field is a group of words linked by meaning." },
  { subject: "Biology", level: "A-level", question: "Which enzyme joins Okazaki fragments?", answers: ["Amylase", "DNA ligase", "Lipase", "Catalase"], correct: 1, explanation: "DNA ligase joins Okazaki fragments during DNA replication." },
  { subject: "Biology", level: "A-level", question: "What is the role of ATP in cells?", answers: ["Store genetic information", "Provide immediate energy", "Transport oxygen", "Digest proteins"], correct: 1, explanation: "ATP acts as an immediate energy source for cellular processes." },
  { subject: "Chemistry", level: "A-level", question: "What is the oxidation state of sulfur in H₂SO₄?", answers: ["+2", "+4", "+6", "-2"], correct: 2, explanation: "Two hydrogen atoms total +2 and four oxygens total -8, so sulfur is +6." },
  { subject: "Chemistry", level: "A-level", question: "What is the shape of a methane molecule?", answers: ["Linear", "Trigonal planar", "Tetrahedral", "Pyramidal"], correct: 2, explanation: "Four bonding pairs repel equally, giving methane a tetrahedral shape." },
  { subject: "Physics", level: "A-level", question: "What is the SI unit of magnetic flux density?", answers: ["Tesla", "Weber", "Henry", "Farad"], correct: 0, explanation: "Magnetic flux density is measured in teslas (T)." },
  { subject: "Physics", level: "A-level", question: "What is the gradient of a displacement-time graph?", answers: ["Acceleration", "Velocity", "Force", "Momentum"], correct: 1, explanation: "The gradient of a displacement-time graph gives velocity." },

  // Additional GCSE questions
  { subject: "Maths", level: "GCSE", question: "A jacket costs £80 and is reduced by 25%. What is the sale price?", answers: ["£55", "£60", "£65", "£70"], correct: 1, explanation: "25% of £80 is £20. Subtract the reduction: £80 − £20 = £60." },
  { subject: "Maths", level: "GCSE", question: "What is the area of a triangle with base 10 cm and height 6 cm?", answers: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], correct: 1, explanation: "Area of a triangle = ½ × base × perpendicular height = ½ × 10 × 6 = 30 cm²." },
  { subject: "Maths", level: "GCSE", question: "Simplify 4a + 3b − a + 2b.", answers: ["3a + 5b", "5a + 3b", "3a + b", "7ab"], correct: 0, explanation: "Collect like terms: 4a − a = 3a and 3b + 2b = 5b." },
  { subject: "Maths", level: "GCSE", question: "A fair six-sided die is rolled. What is the probability of rolling an even number?", answers: ["1/6", "1/3", "1/2", "2/3"], correct: 2, explanation: "The even outcomes are 2, 4 and 6: three outcomes out of six, so 3/6 = 1/2." },
  { subject: "Maths", level: "GCSE", question: "What is the value of 2³ × 2²?", answers: ["2⁵", "2⁶", "4⁵", "2"], correct: 0, explanation: "When multiplying powers with the same base, add the indices: 2³ × 2² = 2⁵." },
  { subject: "Maths", level: "GCSE", question: "The angles in a triangle are 48°, 67° and x°. Find x.", answers: ["55°", "65°", "75°", "85°"], correct: 1, explanation: "Angles in a triangle sum to 180°. Therefore x = 180 − 48 − 67 = 65°." },
  { subject: "Maths", level: "GCSE", question: "Write 0.00042 in standard form.", answers: ["4.2 × 10⁻³", "4.2 × 10⁻⁴", "42 × 10⁻⁴", "4.2 × 10⁴"], correct: 1, explanation: "Move the decimal point four places right to make 4.2, so the power is 10⁻⁴." },
  { subject: "Maths", level: "GCSE", question: "A car travels 150 km in 2.5 hours. What is its average speed?", answers: ["50 km/h", "55 km/h", "60 km/h", "65 km/h"], correct: 2, explanation: "Average speed = distance ÷ time = 150 ÷ 2.5 = 60 km/h." },

  { subject: "English", level: "GCSE", question: "What is personification?", answers: ["Giving human qualities to something non-human", "Repeating a consonant sound", "A comparison using 'like' or 'as'", "An extreme exaggeration"], correct: 0, explanation: "Personification gives human actions, feelings or qualities to animals, objects or ideas." },
  { subject: "English", level: "GCSE", question: "Which technique is used in the phrase 'silver stars shimmer'?", answers: ["Assonance", "Alliteration", "Onomatopoeia", "Oxymoron"], correct: 1, explanation: "The repeated initial 's' sound is alliteration." },
  { subject: "English", level: "GCSE", question: "What is the purpose of a rhetorical question?", answers: ["To request detailed information", "To introduce a quotation", "To make the reader consider a point", "To show a character is confused"], correct: 2, explanation: "A rhetorical question is asked for effect rather than to receive an answer, often encouraging reflection." },
  { subject: "English", level: "GCSE", question: "Which word is a verb in the sentence 'The exhausted runner stumbled home'?", answers: ["exhausted", "runner", "stumbled", "home"], correct: 2, explanation: "'Stumbled' is the verb: it describes the action performed by the subject." },
  { subject: "English", level: "GCSE", question: "What is a simile?", answers: ["A comparison using 'like' or 'as'", "A direct statement that something is something else", "A repeated phrase", "A contradiction in terms"], correct: 0, explanation: "A simile compares two things explicitly, commonly using 'like' or 'as'." },
  { subject: "English", level: "GCSE", question: "What does pathetic fallacy involve?", answers: ["A narrator who cannot be trusted", "Weather or nature reflecting a mood", "A sudden change in tense", "A humorous ending"], correct: 1, explanation: "Pathetic fallacy gives the natural world or weather human emotions, often reflecting the atmosphere." },
  { subject: "English", level: "GCSE", question: "Which sentence uses a subordinate clause?", answers: ["The bell rang.", "Maya ran and Sam walked.", "Although it was raining, we continued.", "The bright, yellow sun shone."], correct: 2, explanation: "'Although it was raining' is a subordinate clause because it depends on the main clause to complete its meaning." },
  { subject: "English", level: "GCSE", question: "What is the effect of using a short sentence after a long description?", answers: ["It always creates comedy", "It can create emphasis or tension", "It removes the narrative voice", "It changes the point of view"], correct: 1, explanation: "A short sentence can stand out after longer sentences, creating emphasis, pace or tension depending on context." },

  { subject: "Biology", level: "GCSE", question: "Which part of a plant cell contains chlorophyll?", answers: ["Nucleus", "Chloroplast", "Vacuole", "Cell wall"], correct: 1, explanation: "Chlorophyll is the green pigment in chloroplasts that absorbs light energy for photosynthesis." },
  { subject: "Biology", level: "GCSE", question: "What are the products of photosynthesis?", answers: ["Glucose and oxygen", "Carbon dioxide and water", "Glucose and carbon dioxide", "Oxygen and water"], correct: 0, explanation: "Photosynthesis uses carbon dioxide and water to produce glucose and oxygen, using light energy." },
  { subject: "Biology", level: "GCSE", question: "Which blood vessels carry blood away from the heart?", answers: ["Veins", "Capillaries", "Arteries", "Alveoli"], correct: 2, explanation: "Arteries carry blood away from the heart. Their thick, elastic walls withstand high pressure." },
  { subject: "Biology", level: "GCSE", question: "What is the role of enzymes in digestion?", answers: ["They absorb nutrients", "They speed up the breakdown of large molecules", "They transport oxygen", "They produce bile"], correct: 1, explanation: "Digestive enzymes are biological catalysts that break large, insoluble molecules into smaller, soluble ones." },
  { subject: "Biology", level: "GCSE", question: "Where does gas exchange take place in the lungs?", answers: ["Bronchi", "Trachea", "Alveoli", "Diaphragm"], correct: 2, explanation: "Gas exchange occurs in the alveoli, which have thin walls and a large surface area." },
  { subject: "Biology", level: "GCSE", question: "What is a gene?", answers: ["A section of DNA that codes for a protein or functional product", "A type of cell", "A whole chromosome", "A chemical used in respiration"], correct: 0, explanation: "A gene is a section of DNA containing instructions for a protein or functional RNA product." },
  { subject: "Biology", level: "GCSE", question: "Which process produces genetically identical cells for growth and repair?", answers: ["Meiosis", "Fertilisation", "Mitosis", "Diffusion"], correct: 2, explanation: "Mitosis produces two genetically identical daughter cells with the same chromosome number as the parent cell." },
  { subject: "Biology", level: "GCSE", question: "What is the main function of the small intestine?", answers: ["Produce red blood cells", "Absorb digested nutrients", "Store urine", "Filter air"], correct: 1, explanation: "The small intestine absorbs digested nutrients into the blood; its villi provide a large surface area." },

  { subject: "Chemistry", level: "GCSE", question: "What is the formula for water?", answers: ["HO", "H₂O", "H₂O₂", "OH₂₂"], correct: 1, explanation: "A water molecule contains two hydrogen atoms bonded to one oxygen atom: H₂O." },
  { subject: "Chemistry", level: "GCSE", question: "What is formed when an acid reacts with a metal?", answers: ["Salt and hydrogen", "Salt and oxygen", "Water and carbon dioxide", "Only water"], correct: 0, explanation: "Acid + metal → salt + hydrogen gas." },
  { subject: "Chemistry", level: "GCSE", question: "Which subatomic particle has a negative charge?", answers: ["Proton", "Neutron", "Electron", "Nucleus"], correct: 2, explanation: "Electrons have a relative charge of −1; protons are +1 and neutrons are neutral." },
  { subject: "Chemistry", level: "GCSE", question: "What is the relative charge of a neutron?", answers: ["−1", "0", "+1", "+2"], correct: 1, explanation: "A neutron has no electrical charge, so its relative charge is zero." },
  { subject: "Chemistry", level: "GCSE", question: "What type of bonding occurs between oppositely charged ions?", answers: ["Covalent", "Metallic", "Ionic", "Hydrogen"], correct: 2, explanation: "Ionic bonding is the electrostatic attraction between oppositely charged ions." },
  { subject: "Chemistry", level: "GCSE", question: "Which gas turns limewater cloudy?", answers: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"], correct: 2, explanation: "Carbon dioxide reacts with limewater to form insoluble calcium carbonate, making it cloudy." },
  { subject: "Chemistry", level: "GCSE", question: "What happens to particles when a substance is heated?", answers: ["They usually gain kinetic energy", "They lose all mass", "They stop moving", "Their nuclei split"], correct: 0, explanation: "Heating usually increases particles' average kinetic energy, so they move or vibrate faster." },
  { subject: "Chemistry", level: "GCSE", question: "What is the formula of carbon dioxide?", answers: ["CO", "CO₂", "C₂O", "C₂O₂"], correct: 1, explanation: "Carbon dioxide contains one carbon atom and two oxygen atoms, giving the formula CO₂." },

  { subject: "Physics", level: "GCSE", question: "What is the unit of force?", answers: ["Joule", "Newton", "Watt", "Pascal"], correct: 1, explanation: "Force is measured in newtons (N)." },
  { subject: "Physics", level: "GCSE", question: "Which equation links force, mass and acceleration?", answers: ["F = m × a", "F = m ÷ a", "F = a ÷ m", "F = m + a"], correct: 0, explanation: "Newton's second law states that resultant force equals mass multiplied by acceleration." },
  { subject: "Physics", level: "GCSE", question: "What happens to current in a series circuit?", answers: ["It is the same at every point", "It is divided between components", "It is zero after each resistor", "It doubles after a lamp"], correct: 0, explanation: "In a series circuit there is only one path, so the current is the same through every component." },
  { subject: "Physics", level: "GCSE", question: "Which type of energy store increases when an object is lifted?", answers: ["Chemical", "Gravitational potential", "Nuclear", "Elastic"], correct: 1, explanation: "Lifting an object increases its gravitational potential energy store." },
  { subject: "Physics", level: "GCSE", question: "What is the approximate speed of sound in air?", answers: ["3 m/s", "30 m/s", "330 m/s", "3,000 m/s"], correct: 2, explanation: "The speed of sound in air is approximately 330–343 m/s, depending on conditions." },
  { subject: "Physics", level: "GCSE", question: "What is the equation for density?", answers: ["Mass × volume", "Mass ÷ volume", "Volume ÷ mass", "Weight ÷ distance"], correct: 1, explanation: "Density = mass ÷ volume. A common unit is kg/m³." },
  { subject: "Physics", level: "GCSE", question: "What happens to the resistance of a typical metal wire as its temperature increases?", answers: ["It usually increases", "It always becomes zero", "It usually decreases to zero", "It stays exactly constant"], correct: 0, explanation: "As a metal heats up, its ions vibrate more, making it harder for electrons to flow and increasing resistance." },
  { subject: "Physics", level: "GCSE", question: "Which radiation is the most ionising?", answers: ["Alpha", "Beta", "Gamma", "Visible light"], correct: 0, explanation: "Alpha radiation is the most ionising of the three common nuclear radiations, although it is the least penetrating." },

  // Additional A-level questions
  { subject: "Maths", level: "A-level", question: "Differentiate y = sin x.", answers: ["cos x", "−cos x", "sin x", "−sin x"], correct: 0, explanation: "The derivative of sin x with respect to x is cos x (with angles measured in radians)." },
  { subject: "Maths", level: "A-level", question: "What is the value of ∫₀² 3x² dx?", answers: ["4", "6", "8", "12"], correct: 2, explanation: "An antiderivative is x³. Evaluating from 0 to 2 gives 2³ − 0³ = 8." },
  { subject: "Maths", level: "A-level", question: "What is the discriminant of ax² + bx + c?", answers: ["b² − 4ac", "b² + 4ac", "4ac − b", "a² − 4bc"], correct: 0, explanation: "The discriminant is b² − 4ac. It determines the number and type of roots of a quadratic." },
  { subject: "Maths", level: "A-level", question: "If X is normally distributed, what proportion lies within approximately one standard deviation of the mean?", answers: ["50%", "68%", "95%", "99.7%"], correct: 1, explanation: "The empirical rule states that approximately 68% of values lie within one standard deviation of the mean." },
  { subject: "Maths", level: "A-level", question: "What is the modulus of the complex number 3 + 4i?", answers: ["4", "5", "7", "25"], correct: 1, explanation: "The modulus is √(3² + 4²) = √25 = 5." },
  { subject: "Maths", level: "A-level", question: "What is the sum of the first n positive integers?", answers: ["n²", "n(n + 1)/2", "n(n − 1)", "2n + 1"], correct: 1, explanation: "The sum 1 + 2 + … + n is n(n + 1)/2." },
  { subject: "Maths", level: "A-level", question: "What is the derivative of eˣ?", answers: ["xeˣ", "eˣ", "ln x", "1/x"], correct: 1, explanation: "The exponential function eˣ is its own derivative." },
  { subject: "Maths", level: "A-level", question: "For independent events A and B, how is P(A and B) calculated?", answers: ["P(A) + P(B)", "P(A) − P(B)", "P(A) × P(B)", "P(A) ÷ P(B)"], correct: 2, explanation: "For independent events, the probability of both occurring is the product P(A)P(B)." },

  { subject: "English", level: "A-level", question: "What is an unreliable narrator?", answers: ["A narrator whose account may not be trustworthy", "A narrator who speaks in the past tense", "A narrator who knows every character's thoughts", "A narrator who never appears in the text"], correct: 0, explanation: "An unreliable narrator's account may be distorted, incomplete or misleading, so readers question their version of events." },
  { subject: "English", level: "A-level", question: "What is deixis?", answers: ["Language whose meaning depends on context", "A type of poetic metre", "A repeated consonant", "A contrast between two characters"], correct: 0, explanation: "Deictic expressions such as 'here', 'now' and 'you' rely on the context of the utterance." },
  { subject: "English", level: "A-level", question: "What does intertextuality describe?", answers: ["The relationship between a text and other texts", "The number of chapters in a novel", "A text with no narrator", "A poem without a rhyme scheme"], correct: 0, explanation: "Intertextuality occurs when a text references, echoes or reshapes other texts and cultural works." },
  { subject: "English", level: "A-level", question: "In literary analysis, what is an extended metaphor?", answers: ["A metaphor developed across several lines or passages", "A comparison using 'like'", "A deliberately incorrect quotation", "A repeated punctuation mark"], correct: 0, explanation: "An extended metaphor sustains and develops a figurative comparison over a longer section of a text." },
  { subject: "English", level: "A-level", question: "What is a dramatic monologue?", answers: ["A speech by a character that reveals their perspective", "A conversation between two narrators", "A poem with no speaker", "A stage direction"], correct: 0, explanation: "A dramatic monologue presents one speaker addressing a listener, often revealing character indirectly." },
  { subject: "English", level: "A-level", question: "What is the effect of analepsis in narrative structure?", answers: ["It moves the narrative back to an earlier event", "It predicts a future event", "It removes the narrator", "It changes prose into verse"], correct: 0, explanation: "Analepsis is a flashback: the narrative moves back to an event that occurred earlier." },
  { subject: "English", level: "A-level", question: "What is pragmatics concerned with?", answers: ["How context shapes meaning", "The spelling of individual words only", "The history of punctuation", "The number of syllables in a word"], correct: 0, explanation: "Pragmatics studies how speakers and listeners use context to interpret intended meaning." },
  { subject: "English", level: "A-level", question: "What is juxtaposition?", answers: ["Placing contrasting ideas or images close together", "Repeating a word at the start of lines", "A comparison using 'as'", "A poem's regular beat"], correct: 0, explanation: "Juxtaposition places contrasting elements near each other so their differences become more noticeable." },

  { subject: "Biology", level: "A-level", question: "Which enzyme synthesises RNA during transcription?", answers: ["DNA polymerase", "RNA polymerase", "DNA ligase", "ATP synthase"], correct: 1, explanation: "RNA polymerase builds an RNA strand using a DNA template during transcription." },
  { subject: "Biology", level: "A-level", question: "What is the role of a competitive inhibitor?", answers: ["It binds to the active site", "It permanently destroys the enzyme", "It increases substrate concentration", "It changes the gene sequence"], correct: 0, explanation: "A competitive inhibitor competes with the substrate for the enzyme's active site." },
  { subject: "Biology", level: "A-level", question: "Which process produces four haploid cells from one diploid cell?", answers: ["Mitosis", "Meiosis", "Binary fission", "Translation"], correct: 1, explanation: "Meiosis involves two divisions and typically produces four genetically varied haploid cells." },
  { subject: "Biology", level: "A-level", question: "What is the function of a promoter region in DNA?", answers: ["It is where RNA polymerase and transcription factors bind", "It terminates translation", "It joins amino acids", "It breaks down glucose"], correct: 0, explanation: "A promoter is a DNA sequence where the transcription machinery assembles to begin transcription." },
  { subject: "Biology", level: "A-level", question: "Which type of immunity involves the production of antibodies by B lymphocytes?", answers: ["Cell-mediated immunity", "Humoral immunity", "Passive transport", "Innate physical defence"], correct: 1, explanation: "Humoral immunity involves B lymphocytes differentiating into plasma cells that secrete antibodies." },
  { subject: "Biology", level: "A-level", question: "What is the effect of a decrease in water potential outside a plant cell?", answers: ["Water enters by osmosis", "Water leaves by osmosis", "The cell gains chloroplasts", "Active transport stops permanently"], correct: 1, explanation: "Water moves by osmosis from higher water potential to lower water potential, so it leaves the cell." },
  { subject: "Biology", level: "A-level", question: "Where does the Krebs cycle take place in eukaryotic cells?", answers: ["Cytoplasm", "Mitochondrial matrix", "Nucleus", "Ribosome"], correct: 1, explanation: "The Krebs cycle takes place in the mitochondrial matrix in eukaryotic cells." },
  { subject: "Biology", level: "A-level", question: "What does natural selection act upon directly?", answers: ["Phenotypes that affect reproductive success", "Only acquired characteristics", "An organism's intentions", "All mutations equally"], correct: 0, explanation: "Selection acts on expressed characteristics; inherited genetic variation can therefore change in frequency across generations." },

  { subject: "Chemistry", level: "A-level", question: "What is the shape of an ammonia molecule, NH₃?", answers: ["Trigonal planar", "Trigonal pyramidal", "Tetrahedral", "Linear"], correct: 1, explanation: "Ammonia has three bonding pairs and one lone pair around nitrogen, giving a trigonal pyramidal shape." },
  { subject: "Chemistry", level: "A-level", question: "What is the unit of the rate constant for a first-order reaction?", answers: ["mol dm⁻³ s⁻¹", "s⁻¹", "dm³ mol⁻¹ s⁻¹", "mol⁻¹ dm³"], correct: 1, explanation: "For a first-order reaction, rate = k[A], so k has units of reciprocal time, commonly s⁻¹." },
  { subject: "Chemistry", level: "A-level", question: "What is the conjugate base of H₂SO₄ after it loses one proton?", answers: ["SO₄²⁻", "HSO₄⁻", "H₃SO₄⁺", "S²⁻"], correct: 1, explanation: "Removing one H⁺ from H₂SO₄ produces the hydrogensulfate ion, HSO₄⁻." },
  { subject: "Chemistry", level: "A-level", question: "What does a catalyst do to the activation energy of a reaction?", answers: ["Increases it", "Decreases it by providing an alternative pathway", "Leaves it unchanged but raises enthalpy", "Makes it zero in every reaction"], correct: 1, explanation: "A catalyst provides an alternative reaction pathway with a lower activation energy." },
  { subject: "Chemistry", level: "A-level", question: "Which species is oxidised in the reaction Mg + Cu²⁺ → Mg²⁺ + Cu?", answers: ["Mg", "Cu²⁺", "Mg²⁺", "Cu"], correct: 0, explanation: "Magnesium loses two electrons to form Mg²⁺, so magnesium is oxidised." },
  { subject: "Chemistry", level: "A-level", question: "What is the role of a buffer solution?", answers: ["To resist changes in pH", "To make every solution neutral", "To increase reaction rate", "To remove all ions"], correct: 0, explanation: "A buffer contains a weak acid/base and its conjugate partner, allowing it to resist pH changes when small amounts of acid or alkali are added." },
  { subject: "Chemistry", level: "A-level", question: "What is the molecular formula of benzene?", answers: ["C₆H₆", "C₆H₁₂", "C₅H₆", "C₆H₁₄"], correct: 0, explanation: "Benzene is a six-carbon aromatic ring with molecular formula C₆H₆." },
  { subject: "Chemistry", level: "A-level", question: "In an exothermic reaction, what is the sign of the enthalpy change?", answers: ["Positive", "Negative", "Always zero", "It has no sign"], correct: 1, explanation: "An exothermic reaction releases heat to the surroundings, so the system's enthalpy change is negative." },

  { subject: "Physics", level: "A-level", question: "What is the equation linking momentum, mass and velocity?", answers: ["p = mv", "p = m/v", "p = ½mv²", "p = Fv"], correct: 0, explanation: "Momentum is the product of mass and velocity: p = mv." },
  { subject: "Physics", level: "A-level", question: "What is the gradient of a velocity-time graph?", answers: ["Displacement", "Acceleration", "Momentum", "Power"], correct: 1, explanation: "The gradient of a velocity-time graph gives acceleration." },
  { subject: "Physics", level: "A-level", question: "What is the SI unit of capacitance?", answers: ["Farad", "Tesla", "Weber", "Ohm"], correct: 0, explanation: "Capacitance is measured in farads (F), equivalent to coulombs per volt." },
  { subject: "Physics", level: "A-level", question: "What is the condition for simple harmonic motion?", answers: ["Acceleration is proportional to displacement and directed towards equilibrium", "Velocity is constant", "Force is always zero", "Displacement increases exponentially"], correct: 0, explanation: "In SHM, acceleration is proportional to displacement from equilibrium and acts in the opposite direction: a = −ω²x." },
  { subject: "Physics", level: "A-level", question: "What happens to the de Broglie wavelength when a particle's momentum increases?", answers: ["It increases", "It decreases", "It stays constant", "It becomes zero"], correct: 1, explanation: "The de Broglie relation is λ = h/p, so wavelength decreases as momentum increases." },
  { subject: "Physics", level: "A-level", question: "Which law explains why the induced emf opposes the change causing it?", answers: ["Hooke's law", "Lenz's law", "Boyle's law", "Snell's law"], correct: 1, explanation: "Lenz's law states that the induced effect acts in a direction that opposes the change in magnetic flux producing it." },
  { subject: "Physics", level: "A-level", question: "What is the relationship between peak voltage and rms voltage for a sinusoidal AC supply?", answers: ["Vᵣₘₛ = V₀", "Vᵣₘₛ = V₀/√2", "Vᵣₘₛ = √2V₀", "Vᵣₘₛ = 2V₀"], correct: 1, explanation: "For a sinusoidal alternating voltage, the rms value is the peak value divided by √2." },
  { subject: "Physics", level: "A-level", question: "What does the area under a force-displacement graph represent?", answers: ["Power", "Work done", "Momentum", "Acceleration"], correct: 1, explanation: "Work done by a force is the area under a force-displacement graph." },

];

export function isEditableGeneralExamRaceBank(value: unknown): value is GeneralExamRaceQuestion[] {
  return Array.isArray(value) && value.length > 0 && value.every((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false;
    const question = item as Record<string, unknown>;
    const answers = question.answers;
    const correct = question.correct;
    return typeof question.subject === "string"
      && (question.level === "GCSE" || question.level === "A-level")
      && typeof question.question === "string"
      && typeof question.explanation === "string"
      && Array.isArray(answers) && answers.length === 4 && answers.every((answer) => typeof answer === "string")
      && typeof correct === "number" && Number.isInteger(correct) && correct >= 0 && correct < 4;
  });
}

export function getEditableGeneralExamRaceBank(value: unknown): GeneralExamRaceQuestion[] {
  if (!Array.isArray(value)) return GENERAL_EXAM_RACE_QUESTIONS;
  const merged = GENERAL_EXAM_RACE_QUESTIONS.map((question, index) => {
    const item = value[index];
    if (!item || typeof item !== "object" || Array.isArray(item)) return question;
    const fields = item as Record<string, unknown>;
    const answerOverrides = fields.answers;
    const answers = Array.isArray(answerOverrides)
      ? question.answers.map((answer, answerIndex) => typeof answerOverrides[answerIndex] === "string" ? answerOverrides[answerIndex] as string : answer)
      : question.answers;
    const otherFields = { ...fields };
    delete otherFields.answers;
    return { ...question, ...otherFields, answers };
  });
  return isEditableGeneralExamRaceBank(merged) ? merged : GENERAL_EXAM_RACE_QUESTIONS;
}
