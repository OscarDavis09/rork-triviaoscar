import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Draft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildPaper(
  subject: "Chemistry" | "Physics",
  code: "9CH0" | "9PH0",
  number: number,
  title: string,
  duration: number,
  marks: number,
  topics: string[],
  questions: Draft[],
  sourceMaterial?: { title: string; text: string }[],
): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== marks) throw new Error(`Pearson Edexcel ${code} Paper ${number}: ${total} marks, expected ${marks}`);
  return {
    id: `pearson-alevel-${code.toLowerCase()}-paper-${number}`,
    title,
    qualification: "A-level",
    board: "Pearson Edexcel",
    subject,
    specificationCode: code,
    specificationReferenceUrl: subject === "Chemistry"
      ? "https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/chemistry-2015.html"
      : "https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/physics-2015.html",
    paperNumber: number,
    tier: "Not applicable",
    durationMinutes: duration,
    maximumMarks: marks,
    topics,
    questionTypes: ["Short open response", "Open response", "Calculations", "Data analysis", "Extended writing"],
    ...(sourceMaterial ? { sourceMaterial } : {}),
    questions: questions.map((question, index) => ({
      ...question,
      id: `pearson-${code.toLowerCase()}-p${number}-q${String(index + 1).padStart(2, "0")}`,
    })),
  };
}

const chemistry1 = buildPaper("Chemistry", "9CH0", 1, "Advanced Inorganic and Physical Chemistry", 105, 90,
  ["Atomic structure and the periodic table", "Bonding and structure", "Redox", "Inorganic chemistry", "Amounts of substance", "Energetics", "Equilibria", "Acid-base equilibria", "Transition metals"],
  [
    { title:"1. Atomic structure and periodicity", topic:"Atomic structure and the periodic table", type:"calculation", marks:20, prompt:"An element has two naturally occurring isotopes with masses 10.0 and 11.0 and abundances 20.0% and 80.0%. Calculate its relative atomic mass. Explain how successive ionisation energies provide evidence for the arrangement of electrons in shells and subshells, and account for a major jump in the data.", guidance:"Credit weighted mean: (10.0×20+11.0×80)/100=10.8; correct significant figures; ionisation energy as energy to remove one mole of electrons from gaseous atoms/ions; shell/subshell evidence from large jumps; link to electron configuration and nuclear attraction. Up to 20." },
    { title:"2. Bonding, structure and redox", topic:"Bonding and structure", type:"long", marks:20, prompt:"Compare the bonding and structures in magnesium oxide, silicon dioxide and graphite. Explain how these structures account for their physical properties. Write the ionic equation for the reaction of chlorine with iodide ions and identify the species oxidised and reduced.", guidance:"Credit giant ionic lattice, giant covalent network and layered giant covalent structure; strong electrostatic/covalent bonds; mobile electrons in graphite; structure-property links; balanced equation Cl₂ + 2I⁻ → 2Cl⁻ + I₂; iodide is oxidised and chlorine is reduced; identify oxidising/reducing agents. Up to 20." },
    { title:"3. Energetics and enthalpy cycles", topic:"Energetics", type:"calculation", marks:25, prompt:"A student determines the enthalpy change of neutralisation using a simple calorimeter. Describe a suitable method, explain how to calculate the molar enthalpy change from the temperature rise, and evaluate the main sources of error. Explain how Hess's law can be used when a direct measurement is impractical.", guidance:"Credit insulated cup, measured volumes/concentrations, temperature recording and mixing; q=mcΔT; moles limiting reagent; ΔH=−q/n with correct units/sign; heat loss, calorimeter heat capacity, assumptions; Hess cycles and reversal/multiplication of equations. Up to 25." },
    { title:"4. Equilibrium and acid-base chemistry", topic:"Equilibria and acid-base equilibria", type:"long", marks:25, prompt:"For a weak acid HA in aqueous solution, explain the meaning of Ka and derive its expression. Describe how pH changes during the titration of a weak acid with a strong base, identify a suitable indicator, and explain how changing temperature can affect an exothermic equilibrium.", guidance:"Credit HA ⇌ H+ + A−; Ka expression with equilibrium concentrations; pH and buffer region; equivalence point above pH 7 for weak acid/strong base; indicator transition range; Le Chatelier shift for exothermic forward reaction when temperature changes; distinguish rate from equilibrium position. Up to 25." },
  ]);

const chemistry2 = buildPaper("Chemistry", "9CH0", 2, "Advanced Organic and Physical Chemistry", 105, 90,
  ["Bonding and structure", "Amounts of substance", "Organic chemistry", "Modern analytical techniques", "Kinetics", "Organic synthesis"],
  [
    { title:"1. Organic reaction mechanisms", topic:"Organic chemistry", type:"long", marks:20, prompt:"Describe the mechanisms for electrophilic addition of hydrogen bromide to an alkene, nucleophilic substitution of a haloalkane with hydroxide ions, and elimination of a haloalkane to form an alkene. Include curly-arrow conventions and explain how conditions can favour substitution or elimination.", guidance:"Credit electron-pair movement from π bond to electrophile; carbocation intermediate and bromide attack where appropriate; nucleophile attack and C–X bond breaking; base removes proton and elimination forms C=C; correct curly-arrow origin and destination; solvent/temperature effects. Up to 20." },
    { title:"2. Modern analytical techniques", topic:"Modern analytical techniques", type:"long", marks:20, prompt:"A compound produces a molecular ion peak at m/z 74, an infrared absorption near 1700 cm⁻¹ and a proton NMR spectrum with three distinct proton environments. Explain what each result can indicate and assess whether propanoic acid is a plausible structure.", guidance:"Credit molecular ion for Mr=74 when singly charged; IR carbonyl absorption consistent with a carboxylic acid; three proton environments consistent with CH₃, CH₂ and acidic OH in propanoic acid; NMR integration/splitting and chemical shifts; combine all evidence and acknowledge isomers/need for full data. Up to 20." },
    { title:"3. Kinetics and rate equations", topic:"Kinetics", type:"calculation", marks:25, prompt:"Using Sources A and B, determine the order with respect to A and B, write the rate equation, calculate the rate constant and state its units. Explain how an Arrhenius plot can be used to determine the activation energy.", guidance:"Credit comparison of experiments to show second order in A and first order in B; rate=k[A]²[B]; k=2.0 dm⁶ mol⁻² s⁻¹ using the supplied units; plot ln k against 1/T; gradient=−Ea/R and rearrange for Ea; temperature in kelvin and appropriate units. Up to 25." },
    { title:"4. Organic synthesis and yield", topic:"Organic synthesis", type:"calculation", marks:25, prompt:"A two-step synthesis prepares ethyl ethanoate from ethanol. Describe oxidation of ethanol to ethanoic acid followed by esterification with ethanol, state suitable reagents and conditions, calculate the overall percentage yield from two step yields of 80% and 65%, and evaluate how atom economy and purification affect sustainability.", guidance:"Credit oxidation of ethanol using acidified potassium dichromate under reflux to ethanoic acid; esterification with ethanol and concentrated sulfuric acid catalyst under reflux; balanced equations; overall yield 0.80×0.65×100=52%; atom economy and purification/waste/energy trade-offs. Up to 25." },
  ], [
    { title:"Source A · Initial-rate data", text:"For the reaction A + B → products, initial rates were measured at constant temperature: Experiment 1 [A]=0.10 mol dm⁻³, [B]=0.10 mol dm⁻³, rate=2.0×10⁻³ mol dm⁻³ s⁻¹; Experiment 2 [A]=0.20, [B]=0.10, rate=8.0×10⁻³; Experiment 3 [A]=0.10, [B]=0.20, rate=4.0×10⁻³." },
    { title:"Source B · Rate constants at different temperatures", text:"Rate constant k (dm⁶ mol⁻² s⁻¹): at 300 K, 2.0; at 310 K, 3.0; at 320 K, 4.4; at 330 K, 6.2. These original illustrative data are supplied for an Arrhenius analysis." },
  ]);

const chemistry3 = buildPaper("Chemistry", "9CH0", 3, "General and Practical Principles in Chemistry", 150, 120,
  ["Practical skills", "Quantitative analysis", "Organic synthesis", "Equilibria", "Energetics", "Kinetics", "Synoptic chemistry"],
  [
    { title:"1. Quantitative practical · Acid-base titration", topic:"Practical skills", type:"calculation", marks:30, prompt:"A student uses a titration to determine the concentration of an unknown acid. Describe the complete procedure, including preparation of apparatus, selection of indicator, obtaining concordant titres and processing the results. Explain how uncertainty in the burette readings affects the percentage uncertainty in the titre.", guidance:"Credit rinsing burette with titrant and pipette with analyte; accurate pipetting; suitable indicator based on equivalence pH; rough and repeat titres; concordance and mean; n=cv and stoichiometric ratio; concentration calculation; absolute titre uncertainty from two readings and percentage uncertainty; safety. Up to 30." },
    { title:"2. Practical synthesis · Organic product", topic:"Practical skills", type:"long", marks:30, prompt:"Plan the preparation and purification of ethyl ethanoate from ethanol and ethanoic acid by reflux followed by distillation. Explain the purpose of each stage, identify appropriate apparatus and safety measures, and describe how infrared spectroscopy or boiling-point data could be used to assess product purity.", guidance:"Credit suitable reagents and balanced equation; reflux condenser and controlled heating; anti-bumping granules; cooling and transfer; separating/washing/drying where appropriate; distillation and boiling range; IR evidence for functional groups; yield/purity trade-offs and hazards. Up to 30." },
    { title:"3. Synoptic analysis and equilibrium", topic:"Synoptic chemistry", type:"long", marks:30, prompt:"An industrial process produces an ester in a reversible reaction. Evaluate how temperature, pressure where relevant, reactant proportions, catalyst and removal of product can influence rate, equilibrium yield and process economics. Distinguish clearly between changes to rate and changes to equilibrium position.", guidance:"Credit Le Chatelier principles; exothermic/endothermic direction; pressure only affects gaseous equilibria with differing gas moles; catalyst changes rate but not equilibrium constant/yield; excess reactant and product removal; cost, safety, energy and separation. Up to 30." },
    { title:"4. Data interpretation and evaluation", topic:"Synoptic chemistry", type:"calculation", marks:30, prompt:"A manufacturer compares two routes using the results in Source B. Explain how percentage yield and atom economy are calculated, interpret the supplied results and justify which route is preferable for large-scale manufacture.", guidance:"Credit percentage yield = actual/theoretical ×100; atom economy = Mr desired product / total Mr reactants ×100; interpret the higher yield of Route A against Route B’s higher atom economy, shorter time and lower energy; consider waste, hazards, solvent, scale-up and cost; balanced evidence-based conclusion. Up to 30." },
  ],
  [
    { title:"Source A · Illustrative practical results", text:"An independent student investigation recorded a theoretical product mass of 4.80 g and an isolated product mass of 3.36 g. In a separate titration, concordant titres were 24.60 cm³, 24.70 cm³ and 24.65 cm³. These original practice values are supplied for method and uncertainty discussion." },
    { title:"Source B · Route comparison data", text:"Route A: percentage yield 72%, atom economy 80%, reaction time 90 minutes, energy use 2.1 MJ per batch. Route B: percentage yield 58%, atom economy 95%, reaction time 50 minutes, energy use 1.4 MJ per batch. These original illustrative figures are provided for evaluation." },
  ]);

const physics1 = buildPaper("Physics", "9PH0", 1, "Advanced Physics I", 105, 90,
  ["Working as a Physicist", "Mechanics", "Electric circuits", "Further mechanics", "Electric and magnetic fields", "Nuclear and particle physics"],
  [
    { title:"1. Mechanics and momentum", topic:"Mechanics", type:"calculation", marks:20, prompt:"A vehicle of mass 1200 kg accelerates from rest to 18 m s⁻¹ in 9.0 s. Calculate its acceleration and resultant force. It then brakes uniformly to rest over 36 m; determine the deceleration and explain where the vehicle's kinetic energy is transferred.", guidance:"Credit a=Δv/Δt=2.0 m s⁻²; F=ma=2400 N; use v²=u²+2as for braking, giving magnitude 4.5 m s⁻²; energy transferred to thermal energy in brakes/tyres/road and surroundings; units and sign convention. Up to 20." },
    { title:"2. Electric circuits", topic:"Electric circuits", type:"calculation", marks:20, prompt:"A cell of emf 12.0 V and internal resistance 0.80 Ω is connected to an external resistor of 5.2 Ω. Calculate the current, terminal potential difference and power dissipated in the external resistor. Explain the meaning of lost volts.", guidance:"Total resistance 6.0 Ω; current 2.0 A; terminal p.d.=IR=10.4 V; external power I²R=20.8 W; lost volts Ir=1.6 V due to internal resistance; correct units and reasoning. Up to 20." },
    { title:"3. Electric and magnetic fields", topic:"Electric and magnetic fields", type:"long", marks:25, prompt:"Explain how a charged particle moves in a uniform electric field and in a uniform magnetic field when its velocity is perpendicular to the magnetic field. Derive the relationship between magnetic force and circular path radius, and describe one practical application.", guidance:"Credit F=qE and acceleration parallel/opposite field; magnetic force F=BQv perpendicular to velocity; centripetal force BQv=mv²/r; r=mv/BQ; circular path with constant speed; application such as mass spectrometer or particle accelerator. Up to 25." },
    { title:"4. Nuclear and particle physics", topic:"Nuclear and particle physics", type:"long", marks:25, prompt:"Describe the evidence for nuclear structure from alpha-particle scattering. Explain nuclear stability in terms of strong nuclear force and electrostatic repulsion, and use conservation of charge, baryon number and lepton number to analyse beta-minus decay.", guidance:"Credit mostly empty space and small dense positive nucleus; alpha deflections; strong force short-range and attractive; proton repulsion; neutron contribution; beta-minus equation with electron antineutrino; conservation of charge, baryon and lepton numbers. Up to 25." },
  ]);

const physics2 = buildPaper("Physics", "9PH0", 2, "Advanced Physics II", 105, 90,
  ["Working as a Physicist", "Materials", "Waves and particle nature of light", "Thermodynamics", "Space", "Nuclear radiation", "Gravitational fields", "Oscillations"],
  [
    { title:"1. Materials and stress-strain", topic:"Materials", type:"calculation", marks:20, prompt:"A wire of original length 2.0 m and cross-sectional area 1.5 × 10⁻⁶ m² extends by 1.2 mm when a force of 90 N is applied. Calculate the stress, strain and Young modulus. Explain how the gradient of a force-extension graph can be used to determine stiffness.", guidance:"Stress=F/A=6.0×10⁷ Pa; strain=ΔL/L=6.0×10⁻⁴; E=stress/strain=1.0×10¹¹ Pa; gradient F/ΔL is stiffness and depends on dimensions; correct units. Up to 20." },
    { title:"2. Waves and quantum behaviour", topic:"Waves and particle nature of light", type:"long", marks:20, prompt:"Explain the photoelectric effect and describe how observations of threshold frequency and maximum electron kinetic energy support the photon model of light. Use Einstein's photoelectric equation and explain the effect of increasing intensity and frequency.", guidance:"Credit photons with energy hf; work function φ; hf=φ+KEmax; threshold frequency hf0=φ; frequency changes maximum KE; intensity changes photon flux/current but not maximum KE at fixed frequency; evidence for particle nature. Up to 20." },
    { title:"3. Gravitational fields and space", topic:"Gravitational fields", type:"calculation", marks:25, prompt:"A satellite moves in a circular orbit around a planet of mass M. Derive an expression for its orbital speed and period in terms of G, M and orbital radius r. Explain how the orbital period changes when the orbital radius is increased.", guidance:"Equate GMm/r² to mv²/r; v=√(GM/r); T=2πr/v; T²=4π²r³/GM; period increases with radius, T proportional to r^(3/2); state assumptions. Up to 25." },
    { title:"4. Thermodynamics and oscillations", topic:"Thermodynamics and oscillations", type:"long", marks:25, prompt:"Explain the first law of thermodynamics and apply it to an ideal gas undergoing an isothermal expansion. Then describe the conditions for simple harmonic motion and explain how energy is transferred between kinetic and potential forms during an oscillation.", guidance:"Credit ΔU=Q+W_on or consistent sign convention; ideal gas internal energy depends on temperature; isothermal ΔU=0 and heat supplied balances work done by gas; SHM acceleration proportional to displacement and directed to equilibrium; energy interchange and total mechanical energy conservation in ideal system. Up to 25." },
  ]);

const physics3 = buildPaper("Physics", "9PH0", 3, "General and Practical Principles in Physics", 150, 120,
  ["Practical skills", "Working scientifically", "Synoptic physics", "Mathematical analysis"],
  [
    { title:"1. Practical investigation · Resistivity", topic:"Practical skills", type:"long", marks:30, prompt:"Describe how to determine the resistivity of a wire using a micrometer, metre rule and electrical circuit. Explain how to obtain reliable measurements, process the data and evaluate uncertainty and safety.", guidance:"Credit measure diameter at several positions and orientations; mean cross-sectional area πd²/4; measure length between contacts; circuit with ammeter/voltmeter; vary current and use V-I gradient for resistance; ρ=RA/L; repeats, uncertainty propagation, heating control and electrical safety. Up to 30." },
    { title:"2. Practical data and uncertainty", topic:"Practical skills", type:"calculation", marks:30, prompt:"Source A gives measurements of the period of an oscillating mass-spring system for different masses. Describe how to plot and analyse the data to test the relationship T² proportional to mass. Explain how to determine the gradient, calculate an uncertainty and identify whether the results support the model.", guidance:"Credit time multiple oscillations; repeats and mean; calculate T²; plot T² against mass; straight line through origin supports proportionality; gradient and units; uncertainty from range/best-fit extremes; anomalies and limitations. Up to 30." },
    { title:"3. Synoptic modelling · Particle motion", topic:"Synoptic physics", type:"calculation", marks:30, prompt:"A charged particle is accelerated through a potential difference and then enters a uniform magnetic field at right angles to its velocity. Derive expressions for its speed and circular path radius, and explain how changing the accelerating potential difference affects the radius.", guidance:"Credit qV=½mv²; v=√(2qV/m); magnetic force Bqv=mv²/r; r=mv/Bq; combine to show r proportional to √V for fixed particle and field; consistent units and assumptions. Up to 30." },
    { title:"4. Synoptic energy and nuclear processes", topic:"Synoptic physics", type:"long", marks:30, prompt:"Explain how binding energy per nucleon relates to nuclear stability and why energy can be released in both fission and fusion. Discuss how a nuclear power station converts released energy into electrical energy and evaluate two safety or waste-management considerations.", guidance:"Credit mass defect and E=Δmc²; binding energy per nucleon curve and iron region; fission of heavy nuclei and fusion of light nuclei move towards greater binding energy per nucleon; chain reaction/control rods/moderator/coolant/turbine-generator; radioactive waste, containment, decommissioning and risk. Up to 30." },
  ],
  [
    { title:"Source A · Oscillation measurements", text:"Mass (kg): 0.10, 0.15, 0.20, 0.25. Mean period T (s) from repeated measurements: 0.63, 0.77, 0.89, 1.00. These original illustrative values are supplied for plotting T² against mass and discussing uncertainty." },
  ]);

export const PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS: OriginalMockBlueprint[] = [
  chemistry1, chemistry2, chemistry3, physics1, physics2, physics3,
];
