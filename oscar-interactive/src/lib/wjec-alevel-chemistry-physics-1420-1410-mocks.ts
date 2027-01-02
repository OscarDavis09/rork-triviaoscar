import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Draft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildUnit(subject: "Chemistry" | "Physics", code: "1410QS" | "1420QS", number: number, title: string, duration: number, marks: number, topics: string[], questions: Draft[], sourceMaterial?: { title: string; text: string }[], suffix = ""): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== marks) throw new Error("WJEC " + code + " Unit " + number + (suffix ? " " + suffix : "") + ": " + total + " marks, expected " + marks);
  return {
    id: "wjec-alevel-" + code.toLowerCase() + "-unit-" + number + (suffix ? "-" + suffix : ""),
    title,
    qualification: "A-level",
    board: "WJEC",
    subject,
    specificationCode: code,
    specificationReferenceUrl: subject === "Chemistry"
      ? "https://www.wjec.co.uk/qualifications/chemistry-as-a-level/"
      : "https://www.wjec.co.uk/qualifications/physics-as-a-level/",
    paperNumber: number,
    tier: "Not applicable",
    durationMinutes: duration,
    maximumMarks: marks,
    topics,
    questionTypes: ["Structured response", "Extended response", "Calculations", "Data analysis", "Practical methods"],
    ...(sourceMaterial ? { sourceMaterial } : {}),
    questions: questions.map((question, index) => ({
      ...question,
      id: "wjec-" + code.toLowerCase() + "-u" + number + (suffix ? "-" + suffix : "") + "-q" + String(index + 1).padStart(2, "0"),
    })),
  };
}

const chemistryUnit1 = buildUnit("Chemistry", "1410QS", 1, "The Language of Chemistry, Structure of Matter and Simple Reactions", 90, 80,
  ["Formulae and equations", "Atomic structure", "Bonding", "The mole", "Acids and bases", "Redox"],
  [
    { title:"1. Formulae and the mole", topic:"The mole", type:"calculation", marks:20, prompt:"A 2.50 g sample of hydrated magnesium sulfate, MgSO₄·xH₂O, is heated to constant mass. The anhydrous residue has mass 1.22 g. Calculate x and explain why heating to constant mass is important.", guidance:"M(MgSO₄)=120.4; n salt=1.22/120.4≈0.0101 mol; water mass=1.28 g, n water≈0.0711 mol; ratio≈7:1, so x=7; constant mass confirms water removal is complete. Up to 20." },
    { title:"2. Atomic structure and bonding", topic:"Atomic structure and bonding", type:"long", marks:20, prompt:"Explain how electron configurations and periodic trends account for the reactions of Group 1 and Group 7 elements. Compare ionic bonding in sodium chloride with covalent bonding in chlorine and explain how bonding relates to physical properties.", guidance:"Credit shells/subshells and valence electrons; Group 1 loses one electron and reactivity increases down group; halogens gain one electron and reactivity decreases down group; ionic electron transfer/electrostatic lattice; covalent shared pair; melting point/conductivity/physical state links. Up to 20." },
    { title:"3. Acids, bases and salts", topic:"Acids and bases", type:"calculation", marks:20, prompt:"A 25.0 cm³ sample of 0.120 mol dm⁻³ sodium hydroxide is neutralised by 20.0 cm³ of hydrochloric acid. Calculate the acid concentration. Write the ionic equation for neutralisation and explain why the pH at the equivalence point is approximately 7 for this strong acid–strong base titration.", guidance:"n(NaOH)=0.120×0.0250=0.00300 mol; 1:1 reaction so n(HCl)=0.00300; concentration=0.00300/0.0200=0.150 mol dm⁻³; H⁺+OH⁻→H₂O; neither ion hydrolyses significantly. Up to 20." },
    { title:"4. Redox and simple reactions", topic:"Redox", type:"long", marks:20, prompt:"Use oxidation numbers and electron transfer to explain the reaction between acidified manganate(VII) ions and iron(II) ions. Construct the balanced ionic equation and identify the oxidising and reducing agents.", guidance:"Fe²⁺→Fe³⁺+e⁻; MnO₄⁻ reduced to Mn²⁺ in acid; balance O with water, H with H⁺ and charge with electrons; equation MnO₄⁻+8H⁺+5Fe²⁺→Mn²⁺+4H₂O+5Fe³⁺; manganate(VII) oxidising agent, Fe²⁺ reducing agent. Up to 20." },
  ]);

const chemistryUnit2 = buildUnit("Chemistry", "1410QS", 2, "Energy, Rate and Chemistry of Carbon Compounds", 90, 80,
  ["Energetics", "Rates of reaction", "Equilibrium", "Alkanes and alkenes", "Alcohols", "Organic reactions"],
  [
    { title:"1. Energetics", topic:"Energetics", type:"calculation", marks:20, prompt:"A student burns 0.80 g of ethanol to heat 150 g of water from 20.0 °C to 39.5 °C. Calculate the experimental enthalpy change of combustion in kJ mol⁻¹ and explain why it is likely to be less exothermic than the data-book value.", guidance:"q=mcΔT=150×4.18×19.5=12.23 kJ; n ethanol=0.80/46.0=0.0174 mol; ΔH=−12.23/0.0174≈−703 kJ mol⁻¹; heat loss, incomplete combustion and apparatus heating make result less exothermic. Up to 20." },
    { title:"2. Rates and equilibrium", topic:"Rates of reaction", type:"long", marks:20, prompt:"Explain how collision theory accounts for the effects of concentration, temperature and a catalyst on reaction rate. Distinguish the effect of a catalyst on the rate of reaching equilibrium from its effect on the equilibrium composition.", guidance:"Credit collision frequency and proportion with energy ≥Ea; temperature increases kinetic energy and successful collisions; catalyst alternative pathway lower Ea; catalyst speeds forward and reverse reactions equally and does not change Kc or equilibrium position. Up to 20." },
    { title:"3. Alkanes and alkenes", topic:"Organic chemistry", type:"long", marks:20, prompt:"Describe the free-radical substitution of methane with chlorine under ultraviolet light and the electrophilic addition of bromine to ethene. Include initiation, propagation and termination steps for the radical mechanism and explain the test for an alkene.", guidance:"Credit homolytic fission Cl₂→2Cl•; propagation steps forming CH₃• and HCl then CH₃Cl and Cl•; valid termination; electrophilic addition to the alkene π bond; bromine water decolourises. Up to 20." },
    { title:"4. Alcohols and organic reactions", topic:"Alcohols", type:"long", marks:20, prompt:"Compare the oxidation of primary, secondary and tertiary alcohols. Give suitable reagents and conditions for producing an aldehyde, a carboxylic acid and a ketone, and explain why tertiary alcohols resist oxidation under these conditions.", guidance:"Credit acidified dichromate(VI) and controlled distillation for aldehyde; reflux for carboxylic acid; secondary alcohol to ketone under reflux; tertiary alcohol lacks hydrogen on carbon bearing OH and resists oxidation without C–C bond cleavage. Up to 20." },
  ]);

const chemistryUnit3 = buildUnit("Chemistry", "1410QS", 3, "Physical and Inorganic Chemistry", 105, 80,
  ["Equilibrium", "Acid-base equilibria", "Entropy and spontaneity", "Redox and electrochemistry", "Transition metals"],
  [
    { title:"1. Equilibrium constants", topic:"Equilibrium", type:"calculation", marks:20, prompt:"For the equilibrium N₂O₄(g) ⇌ 2NO₂(g), derive the expression for Kc. A mixture at equilibrium contains known concentrations of both gases; explain how Kc can be used to predict the direction of change after adding more N₂O₄.", guidance:"Kc=[NO₂]²/[N₂O₄]; calculate reaction quotient Q using new concentrations before re-equilibration; compare Q with Kc; if Q<Kc reaction proceeds forward to increase Q; include units where required. Up to 20." },
    { title:"2. Acid-base equilibria", topic:"Acid-base equilibria", type:"calculation", marks:20, prompt:"A weak acid HA has concentration 0.10 mol dm⁻³ and Ka=1.8×10⁻⁵ mol dm⁻³. Calculate its pH using the small-dissociation approximation and explain why the approximation is reasonable.", guidance:"[H⁺]≈√(Ka×c)=√(1.8×10⁻⁶)=1.34×10⁻³ mol dm⁻³; pH≈2.87; dissociation fraction≈1.34% which is small compared with initial concentration. Up to 20." },
    { title:"3. Entropy and spontaneity", topic:"Entropy and spontaneity", type:"long", marks:20, prompt:"Explain the meaning of entropy and use ΔG=ΔH−TΔS to discuss how temperature can affect the feasibility of an endothermic reaction. Include the significance of the sign of ΔG.", guidance:"Credit dispersal of energy/number of accessible arrangements; ΔG negative spontaneous in forward direction, positive non-spontaneous, zero equilibrium; for ΔH positive and ΔS positive reaction becomes feasible at sufficiently high T where TΔS exceeds ΔH. Up to 20." },
    { title:"4. Redox, electrochemistry and transition metals", topic:"Electrochemistry", type:"long", marks:20, prompt:"Explain how standard electrode potentials can be used to calculate the cell potential of an electrochemical cell. Describe the role of a salt bridge and explain why transition metals often form coloured ions and act as catalysts.", guidance:"Credit Ecell=E(cathode)−E(anode); positive Ecell indicates feasible under standard conditions; salt bridge maintains charge balance; partially filled d orbitals and d–d transitions cause colour; variable oxidation states and alternative pathways in catalysis. Up to 20." },
  ]);

const chemistryUnit4 = buildUnit("Chemistry", "1410QS", 4, "Organic Chemistry and Analysis", 105, 80,
  ["Stereoisomerism", "Aromatic chemistry", "Alcohols and phenols", "Carbonyl compounds", "Carboxylic acids and derivatives", "Amines", "Amino acids and proteins", "Organic synthesis and analysis"],
  [
    { title:"1. Stereoisomerism and aromatic chemistry", topic:"Stereoisomerism", type:"long", marks:20, prompt:"Explain the conditions needed for optical isomerism and describe a pair of enantiomers. Compare the stability and typical reactions of benzene with those of an alkene, using delocalised electrons in your explanation.", guidance:"Credit chiral carbon with four different groups; non-superimposable mirror images and plane-polarised light; benzene delocalised π system and extra stability; electrophilic substitution rather than addition; bromination with catalyst and comparison to alkene addition. Up to 20." },
    { title:"2. Carbonyl compounds and carboxylic acids", topic:"Carbonyl compounds", type:"long", marks:20, prompt:"Describe chemical tests that distinguish aldehydes from ketones and explain the reactions of aldehydes and ketones with hydrogen cyanide. Include the mechanism type and the role of the carbonyl group.", guidance:"Credit Tollens'/Fehling's positive aldehyde result and negative ketone result; HCN addition; nucleophilic addition to δ+ carbonyl carbon; C=O π electrons move to oxygen; protonation; hydroxynitrile product and possible stereoisomers. Up to 20." },
    { title:"3. Amines, amino acids and proteins", topic:"Amines", type:"long", marks:20, prompt:"Explain why amines are bases and compare the basicity of ammonia, primary aliphatic amines and phenylamine. Describe how amino acids form peptide bonds and how the primary structure of a protein determines its final shape.", guidance:"Credit lone pair accepts H⁺; alkyl electron donation increases availability; phenylamine lone pair delocalised into ring and less basic; condensation forms peptide link; amino acid sequence determines interactions and folding. Up to 20." },
    { title:"4. Organic synthesis and spectroscopy", topic:"Organic synthesis and analysis", type:"long", marks:20, prompt:"A compound has molecular formula C₃H₆O₂, a strong infrared absorption near 1740 cm⁻¹ and two proton NMR environments with integration ratio 3:3. Suggest a plausible structure and explain how further spectral evidence could distinguish it from an isomer.", guidance:"Mr=74; the 1740 cm⁻¹ absorption supports an ester carbonyl; methyl ethanoate has two distinct methyl environments with 3:3 integration; use chemical shifts and splitting to distinguish it from an isomer such as ethyl methanoate, which has three proton environments. Up to 20." },
  ]);

const chemistryUnit5Experimental = buildUnit("Chemistry", "1410QS", 5, "Practical Examination · Experimental Task", 180, 30,
  ["Quantitative practical", "Qualitative analysis", "Experimental technique", "Safety"],
  [
    { title:"Experimental task · Reaction-rate investigation", topic:"Experimental task", type:"long", marks:30, prompt:"Design and describe a practical investigation into the rate of reaction between hydrogen peroxide and iodide ions in acidic solution. Explain how the iodine produced can be detected using starch and thiosulfate, how the rate can be calculated, and how you would control variables and work safely.", guidance:"Credit balanced redox reaction; thiosulfate consumes iodine until exhausted, then starch–iodine blue-black endpoint appears; vary one concentration while controlling temperature, volume, acid concentration and total volume; measure time to endpoint; rate proportional to 1/time for fixed endpoint; repeats, safe handling and disposal. Up to 30." },
  ],
  undefined,
  "experimental",
);

const chemistryUnit5Analysis = buildUnit("Chemistry", "1410QS", 5, "Practical Examination · Practical Methods and Analysis Task", 60, 30,
  ["Practical methods", "Titration", "Organic analysis", "Data processing", "Evaluation"],
  [
    { title:"Practical analysis · Titration and identification", topic:"Practical analysis", type:"long", marks:30, prompt:"Use Source A to calculate the concentration of the sodium hydroxide solution, determine the molar mass of the unknown monoprotic acid and identify a plausible acid. Evaluate the precision of the titres and describe one additional test that could support the identification.", guidance:"Mean titre 24.65 cm³; n(HCl)=0.100×0.0250=0.00250 mol; 1:1 neutralisation gives same moles NaOH in 24.65 cm³, c≈0.101 mol dm⁻³; acid aliquot contains 0.1014×0.02000≈0.002028 mol; total acid moles≈0.02028 mol; Mr≈0.933/0.02028=46.0 g mol⁻¹, consistent with methanoic acid; discuss concordance and uncertainty. Up to 30." },
  ],
  [
    { title:"Source A · Original practical analysis data", text:"A 25.00 cm³ aliquot of 0.100 mol dm⁻³ hydrochloric acid is titrated against sodium hydroxide. Concordant titres are 24.60, 24.65 and 24.70 cm³. A separate 0.933 g sample of an unknown monoprotic carboxylic acid is dissolved and made up to 250.0 cm³; a 25.00 cm³ aliquot requires 20.00 cm³ of the standardised sodium hydroxide solution. These are original illustrative practice values." },
  ],
  "analysis",
);

const physicsUnit1 = buildUnit("Physics", "1420QS", 1, "Motion, Energy and Matter", 90, 80,
  ["Kinematics", "Forces and motion", "Energy", "Momentum", "Materials", "Thermal physics"],
  [
    { title:"1. Kinematics", topic:"Kinematics", type:"calculation", marks:20, prompt:"A car accelerates uniformly from 5.0 m s⁻¹ to 25.0 m s⁻¹ over 150 m. Calculate its acceleration and the time taken. Explain how a velocity–time graph represents the motion.", guidance:"Use v²=u²+2as: a=(625−25)/(300)=2.0 m s⁻²; t=(v−u)/a=10 s; gradient is acceleration and area under graph is displacement. Up to 20." },
    { title:"2. Forces, momentum and energy", topic:"Forces and motion", type:"long", marks:20, prompt:"A 1200 kg car travelling at 15 m s⁻¹ collides with a stationary 800 kg car; they lock together. Use conservation of momentum to calculate their common final velocity, then explain how crumple zones reduce injury.", guidance:"Credit resultant force=rate of change of momentum; action–reaction pairs; momentum conservation: (1200×15+800×0)/(2000)=9.0 m s⁻¹; impulse and collision time; energy transfer/deformation and reduced force for longer impact time. Up to 20." },
    { title:"3. Energy and power", topic:"Energy", type:"calculation", marks:20, prompt:"A lift of total mass 800 kg rises 18 m in 12 s at constant speed. Calculate the gain in gravitational potential energy and the useful power output. If the motor is 75% efficient, calculate the electrical input power.", guidance:"ΔEp=mgh=800×9.8×18=141,120 J; useful power=ΔE/t=11.76 kW; input power=11.76/0.75=15.68 kW. Up to 20." },
    { title:"4. Materials and thermal physics", topic:"Materials", type:"long", marks:20, prompt:"Explain stress, strain and Young modulus. Describe how a tensile test can be used to obtain a stress–strain graph and explain the difference between elastic deformation, plastic deformation and fracture.", guidance:"Credit stress=F/A and strain=ΔL/L; Young modulus gradient in elastic region; controlled loading and measurement; elastic return, yield point, plastic deformation and fracture; uncertainty and safety. Up to 20." },
  ]);

const physicsUnit2 = buildUnit("Physics", "1420QS", 2, "Electricity and Light", 90, 80,
  ["Electric circuits", "Resistance and resistivity", "Waves", "Refraction", "Quantum behaviour of light"],
  [
    { title:"1. Electric circuits", topic:"Electric circuits", type:"calculation", marks:20, prompt:"A cell of emf 9.0 V and internal resistance 0.50 Ω is connected to a 4.0 Ω resistor. Calculate the current, terminal potential difference and power dissipated in the external resistor. Explain lost volts.", guidance:"Total resistance 4.5Ω; I=9/4.5=2.0A; terminal p.d.=IR=8.0V; P=I²R=16W; lost volts=Ir=1.0V due to internal resistance. Up to 20." },
    { title:"2. Resistance and resistivity", topic:"Resistance and resistivity", type:"calculation", marks:20, prompt:"A wire has length 2.4 m, diameter 0.60 mm and resistance 0.30 Ω. Calculate its resistivity and explain how temperature affects the resistance of a metallic conductor.", guidance:"Area=π(0.30×10⁻³)²≈2.83×10⁻⁷m²; ρ=RA/L≈3.53×10⁻⁸Ωm; temperature increases lattice vibrations and electron scattering, increasing resistance. Up to 20." },
    { title:"3. Waves and refraction", topic:"Waves", type:"long", marks:20, prompt:"Explain the terms wavelength, frequency, amplitude and phase difference. A wave enters glass from air; explain why its speed and wavelength change while frequency remains constant, and use Snell's law to describe refraction.", guidance:"Credit definitions and units; frequency fixed by source; v=fλ so wavelength decreases if speed decreases; refractive index n=sin i/sin r; ray bends towards normal on entering higher refractive index; wavefront explanation. Up to 20." },
    { title:"4. Quantum behaviour of light", topic:"Quantum behaviour", type:"long", marks:20, prompt:"Describe the photoelectric effect and explain how threshold frequency and maximum electron kinetic energy support the photon model. Use Einstein's equation and distinguish the effects of increasing intensity and frequency.", guidance:"Credit photons energy hf; work function φ; hf=φ+KEmax; threshold frequency hf0=φ; frequency increases KEmax; intensity increases photon flux/current but not KEmax at fixed frequency. Up to 20." },
  ]);

const physicsUnit3 = buildUnit("Physics", "1420QS", 3, "Oscillations and Nuclei", 135, 100,
  ["Simple harmonic motion", "Resonance", "Waves", "Nuclear decay", "Binding energy", "Mathematical comprehension"],
  [
    { title:"Section A · 1. Simple harmonic motion", topic:"Simple harmonic motion", type:"calculation", marks:20, prompt:"A mass on a spring oscillates with amplitude 0.080 m and period 1.6 s. Calculate its maximum speed and maximum acceleration. Explain how displacement, velocity and acceleration vary during one cycle.", guidance:"ω=2π/T≈3.927s⁻¹; vmax=ωA≈0.314m s⁻¹; amax=ω²A≈1.23m s⁻²; acceleration opposite displacement; velocity maximum at equilibrium and zero at extremes. Up to 20." },
    { title:"Section A · 2. Resonance and waves", topic:"Resonance", type:"long", marks:20, prompt:"Explain forced oscillations and resonance. Describe how damping affects the amplitude–frequency response and give one example where resonance is useful and one where it may be dangerous.", guidance:"Credit driving frequency, natural frequency and energy transfer; maximum amplitude near resonance; damping reduces peak amplitude and broadens response; examples such as musical instruments and structural vibration. Up to 20." },
    { title:"Section A · 3. Nuclear decay", topic:"Nuclear decay", type:"calculation", marks:20, prompt:"A radioactive sample has an initial activity of 640 Bq and a half-life of 6 hours. Calculate its activity after 18 hours and determine the decay constant in s⁻¹.", guidance:"Three half-lives gives activity 80Bq; λ=ln2/(6×3600)≈3.21×10⁻⁵s⁻¹; correct units and exponential/half-life method. Up to 20." },
    { title:"Section A · 4. Binding energy", topic:"Binding energy", type:"calculation", marks:20, prompt:"Explain mass defect and binding energy per nucleon. Describe why energy can be released in both nuclear fission and fusion, referring to the binding-energy curve.", guidance:"Credit mass defect and E=Δmc²; binding energy per nucleon measures stability; fission of heavy nuclei and fusion of light nuclei produce products with greater binding energy per nucleon, releasing energy; reference iron-region maximum. Up to 20." },
    { title:"Section B · Comprehension", topic:"Mathematical comprehension", type:"long", marks:20, prompt:"Read Source A. Explain why the amplitude of a lightly damped oscillator can become large when the driving frequency is close to its natural frequency. Use the passage to explain how energy transfer and damping determine the width and height of the resonance peak.", guidance:"Credit resonance when driving frequency matches natural frequency; efficient energy transfer per cycle; damping removes energy; low damping gives tall/narrow peak; greater damping gives lower/broader peak; use the passage's model and terminology. Up to 20." },
  ],
  [
    { title:"Source A · Original passage: Driven oscillations", text:"A driven oscillator receives energy from an external periodic force. When the driving frequency approaches the natural frequency, energy can be transferred efficiently and the amplitude increases. Damping removes energy from the system on each cycle. If damping is small, the resonance peak is high and narrow; if damping is larger, the peak is lower and broader. The system reaches a steady state when energy supplied per cycle balances energy dissipated." },
  ]);

const physicsUnit4 = buildUnit("Physics", "1420QS", 4, "Fields and Options", 120, 100,
  ["Gravitational fields", "Electric fields", "Magnetic fields", "Capacitors", "Electromagnetic induction", "Optional topic"],
  [
    { title:"Section A · 1. Gravitational fields", topic:"Gravitational fields", type:"calculation", marks:20, prompt:"Derive an expression for the gravitational field strength at distance r from a spherical mass M. Calculate the orbital speed of a satellite in a circular orbit of radius 7.0×10⁶ m around Earth, using GM=3.99×10¹⁴ m³ s⁻².", guidance:"g=GM/r²; equate GMm/r²=mv²/r; v=√(GM/r)=√(3.99×10¹⁴/7.0×10⁶)≈7.55×10³m s⁻¹. Up to 20." },
    { title:"Section A · 2. Electric fields", topic:"Electric fields", type:"calculation", marks:20, prompt:"Two parallel plates are separated by 12 mm and have a potential difference of 600 V. Calculate the uniform electric field strength and the force on an electron between the plates. Explain the direction of the force.", guidance:"E=V/d=600/0.012=5.0×10⁴V m⁻¹; F=eE≈8.0×10⁻¹⁵N; electron force opposite field direction, towards positive plate. Up to 20." },
    { title:"Section A · 3. Magnetic fields", topic:"Magnetic fields", type:"long", marks:20, prompt:"Explain the force on a current-carrying conductor in a magnetic field and the force on a moving charged particle. Derive the circular radius of a charged particle moving perpendicular to a uniform magnetic field.", guidance:"Credit F=BIL and F=BQv; direction from Fleming's left-hand rule; equate BQv=mv²/r; r=mv/BQ; discuss dependence on charge, speed, mass and field strength. Up to 20." },
    { title:"Section A · 4. Capacitors and induction", topic:"Capacitors", type:"long", marks:20, prompt:"Describe charging and discharging of a capacitor through a resistor. Explain how the time constant affects the current and potential difference. Then explain electromagnetic induction using Faraday's and Lenz's laws.", guidance:"Credit Q=CV, exponential charge/discharge, τ=RC; after one time constant reaches 63% charge or falls to 37%; induced emf proportional to rate of change of flux linkage; Lenz's law opposes change; direction and energy conservation. Up to 20." },
    { title:"Section B · Optional topic · Choose ONE", topic:"Optional topic", type:"long", marks:20, prompt:"Choose ONE option. (A) Alternating Currents: explain rms values, reactance and resonance in an RLC circuit. OR (B) Medical Physics: explain ultrasound imaging and the use of radioactive tracers. OR (C) The Physics of Sports: analyse projectile motion and impulse in a sporting context. OR (D) Energy and the Environment: compare energy-generation technologies using efficiency, power and environmental impact.", guidance:"Award up to 20 for the selected option only. Credit accurate physics, relevant equations, interpretation and applied evaluation. For AC: rms, reactance, phase and resonance. Medical: acoustic impedance/reflection or tracer half-life/detection. Sports: components, impulse and momentum. Energy: power, efficiency, capacity and lifecycle/environmental factors." },
  ]);

const physicsUnit5Experimental = buildUnit("Physics", "1420QS", 5, "Practical Examination · Experimental Task", 90, 25,
  ["Experimental task", "Practical skills", "Measurement", "Risk assessment"],
  [
    { title:"Experimental task · Determining cell emf and internal resistance", topic:"Experimental task", type:"long", marks:25, prompt:"Plan and describe an investigation to determine the emf and internal resistance of a cell using a variable external resistor, ammeter and voltmeter. Explain how to obtain a graph, calculate the two quantities and assess practical risks.", guidance:"Credit circuit with ammeter in series and voltmeter across cell; vary external resistance; measure terminal p.d. and current; plot V against I; intercept gives emf and negative gradient gives internal resistance; repeat readings and risk assessment including short-circuit heating. Up to 25." },
  ],
  undefined,
  "experimental",
);

const physicsUnit5Analysis = buildUnit("Physics", "1420QS", 5, "Practical Examination · Practical Analysis Task", 60, 25,
  ["Practical analysis", "Data processing", "Uncertainty", "Evaluation"],
  [
    { title:"Practical analysis · Oscillation data", topic:"Practical analysis", type:"calculation", marks:25, prompt:"Use Source A to calculate T² for each mass, plot or describe the expected relationship, determine the gradient using the first and last points, and explain how the gradient can be used to estimate the spring constant. Evaluate uncertainty.", guidance:"Calculate T² values 0.36, 0.64, 0.81, 1.00s²; gradient=(1.00−0.36)/(0.40−0.10)=2.13s²kg⁻¹; for T²=4π²m/k, k=4π²/gradient≈18.6N m⁻¹; discuss timing uncertainty, repeats, parallax and best-fit line. Up to 25." },
  ],
  [
    { title:"Source A · Original oscillation data", text:"Mass (kg): 0.10, 0.20, 0.30, 0.40. Mean period T (s): 0.60, 0.80, 0.90, 1.00. These original illustrative results are provided for plotting T² against mass and evaluating uncertainty." },
  ],
  "analysis",
);

export const WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS: OriginalMockBlueprint[] = [
  chemistryUnit1, chemistryUnit2, chemistryUnit3, chemistryUnit4, chemistryUnit5Experimental, chemistryUnit5Analysis,
  physicsUnit1, physicsUnit2, physicsUnit3, physicsUnit4, physicsUnit5Experimental, physicsUnit5Analysis,
];
