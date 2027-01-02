import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC="8465";
const REF="https://www.aqa.org.uk/subjects/science/gcse/science-8465/specification/specification-at-a-glance";
type Q=OriginalMockQuestion;
const mcq=(id:string,title:string,topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number,guidance:string):Q=>({
 id,title,topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance,
});
const written=(id:string,title:string,topic:string,type:"short"|"long"|"calculation",marks:number,prompt:string,guidance:string):Q=>({
 id,title,topic,type,marks,prompt,guidance,
});

const life1:Q[]=[
 mcq("q1","Question 1 · Building blocks","Building blocks","Which structure controls the movement of substances into and out of an animal cell?",["Cell membrane","Nucleus","Ribosome","Mitochondrion"],0,"A. The cell membrane controls exchange with the environment."),
 mcq("q2","Question 2 · Explaining change","Explaining change","Which process can introduce new alleles into a population?",["Mutation","Osmosis","Respiration","Diffusion"],0,"A. Mutations can create new alleles."),
 written("q3","Question 3 · Particles and cells","Building blocks","short",8,"Explain how the particle model helps describe diffusion and osmosis across cell membranes. (8 marks)","Explain random particle movement and net movement down concentration gradients for diffusion; water movement through a partially permeable membrane for osmosis; apply to cells."),
 written("q4","Question 4 · Transport systems","Transport over larger distances","long",8,"Explain how the circulatory and respiratory systems work together to supply oxygen to body cells. (8 marks)","Explain ventilation, gas exchange in alveoli, diffusion gradients, haemoglobin transport, heart and blood vessels, and exchange at capillaries."),
 written("q5","Question 5 · Interactions with environment","Interactions with the environment","long",8,"Explain how photosynthesis links plants to energy flow and material cycles in ecosystems. (8 marks)","Explain light energy conversion, carbon dioxide and water as reactants, glucose/biomass and oxygen production; connect to food chains and carbon cycling."),
 written("q6","Question 6 · Health and disease","Interactions with the environment","long",10,"Explain how pathogens cause disease and how the immune system can respond to infection. (10 marks)","Discuss transmission, pathogen effects, barriers, phagocytosis, lymphocytes, antibodies, antitoxins and memory cells."),
 written("q7","Question 7 · Explaining change","Explaining change","long",10,"Explain how natural selection can lead to changes in a population over many generations. (10 marks)","Variation from mutation and sexual reproduction, selection pressure, differential survival/reproduction, inheritance of advantageous alleles and changing allele frequencies."),
 written("q8","Question 8 · Human body systems","Transport over larger distances","long",10,"Explain how the body maintains stable internal conditions when blood glucose or body temperature changes. (10 marks)","Explain receptors/control centres/effectors and negative feedback; insulin/glucagon or sweating/vasodilation/shivering."),
 written("q9","Question 9 · Ecosystems","Interactions with the environment","long",12,"Analyse how a change in one population can affect other populations in a food web. (12 marks)","Use trophic relationships, competition, predation, food availability and indirect effects; interpret population data and explain likely consequences."),
 written("q10","Question 10 · Synoptic application","Explaining change","long",16,"A habitat becomes warmer and drier over several decades. Evaluate how this could affect plant growth, animal populations and the transfer of materials through the ecosystem. (16 marks)","Link environmental change to photosynthesis, water availability, plant distribution, food webs, respiration, decomposition, nutrient cycling, adaptation and biodiversity. Support with a balanced analysis."),
 written("q11","Question 11 · Extended response","Life and environmental sciences","long",16,"Evaluate the extent to which human activity changes interactions between organisms and their environment. (16 marks)","Assess land use, pollution, disease, resource extraction, climate change, conservation and health choices. Use accurate biological and environmental science, analyse evidence and reach a supported conclusion."),
];

const life2:Q[]=[
 mcq("q1","Question 1 · Practical data","Building blocks","Which variable should be measured when investigating osmosis in plant tissue?",["Change in mass","Number of chromosomes","Heart rate","Light wavelength"],0,"A. Change in mass can be used to measure net water movement."),
 mcq("q2","Question 2 · Practical method","Interactions with the environment","Which reagent is used to test a sample for starch?",["Biuret","Iodine solution","Benedict's solution","Ethanol"],1,"B. Iodine solution turns blue-black when starch is present."),
 written("q3","Question 3 · RP3 microscopy","Building blocks","calculation",8,"A microscope image is 18 mm wide and the actual cell is 60 µm wide. Calculate the magnification and state one way to improve the quality of a biological drawing. (8 marks)","Convert 18 mm to 18,000 µm; magnification = 18,000/60 = ×300. A clear improvement includes single lines, accurate proportions, labels and scale."),
 written("q4","Question 4 · RP4 osmosis","Building blocks","long",8,"Describe how to investigate the effect of salt concentration on the mass of plant tissue. Identify the independent and dependent variables. (8 marks)","Use equal-sized potato cylinders, known salt concentrations, same immersion time/temperature, blot and weigh before/after, repeats and calculate percentage mass change. Independent variable concentration; dependent variable mass change."),
 written("q5","Question 5 · RP7 food tests","Interactions with the environment","long",8,"Describe the tests for reducing sugars, starch, protein and lipids in food samples. (8 marks)","Benedict's with heating for reducing sugar; iodine for starch; Biuret for protein; emulsion test for lipids. Include positive observations."),
 written("q6","Question 6 · RP8 reaction time","Interactions with the environment","long",10,"A student investigates whether background noise affects human reaction time. Evaluate the design and explain ethical and safety considerations. (10 marks)","Define variables, use ruler/computer test consistently, repeats and mean, control practice/fatigue, obtain consent, protect privacy and avoid unsafe distractions."),
 written("q7","Question 7 · RP10 photosynthesis","Interactions with the environment","long",10,"Explain how to investigate the effect of light intensity on photosynthesis using pondweed. Identify control variables and how rate is measured. (10 marks)","Vary light intensity/distance, measure oxygen volume or bubbles per time, control temperature, CO2 and pondweed length, repeats and graph."),
 written("q8","Question 8 · RP11 water analysis","Interactions with the environment","long",10,"Describe how water samples from different sources could be compared for pH and dissolved solids, and how a sample could be purified by distillation. (10 marks)","Use calibrated pH probe/indicator, evaporate known volumes to compare dissolved solids, heat and condense water vapour, record controls and safety."),
 written("q9","Question 9 · RP12 ecology sampling","Interactions with the environment","long",12,"Plan a field investigation into how an abiotic factor affects the distribution of a plant species. (12 marks)","Use belt transect and quadrats at regular intervals, identify species, measure abiotic factor, estimate abundance/percentage cover, repeat, sample representatively and analyse correlation."),
 written("q10","Question 10 · RP20 amylase","Building blocks","long",16,"A student investigates the effect of pH on amylase activity using iodine and a continuous sampling method. Evaluate the method and explain how the data should be processed. (16 marks)","Use buffer solutions, controlled temperature, fixed enzyme/substrate concentrations, timed iodine samples until starch absent, repeats, mean time/rate, graph activity against pH and address uncertainty."),
 written("q11","Question 11 · AO3 practical evaluation","Life and environmental sciences","long",16,"A set of ecological and physiological measurements contains anomalous results and a weak correlation. Evaluate the evidence and propose improvements to the investigation. (16 marks)","Discuss repeats, sample size, sampling bias, control variables, measurement precision, anomalous results, uncertainty, correlation/causation and specific improvements."),
];

const physical1:Q[]=[
 mcq("q1","Question 1 · Building blocks for understanding","Building blocks for understanding","What is the atomic number of an element?",["Number of protons","Number of neutrons","Number of electron shells","Number of isotopes"],0,"A. Atomic number equals the number of protons."),
 mcq("q2","Question 2 · Movement and interactions","Movement and interactions","What is the unit of force?",["Joule","Newton","Watt","Pascal"],1,"B. Force is measured in newtons."),
 written("q3","Question 3 · Atomic structure","Building blocks for understanding","short",8,"Explain how the arrangement of electrons is related to the chemical properties of an element. (8 marks)","Outer-shell electrons determine bonding and reactivity; elements in the same group have similar outer electron arrangements and similar chemical properties."),
 written("q4","Question 4 · Structure and bonding","Interactions over small and large distances","long",8,"Compare ionic, covalent and metallic bonding in terms of particles and forces. (8 marks)","Explain electron transfer/ions, shared electron pairs, delocalised electrons and electrostatic attractions; relate structure to properties."),
 written("q5","Question 5 · Motion","Movement and interactions","calculation",8,"A vehicle accelerates from 5 m/s to 17 m/s in 4 seconds. Calculate its acceleration. (8 marks)","a=(v−u)/t=(17−5)/4=3 m/s². Award formula, substitution and unit."),
 written("q6","Question 6 · Energy and resources","Guiding Spaceship Earth towards a sustainable future","long",10,"Compare renewable and non-renewable energy resources in terms of reliability, environmental impact and availability. (10 marks)","Compare fossil fuels, nuclear, wind, solar, hydro and tidal; consider emissions, intermittency, waste, resource depletion, cost and energy security."),
 written("q7","Question 7 · Electromagnetic radiation","Interactions over small and large distances","long",10,"Explain how electromagnetic radiation interacts with matter and why different frequencies can have different effects on living tissue. (10 marks)","Discuss absorption, transmission, reflection, ionisation, energy transfer and risks of ultraviolet/X-rays/gamma; relate frequency to photon energy."),
 written("q8","Question 8 · Chemical reactions","Movement and interactions","long",10,"Explain how reaction rate can be changed by temperature, concentration and catalysts. (10 marks)","Use collision theory, collision frequency, activation energy and catalyst alternative pathway."),
 written("q9","Question 9 · Sustainable materials","Guiding Spaceship Earth towards a sustainable future","long",12,"Explain how the properties of materials influence their selection for different uses and how this can affect sustainability. (12 marks)","Link structure/property to application; compare durability, extraction, recyclability, toxicity, energy use and life-cycle impacts."),
 written("q10","Question 10 · Key ideas","Key ideas","long",16,"Explain how scientific models and evidence are used to understand changes in physical and chemical systems. (16 marks)","Discuss particle, atomic, force and energy models; data, predictions, limitations, testing, uncertainty and refinement of scientific explanations."),
 written("q11","Question 11 · Extended response","Physical sciences","long",16,"Evaluate the extent to which a transition to low-carbon energy systems can reduce environmental impacts while maintaining reliable energy supply. (16 marks)","Assess renewable/nuclear/fossil options, storage, demand, efficiency, lifecycle effects, grid infrastructure, cost and energy security. Reach a balanced conclusion."),
];

const physical2:Q[]=[
 mcq("q1","Question 1 · Practical measurement","Building blocks for understanding","Which measurement is needed to calculate density?",["Mass and volume","Force and time","Current and voltage","Frequency and wavelength"],0,"A. Density is mass divided by volume."),
 mcq("q2","Question 2 · Circuits","Interactions over small and large distances","Which component is connected in parallel to measure potential difference?",["Ammeter","Voltmeter","Fuse","Switch"],1,"B. A voltmeter is connected in parallel across a component."),
 written("q3","Question 3 · RP1 density","Building blocks for understanding","calculation",8,"A solid has a mass of 240 g and a volume of 80 cm³. Calculate its density and describe one way to measure the volume of an irregular solid. (8 marks)","Density = 240/80 = 3 g/cm³. Use water displacement in a measuring cylinder or Eureka can for irregular volume."),
 written("q4","Question 4 · RP2 specific heat capacity","Building blocks for understanding","long",8,"Describe how to determine the specific heat capacity of a material using an electrical heater. (8 marks)","Measure mass, initial/final temperature, electrical energy supplied (VIt), use E=mcΔT, insulate and repeat."),
 written("q5","Question 5 · RP5 waves and RP6 infrared","Interactions over small and large distances","long",8,"Describe how to investigate wave speed in a ripple tank and how surface colour affects absorption of infrared radiation. (8 marks)","Measure wavelength and frequency for v=fλ; compare temperature rise of different surfaces at equal distance/time, control conditions and repeats."),
 written("q6","Question 6 · RP13 spring and RP14 forces","Movement and interactions","long",10,"Explain how to investigate the relationship between force and spring extension and how acceleration changes when force is varied at constant mass. (10 marks)","Use known loads and measure extension; use trolley/mass system and time/velocity measurements; control variables, repeat, plot graphs and identify proportionality."),
 written("q7","Question 7 · RP15 circuits","Interactions over small and large distances","long",10,"Describe how to investigate the current-potential difference characteristics of a resistor, filament lamp and diode. (10 marks)","Use ammeter in series, voltmeter in parallel, vary voltage, record I and V, reverse polarity where appropriate, plot I–V graphs, safe low voltage."),
 written("q8","Question 8 · RP16 resistance","Interactions over small and large distances","long",10,"Explain how wire length and resistor combinations affect resistance. Describe an appropriate practical investigation. (10 marks)","Measure V/I for different wire lengths, control material/diameter/temperature, compare series/parallel combinations, repeats and graph."),
 written("q9","Question 9 · RP17 and RP18 chemistry practicals","Movement and interactions","long",12,"Describe how to prepare a pure, dry soluble salt from an insoluble oxide or carbonate and how to measure temperature changes in solution reactions. (12 marks)","Warm acid, add excess insoluble solid, filter, evaporate/crystallise and dry. For temperature changes use insulated cup, measure initial/final temperatures, repeat and control quantities."),
 written("q10","Question 10 · RP19 and RP21 chemical practicals","Movement and interactions","long",16,"Plan an investigation into the effect of concentration on reaction rate and describe how to investigate electrolysis of aqueous solutions using inert electrodes. (16 marks)","Measure gas volume or turbidity change at controlled conditions, vary concentration, repeat and graph rate. For electrolysis identify electrodes/ions/products and observe changes; include safety."),
 written("q11","Question 11 · AO3 practical evaluation","Physical sciences","long",16,"A practical dataset contains measurement uncertainty, anomalous values and a non-linear relationship. Evaluate the results and explain how the investigation could be improved. (16 marks)","Discuss repeatability/reproducibility, accuracy, precision, systematic/random error, graph choice, control variables, range, resolution and evidence-based improvements."),
];

const practicals:Record<string,string[]> = {
 life1:[],
 life2:[
  "RP3 · Microscope observations and labelled drawings",
  "RP4 · Osmosis in plant tissue",
  "RP7 · Food tests for carbohydrates, lipids and proteins",
  "RP8 · Human reaction time",
  "RP9 · Paper chromatography and Rf values",
  "RP10 · Photosynthesis rate using aquatic plants",
  "RP11 · Water sample analysis and distillation",
  "RP12 · Population sampling using quadrats and transects",
  "RP20 · Amylase activity at different pH values",
 ],
 physical1:[],
 physical2:[
  "RP1 · Density of regular/irregular solids and liquids",
  "RP2 · Specific heat capacity",
  "RP5 · Wave speed, frequency and wavelength",
  "RP6 · Infrared radiation absorption/emission",
  "RP13 · Force and spring extension",
  "RP14 · Force, mass and acceleration",
  "RP15 · I–V characteristics of circuit components",
  "RP16 · Resistance of wire and resistor combinations",
  "RP17 · Preparation of a pure soluble salt",
  "RP18 · Temperature changes in solution reactions",
  "RP19 · Concentration and reaction rate",
  "RP21 · Electrolysis of aqueous solutions",
 ],
};
const sets:Record<string,Q[]>={life1,life2,physical1,physical2};
const info:Record<string,{title:string;number:1|2|3|4;topics:string[];emphasis:string;source:string}> = {
 life1:{title:"Life and Environmental Sciences · Paper 1",number:1,topics:["4.1 Building blocks","4.2 Transport over larger distances","4.3 Interactions with the environment","4.4 Explaining change"],emphasis:"Greater emphasis on AO1 and AO2 knowledge and application.",source:"Life and environmental sciences: linked biology, chemistry and physics concepts across cells, transport, organisms, environment and change."},
 life2:{title:"Life and Environmental Sciences · Paper 2",number:2,topics:["4.1 Building blocks","4.2 Transport over larger distances","4.3 Interactions with the environment","4.4 Explaining change"],emphasis:"Greater emphasis on AO3 analysis and evaluation, including required practicals.",source:"Life and environmental sciences: practical investigation, experimental data, sampling, biological and environmental systems."},
 physical1:{title:"Physical Sciences · Paper 3",number:3,topics:["4.5 Building blocks for understanding","4.6 Interactions over small and large distances","4.7 Movement and interactions","4.8 Guiding Spaceship Earth towards a sustainable future"],emphasis:"Greater emphasis on AO1 and AO2 knowledge and application.",source:"Physical sciences: atomic and material structure, interactions, forces, motion, energy and resources."},
 physical2:{title:"Physical Sciences · Paper 4",number:4,topics:["4.5 Building blocks for understanding","4.6 Interactions over small and large distances","4.7 Movement and interactions","4.8 Guiding Spaceship Earth towards a sustainable future"],emphasis:"Greater emphasis on AO3 analysis and evaluation, including required practicals.",source:"Physical sciences: experimental data, practical methods, electricity, energy, waves, forces and chemical processes."},
};

function buildPaper(key:"life1"|"life2"|"physical1"|"physical2",tier:"Foundation"|"Higher"):OriginalMockBlueprint{
 const details=info[key];
 const questions=sets[key].map((question,index)=>({
  ...question,
  id:`aqa-8465-${key}-${tier.toLowerCase()}-q${index+1}`,
  title:`${tier} tier · ${question.title}`,
  prompt:tier==="Higher"
   ?`${question.prompt.replace(/ \(\d+ marks\)$/, "")} Higher-tier practice: apply precise scientific reasoning to unfamiliar evidence and justify the steps in your explanation. (${question.marks} marks)`
   :question.prompt,
  guidance:tier==="Higher"
   ?`${question.guidance} Higher-tier responses should show precise terminology, linked multi-step reasoning and quantitative interpretation.`
   :`${question.guidance} Foundation-tier responses should demonstrate accurate core knowledge and clear interpretation of evidence.`,
 }));
 return {
  id:`aqa-gcse-synergy-8465-${key}-${tier.toLowerCase()}`,
  title:`Combined Science: Synergy · ${details.title} · ${tier} tier`,
  qualification:"GCSE",board:"AQA",subject:"Combined Science: Synergy",specificationCode:SPEC,
  specificationReferenceUrl:REF,paperNumber:details.number,tier,durationMinutes:105,maximumMarks:100,calculatorAllowed:true,
  topics:details.topics,
  questionTypes:[
   "Written examination · 100 marks · 1 hour 45 minutes · 25% of GCSE",
   details.emphasis,
   "Multiple choice, structured, closed and open short-answer questions, calculations and extended responses",
   "All four papers in a candidate's series must be taken at the same tier",
   ...(practicals[key].length?["Required practicals: "+practicals[key].join("; ")]:[]),
  ],
  sourceMaterial:[{title:`${details.title} · ${tier} tier resource`,text:details.source}],
  questions,
 };
}

export const AQA_GCSE_COMBINED_SCIENCE_SYNERGY_8465_MOCKS:OriginalMockBlueprint[]=[
 buildPaper("life1","Foundation"),buildPaper("life2","Foundation"),buildPaper("physical1","Foundation"),buildPaper("physical2","Foundation"),
 buildPaper("life1","Higher"),buildPaper("life2","Higher"),buildPaper("physical1","Higher"),buildPaper("physical2","Higher"),
];
