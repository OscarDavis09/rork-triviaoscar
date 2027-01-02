import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC = "8464";
const REF = "https://www.aqa.org.uk/subjects/science/gcse/science-8464/specification/specification-at-a-glance";

type QuestionInput = Omit<OriginalMockQuestion,"id"> & {id:string};

const paperQuestionSets: Record<string, QuestionInput[]> = {
  "biology-1": [
    {id:"q1",title:"Cell biology · Cell structure",topic:"Cell biology",type:"short",marks:4,prompt:"Describe the functions of the nucleus, cell membrane and mitochondria in an animal cell. (4 marks)",guidance:"Award for genetic material/control in nucleus, control of movement into/out of cell by membrane, and aerobic respiration/energy release in mitochondria."},
    {id:"q2",title:"Cell biology · Microscopy",topic:"Cell biology",type:"calculation",marks:6,prompt:"An image of a cell is 36 mm wide. Its actual width is 120 µm. Calculate the magnification. Show your working. (6 marks)",guidance:"Convert 36 mm to 36,000 µm. Magnification = image size ÷ actual size = 36,000 ÷ 120 = ×300. Award conversion, formula and answer."},
    {id:"q3",title:"Cell biology · Transport",topic:"Cell biology",type:"long",marks:8,prompt:"Explain how diffusion, osmosis and active transport move substances into and out of cells. (8 marks)",guidance:"Explain net movement down a concentration gradient for diffusion, water movement through a partially permeable membrane for osmosis, and movement against a concentration gradient using energy for active transport. Apply to cell examples."},
    {id:"q4",title:"Organisation · Enzymes",topic:"Organisation",type:"long",marks:10,prompt:"Explain how temperature and pH affect enzyme activity. (10 marks)",guidance:"Discuss active-site specificity, collision frequency, optimum conditions, denaturation and changes to active-site shape. Link rate changes to enzyme-substrate complex formation."},
    {id:"q5",title:"Infection and response · Disease",topic:"Infection and response",type:"long",marks:12,prompt:"Explain how pathogens cause communicable disease and how the human body can defend itself against infection. (12 marks)",guidance:"Explain pathogen transmission and cell damage/toxins; barriers, phagocytosis, lymphocytes/antibodies and memory cells; include relevant examples and accurate terminology."},
    {id:"q6",title:"Bioenergetics · Photosynthesis",topic:"Bioenergetics",type:"long",marks:14,prompt:"Explain how light intensity, carbon dioxide concentration and temperature can limit the rate of photosynthesis. (14 marks)",guidance:"Explain limiting factors, enzyme-controlled reactions, light energy conversion, carbon dioxide as a reactant and the effect of temperature on enzymes. Interpret a suitable rate graph and identify plateaus."},
    {id:"q7",title:"Practical skills · Photosynthesis",topic:"Bioenergetics",type:"long",marks:16,prompt:"Plan an investigation into the effect of light intensity on the rate of photosynthesis using pondweed. Explain how variables should be controlled and how results should be processed. (16 marks)",guidance:"Credit suitable apparatus, independent/dependent variables, changing lamp distance or light intensity, measuring oxygen volume/bubbles over time, control of temperature/CO2/pondweed length, repeats, means, safety and evaluation."},
  ],
  "biology-2": [
    {id:"q1",title:"Homeostasis · Nervous system",topic:"Homeostasis and response",type:"short",marks:4,prompt:"State the roles of receptors and effectors in the nervous system. (4 marks)",guidance:"Receptors detect stimuli and generate impulses; effectors such as muscles or glands produce a response."},
    {id:"q2",title:"Homeostasis · Hormones",topic:"Homeostasis and response",type:"long",marks:6,prompt:"Explain how insulin helps control blood glucose concentration. (6 marks)",guidance:"Explain pancreatic release of insulin when blood glucose rises, increased uptake by cells and conversion of glucose to glycogen in liver/muscles; negative feedback."},
    {id:"q3",title:"Inheritance · Genetics",topic:"Inheritance, variation and evolution",type:"calculation",marks:8,prompt:"Two heterozygous parents for a dominant condition (Aa) have a child. Use a genetic diagram to calculate the probability that the child is unaffected. (8 marks)",guidance:"Aa × Aa gives AA, Aa, Aa, aa. Unaffected genotype aa = 1/4 = 25% where A is the dominant allele. Award diagram, gametes, genotypes and probability."},
    {id:"q4",title:"Inheritance · Variation",topic:"Inheritance, variation and evolution",type:"long",marks:10,prompt:"Explain how genetic and environmental factors can cause variation within a population. (10 marks)",guidance:"Discuss inherited alleles, mutation, sexual reproduction, meiosis/fertilisation, environmental influences and characteristics affected by both genes and environment."},
    {id:"q5",title:"Evolution · Natural selection",topic:"Inheritance, variation and evolution",type:"long",marks:12,prompt:"Explain how natural selection can lead to the evolution of antibiotic-resistant bacteria. (12 marks)",guidance:"Explain mutation creates variation, antibiotic selection pressure, susceptible bacteria die, resistant bacteria survive/reproduce and pass on alleles, increasing resistance frequency. Do not imply bacteria deliberately adapt."},
    {id:"q6",title:"Ecology · Ecosystems",topic:"Ecology",type:"long",marks:14,prompt:"Explain how changes in a population can affect other organisms in an ecosystem. Use food webs and interdependence in your answer. (14 marks)",guidance:"Explain predator-prey relationships, competition, resource availability, trophic levels and population changes using a coherent food-web example. Credit indirect effects and energy transfer."},
    {id:"q7",title:"Practical skills · Ecology",topic:"Ecology",type:"long",marks:16,prompt:"Describe how to investigate the distribution of a plant species across a field using a transect and quadrats. Explain how to improve reliability. (16 marks)",guidance:"Credit line transect, systematic quadrat placement, percentage cover/frequency, suitable sample size, consistent quadrat size, repeats, mean values, recording abiotic factors, avoiding bias and safe fieldwork."},
  ],
  "chemistry-1": [
    {id:"q1",title:"Atomic structure · Isotopes",topic:"Atomic structure and the periodic table",type:"short",marks:4,prompt:"Explain why isotopes of the same element have the same chemical properties but different masses. (4 marks)",guidance:"Same number of protons and electron arrangement; different numbers of neutrons, so different mass numbers."},
    {id:"q2",title:"Periodic table · Electronic structure",topic:"Atomic structure and the periodic table",type:"short",marks:6,prompt:"An atom has atomic number 17. State its electron arrangement and explain how this relates to its group in the periodic table. (6 marks)",guidance:"Electron arrangement 2,8,7; seven electrons in the outer shell means Group 7 in the older GCSE group numbering (Group 17 IUPAC)."},
    {id:"q3",title:"Bonding · Structure and properties",topic:"Bonding, structure and the properties of matter",type:"long",marks:8,prompt:"Compare the structure and properties of ionic and simple molecular covalent substances. (8 marks)",guidance:"Explain electron transfer/ions and giant lattice with strong electrostatic attractions; covalent molecules with shared pairs and weak intermolecular forces; melting/boiling points and electrical conductivity."},
    {id:"q4",title:"Quantitative chemistry · Relative formula mass",topic:"Quantitative chemistry",type:"calculation",marks:10,prompt:"Calculate the relative formula mass (Mr) of calcium hydroxide, Ca(OH)2. Use Ca=40, O=16 and H=1. (10 marks)",guidance:"Mr = 40 + 2(16 + 1) = 74. Award correct atom counts, substitution, arithmetic and final answer."},
    {id:"q5",title:"Chemical changes · Electrolysis",topic:"Chemical changes",type:"long",marks:12,prompt:"Explain what happens during electrolysis of molten lead bromide, including the reactions at both electrodes. (12 marks)",guidance:"Lead ions move to cathode and gain electrons to form lead; bromide ions move to anode and lose electrons to form bromine. Include half-equations: Pb2+ + 2e− → Pb; 2Br− → Br2 + 2e−."},
    {id:"q6",title:"Energy changes · Reaction profiles",topic:"Energy changes",type:"long",marks:14,prompt:"Compare exothermic and endothermic reactions using energy-transfer descriptions and reaction profiles. (14 marks)",guidance:"Explain transfer to/from surroundings, temperature change, relative reactant/product energy, activation energy and labelled reaction profiles. Credit bond breaking and bond formation energy."},
    {id:"q7",title:"Practical skills · Making salts",topic:"Chemical changes",type:"long",marks:16,prompt:"Describe a method to prepare a pure, dry sample of a soluble salt from an insoluble base and an acid. Explain how to obtain crystals. (16 marks)",guidance:"Warm acid, add excess insoluble base until no more reacts, filter excess solid, gently evaporate filtrate to crystallisation point, cool to crystallise, filter and dry crystals. Include safety and purity reasoning."},
  ],
  "chemistry-2": [
    {id:"q1",title:"Rates · Collision theory",topic:"The rate and extent of chemical change",type:"short",marks:4,prompt:"State two ways to increase the rate of a reaction between a solid and a solution. (4 marks)",guidance:"Any two: increase temperature, concentration, surface area of solid, or add a suitable catalyst. One mark each with explanation where appropriate."},
    {id:"q2",title:"Rates · Calculations",topic:"The rate and extent of chemical change",type:"calculation",marks:6,prompt:"A reaction produces 90 cm³ of gas in 30 seconds. Calculate the mean rate of gas production. (6 marks)",guidance:"Mean rate = volume ÷ time = 90 ÷ 30 = 3 cm³/s. Award formula, substitution and units."},
    {id:"q3",title:"Organic chemistry · Crude oil",topic:"Organic chemistry",type:"long",marks:8,prompt:"Explain how fractional distillation separates crude oil into useful fractions and why different fractions have different boiling points. (8 marks)",guidance:"Explain mixture of hydrocarbons, heating/vaporisation, fractionating column temperature gradient, condensation at different heights and effect of chain length/intermolecular forces."},
    {id:"q4",title:"Chemical analysis · Tests",topic:"Chemical analysis",type:"short",marks:10,prompt:"Describe tests for hydrogen, oxygen, carbon dioxide and chlorine gases. (10 marks)",guidance:"Hydrogen gives squeaky pop with lit splint; oxygen relights glowing splint; carbon dioxide turns limewater cloudy; chlorine bleaches damp litmus paper."},
    {id:"q5",title:"Atmosphere · Climate change",topic:"Chemistry of the atmosphere",type:"long",marks:12,prompt:"Explain how human activity can change the composition of the atmosphere and contribute to climate change. (12 marks)",guidance:"Discuss fossil-fuel combustion, deforestation, carbon dioxide, methane, enhanced greenhouse effect and consequences. Distinguish greenhouse effect from ozone depletion."},
    {id:"q6",title:"Using resources · Life cycle assessment",topic:"Using resources",type:"long",marks:14,prompt:"Explain how a life cycle assessment can be used to compare the environmental impacts of two products. (14 marks)",guidance:"Consider raw material extraction, manufacture, use, transport and disposal; quantify impacts where possible; explain weighting/subjectivity and compare fairly."},
    {id:"q7",title:"Practical skills · Rates investigation",topic:"The rate and extent of chemical change",type:"long",marks:16,prompt:"Plan an investigation into how concentration affects the rate of reaction between magnesium and hydrochloric acid. Explain variables, measurements and processing. (16 marks)",guidance:"Credit controlled acid volumes/concentrations, magnesium mass/surface area, gas syringe or mass loss, timed measurements, repeats, rate calculation, graph, safety and reliability."},
  ],
  "physics-1": [
    {id:"q1",title:"Energy · Stores and transfers",topic:"Energy",type:"short",marks:4,prompt:"Name two energy stores and describe one way energy can be transferred between stores. (4 marks)",guidance:"Credit chemical, kinetic, gravitational, elastic, thermal, magnetic, electrostatic or nuclear stores and transfer mechanically, electrically, by heating or radiation."},
    {id:"q2",title:"Energy · Efficiency",topic:"Energy",type:"calculation",marks:6,prompt:"A device transfers 500 J usefully from a total input of 800 J. Calculate its efficiency as a percentage. (6 marks)",guidance:"Efficiency = useful output ÷ total input = 500 ÷ 800 = 0.625 = 62.5%. Award method and %."},
    {id:"q3",title:"Electricity · Circuits",topic:"Electricity",type:"long",marks:8,prompt:"Explain the difference between current and potential difference and describe how they are measured in a circuit. (8 marks)",guidance:"Current is rate of charge flow, measured in series with an ammeter; potential difference is energy transferred per unit charge, measured in parallel with a voltmeter."},
    {id:"q4",title:"Electricity · Resistance",topic:"Electricity",type:"calculation",marks:10,prompt:"A component has a potential difference of 12 V and a current of 0.5 A. Calculate its resistance. (10 marks)",guidance:"R = V ÷ I = 12 ÷ 0.5 = 24 Ω. Award formula, substitution and unit."},
    {id:"q5",title:"Particle model · Density",topic:"Particle model of matter",type:"calculation",marks:12,prompt:"A metal block has a mass of 540 g and a volume of 200 cm³. Calculate its density in g/cm³. (12 marks)",guidance:"Density = mass ÷ volume = 540 ÷ 200 = 2.7 g/cm³. Award formula, substitution, answer and unit."},
    {id:"q6",title:"Atomic structure · Radiation",topic:"Atomic structure",type:"long",marks:14,prompt:"Compare alpha, beta and gamma radiation in terms of their nature, ionising power and penetration. (14 marks)",guidance:"Alpha is helium nucleus, strongly ionising, short range/stopped by paper; beta is fast electron, medium ionising/penetrating, stopped by thin aluminium; gamma is electromagnetic wave, weakly ionising/highly penetrating, reduced by thick lead/concrete."},
    {id:"q7",title:"Practical skills · Resistance",topic:"Electricity",type:"long",marks:16,prompt:"Describe how to investigate the relationship between the length of a resistance wire and its resistance. Explain how to control variables and improve reliability. (16 marks)",guidance:"Use circuit with ammeter in series and voltmeter in parallel, vary wire length, measure V and I, calculate R, control material/thickness/temperature, repeat, average and plot resistance against length. Include safe current and heating precautions."},
  ],
  "physics-2": [
    {id:"q1",title:"Forces · Resultant force",topic:"Forces",type:"short",marks:4,prompt:"State what is meant by a resultant force and describe what happens when the resultant force on an object is zero. (4 marks)",guidance:"Resultant is the overall vector sum of forces. Zero resultant means object remains at rest or continues at constant velocity (Newton's first law)."},
    {id:"q2",title:"Forces · Motion",topic:"Forces",type:"calculation",marks:6,prompt:"A car accelerates from 4 m/s to 20 m/s in 8 seconds. Calculate its acceleration. (6 marks)",guidance:"a = (v − u) ÷ t = (20 − 4) ÷ 8 = 2 m/s². Award formula, substitution and units."},
    {id:"q3",title:"Forces · Momentum",topic:"Forces",type:"long",marks:8,prompt:"Explain how the stopping distance of a vehicle can be affected by speed, road conditions and driver condition. (8 marks)",guidance:"Distinguish thinking and braking distance. Explain speed, tiredness, alcohol/drugs, distractions, wet/icy roads, tyre/brake condition and kinetic energy effects."},
    {id:"q4",title:"Waves · Properties",topic:"Waves",type:"calculation",marks:10,prompt:"A wave has frequency 5 Hz and wavelength 0.8 m. Calculate its speed. (10 marks)",guidance:"Wave speed = frequency × wavelength = 5 × 0.8 = 4 m/s. Award formula, substitution and units."},
    {id:"q5",title:"Waves · Electromagnetic spectrum",topic:"Waves",type:"long",marks:12,prompt:"Describe the order of the electromagnetic spectrum and compare two uses and associated risks of electromagnetic waves. (12 marks)",guidance:"Order: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma. Discuss applications and risks such as heating, skin/eye damage and ionising effects."},
    {id:"q6",title:"Magnetism · Electromagnetism",topic:"Magnetism and electromagnetism",type:"long",marks:14,prompt:"Explain how an electric motor works using the motor effect and describe how its turning force can be increased. (14 marks)",guidance:"Explain current-carrying conductor in magnetic field experiences force, opposite forces on coil sides create rotation, split-ring commutator reverses current each half turn. Increase current, magnetic field strength or number of turns."},
    {id:"q7",title:"Practical skills · Waves",topic:"Waves",type:"long",marks:16,prompt:"Describe an investigation to measure the speed of waves on a water surface. Explain how wavelength and frequency can be measured and how uncertainty can be reduced. (16 marks)",guidance:"Credit ripple tank or suitable water-wave setup, measure several wavelengths across distance and divide, measure frequency with timed wavefront count, calculate v=fλ, repeats, avoid parallax and control depth/source frequency."},
  ],
};

const sourceByPaper: Record<string,{title:string;text:string}[]> = {
  "biology-1":[{title:"Resource · Cell and enzyme data",text:"A student measures enzyme activity at different temperatures and records the number of product units formed per minute. A second investigation measures the diameter of a cell image for a microscopy calculation."}],
  "biology-2":[{title:"Resource · Ecology survey",text:"A field survey records plant frequency in quadrats along a transect from a shaded woodland edge to an open grassland. The student repeats each measurement at five positions."}],
  "chemistry-1":[{title:"Resource · Chemical data",text:"Relative atomic masses: Ca=40, O=16, H=1. Lead bromide is an ionic compound that can be electrolysed when molten. A soluble salt is to be prepared from an acid and an insoluble base."}],
  "chemistry-2":[{title:"Resource · Reaction and resource data",text:"A gas-producing reaction forms 90 cm³ of gas in 30 seconds. A product life cycle includes extraction, manufacture, transport, use and disposal stages."}],
  "physics-1":[{title:"Resource · Measurements",text:"A device has useful energy output 500 J and total energy input 800 J. A component has 12 V across it and current 0.5 A. A metal block has mass 540 g and volume 200 cm³."}],
  "physics-2":[{title:"Resource · Wave and motion data",text:"A car changes speed from 4 m/s to 20 m/s in 8 seconds. A wave has frequency 5 Hz and wavelength 0.8 m. Students can use these values for calculations."}],
};

function buildPaper(subject:"Biology"|"Chemistry"|"Physics",paperNumber:1|2,tier:"Foundation"|"Higher",key:string):OriginalMockBlueprint{
  const tierSuffix=tier.toLowerCase();
  const questions=paperQuestionSets[key].map((question,index)=>({
    ...question,
    id:`aqa-combined-${key}-${tierSuffix}-q${index+1}`,
    title:`${tier} · ${question.title}`,
    prompt:tier==="Higher"
      ? `${question.prompt.replace(/ \(\d+ marks\)$/, "")} Higher tier: support your answer with precise scientific reasoning, calculations or linked explanations where relevant. (${question.marks} marks)`
      : question.prompt,
    guidance:tier==="Higher"
      ? `${question.guidance} Higher-tier responses should include more precise scientific terminology, multi-step reasoning and quantitative interpretation where relevant.`
      : `${question.guidance} Foundation-tier responses should focus on accurate core knowledge, clear explanations and correct use of units where relevant.`,
  }));
  return {
    id:`aqa-gcse-combined-science-8464-${key}-${tierSuffix}`,
    title:`${subject} · Paper ${paperNumber} · ${tier} tier`,
    qualification:"GCSE",board:"AQA",subject:"Combined Science",specificationCode:SPEC,
    specificationReferenceUrl:REF,paperNumber,tier,durationMinutes:75,maximumMarks:70,
    calculatorAllowed:true,
    topics:paperNumber===1
      ? subject==="Biology"?["Cell biology","Organisation","Infection and response","Bioenergetics"]
        :subject==="Chemistry"?["Atomic structure and the periodic table","Bonding, structure and properties of matter","Quantitative chemistry","Chemical changes","Energy changes"]
        :["Energy","Electricity","Particle model of matter","Atomic structure"]
      : subject==="Biology"?["Homeostasis and response","Inheritance, variation and evolution","Ecology"]
        :subject==="Chemistry"?["The rate and extent of chemical change","Organic chemistry","Chemical analysis","Chemistry of the atmosphere","Using resources"]
        :["Forces","Waves","Magnetism and electromagnetism"],
    questionTypes:["Original full-paper practice · 70 marks · 1 hour 15 minutes","Foundation and Higher tiers provided separately","Structured short answers, calculations, extended responses and required-practical skills"],
    sourceMaterial:sourceByPaper[key],
    questions,
  };
}

export const AQA_GCSE_COMBINED_SCIENCE_TRILOGY_MOCKS:OriginalMockBlueprint[] = [
  buildPaper("Biology",1,"Foundation","biology-1"),
  buildPaper("Biology",1,"Higher","biology-1"),
  buildPaper("Biology",2,"Foundation","biology-2"),
  buildPaper("Biology",2,"Higher","biology-2"),
  buildPaper("Chemistry",1,"Foundation","chemistry-1"),
  buildPaper("Chemistry",1,"Higher","chemistry-1"),
  buildPaper("Chemistry",2,"Foundation","chemistry-2"),
  buildPaper("Chemistry",2,"Higher","chemistry-2"),
  buildPaper("Physics",1,"Foundation","physics-1"),
  buildPaper("Physics",1,"Higher","physics-1"),
  buildPaper("Physics",2,"Foundation","physics-2"),
  buildPaper("Physics",2,"Higher","physics-2"),
];
