import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC="J260";
const REF="https://www.ocr.org.uk/qualifications/gcse/twenty-first-century-science-suite-combined-science-b-j260-from-2016/specification-at-a-glance/";
type Q=OriginalMockQuestion;
const mcq=(id:string,title:string,topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number,guidance:string):Q=>({
 id,title,topic,type:"mcq",marks:2,prompt,options,correctAnswerIndex,guidance,
});
const written=(id:string,title:string,topic:string,type:"short"|"long"|"calculation",marks:number,prompt:string,guidance:string):Q=>({
 id,title,topic,type,marks,prompt,guidance,
});

const sets:Record<string,Q[]> = {
 biology:[
  mcq("m1","Section A · You and your genes","You and your genes","Where is most genetic material found in a human cell?",["Nucleus","Cell membrane","Cytoplasm","Mitochondrion only"],0,"A. Most genetic material is contained in chromosomes in the nucleus."),
  mcq("m2","Section A · Keeping healthy","Keeping healthy","Which cells produce antibodies?",["Red blood cells","Lymphocytes","Platelets","Nerve cells"],1,"B. Lymphocytes can produce antibodies."),
  mcq("m3","Section A · Food and ecosystems","Living together – food and ecosystems","Which process transfers energy from light into chemical energy in biomass?",["Respiration","Photosynthesis","Decomposition","Transpiration"],1,"B. Photosynthesis converts light energy into chemical energy stored in glucose."),
  mcq("m4","Section A · Human body","The human body – staying alive","Which organ produces insulin?",["Liver","Pancreas","Kidney","Lung"],1,"B. Insulin is produced by the pancreas."),
  mcq("m5","Section A · Practical skills","Practical skills","Which technique is most suitable for estimating the abundance of a plant in a grassland?",["Quadrat sampling","Titration","Chromatography","Dissection"],0,"A. Quadrat sampling estimates plant frequency or percentage cover."),
  written("q1","Section B · Inheritance","You and your genes","long",15,"Explain how genes and alleles influence inherited characteristics and how variation can arise between individuals. (15 marks)","Explain DNA, genes, chromosomes, alleles, dominant/recessive inheritance, gametes, fertilisation, mutation and sexual reproduction. Distinguish genetic and environmental variation."),
  written("q2","Section B · Disease and health","Keeping healthy","long",20,"Explain how pathogens cause disease and how the body and medical interventions can prevent or treat infection. (20 marks)","Discuss pathogen transmission, toxins/cell damage, barriers, phagocytes, lymphocytes, antibodies, vaccination, antibiotics and antimicrobial resistance. Explain that antibiotics do not treat viruses."),
  written("q3","Section B · Ecosystems","Living together – food and ecosystems","long",25,"Using the data, analyse how changes in food availability and environmental conditions can affect populations and energy transfer in an ecosystem. (25 marks)","Use food-chain/web evidence, trophic levels, biomass/energy transfer, photosynthesis, competition, predator-prey relationships, decomposers and abiotic conditions. Interpret patterns and anomalies."),
  written("q4","Section B · Practical and scientific ideas","Ideas about Science and Practical Skills","long",25,"A student investigates how light intensity affects photosynthesis. Evaluate the method and results, identify sources of uncertainty and propose improvements. (25 marks)","Assess variables, light measurement/distance, oxygen production, temperature/CO2 controls, repeats, sample size, calibration, uncertainty, anomalies and justified improvements. Apply evidence rather than generic statements."),
 ],
 chemistry:[
  mcq("m1","Section A · Air and water","Air and water","Which gas makes up the largest proportion of dry air?",["Oxygen","Nitrogen","Carbon dioxide","Argon"],1,"B. Nitrogen makes up about 78% of dry air."),
  mcq("m2","Section A · Chemical patterns","Chemical patterns","What happens to atomic number across a period?",["It decreases","It stays constant","It increases by one for each element","It doubles"],2,"C. Atomic number increases by one across the periodic table."),
  mcq("m3","Section A · Natural environment","Chemicals of the natural environment","Which ion is responsible for acidity in aqueous solutions?",["Hydrogen ion","Sodium ion","Chloride ion","Calcium ion"],0,"A. Acidity is associated with hydrogen ions in solution."),
  mcq("m4","Section A · Chemical analysis","Chemical analysis","Which method separates substances in a mixture based on their movement through a stationary phase?",["Filtration","Chromatography","Distillation only","Evaporation"],1,"B. Chromatography separates substances by different affinities for mobile and stationary phases."),
  mcq("m5","Section A · Practical skills","Practical skills","Which apparatus is used to measure the volume of gas produced in a reaction?",["Gas syringe","Balance","Thermometer","Measuring cylinder for solids"],0,"A. A gas syringe measures gas volume."),
  written("q1","Section B · Chemical patterns","Chemical patterns","long",15,"Explain how the periodic table can be used to predict the properties and reactions of elements. (15 marks)","Discuss atomic number, electron arrangement, groups, periods, metals/non-metals, Group 1/7/0 trends and links between outer electrons and reactivity."),
  written("q2","Section B · Materials and bonding","Material choices","long",20,"Compare the properties and uses of different materials, explaining how structure and bonding influence their properties. (20 marks)","Discuss ionic, covalent molecular, giant covalent and metallic structures; conductivity, melting point, hardness, malleability and material selection."),
  written("q3","Section B · Making useful chemicals","Making useful chemicals","calculation",25,"A reaction uses 12 g of magnesium and produces 20 g of magnesium oxide. Calculate the mass of oxygen that reacted and explain how the result supports conservation of mass. (25 marks)","Mass of oxygen = 20 − 12 = 8 g. Explain atoms are rearranged, not created or destroyed, in a closed system. Include method, units and limitations such as measurement uncertainty."),
  written("q4","Section B · Chemical analysis and practical","Chemical analysis and Practical Skills","long",25,"Plan and evaluate a practical investigation to identify an unknown aqueous salt using suitable chemical tests. (25 marks)","Select appropriate flame tests, precipitation tests and gas tests; describe safe procedures, controls, observations, inference, repeats, reliability, uncertainty and evidence-based identification."),
 ],
 physics:[
  mcq("m1","Section A · Radiation and waves","Radiation and waves","Which wave can travel through a vacuum?",["Sound","Water wave","Electromagnetic wave","Seismic S-wave"],2,"C. Electromagnetic waves do not require a medium."),
  mcq("m2","Section A · Sustainable energy","Sustainable energy","Which is a renewable energy resource?",["Coal","Natural gas","Wind","Oil"],2,"C. Wind is naturally replenished."),
  mcq("m3","Section A · Electric circuits","Electric circuits","Which instrument measures potential difference?",["Ammeter","Voltmeter","Thermometer","Barometer"],1,"B. A voltmeter measures potential difference and is connected in parallel."),
  mcq("m4","Section A · Motion","Explaining motion","What is the unit of acceleration?",["m/s","m/s²","N","J"],1,"B. Acceleration is measured in metres per second squared."),
  mcq("m5","Section A · Practical skills","Practical skills","What is the independent variable in an investigation of extension against force?",["Extension","Force","Wire temperature","Measurement uncertainty"],1,"B. Force is deliberately changed."),
  written("q1","Section B · Motion and forces","Explaining motion","calculation",15,"A vehicle accelerates uniformly from 5 m/s to 25 m/s in 10 seconds. Calculate its acceleration and explain the relationship between resultant force and acceleration. (15 marks)","Acceleration = (25−5)/10 = 2 m/s². Explain Newton's second law F=ma and direction of acceleration."),
  written("q2","Section B · Energy","Sustainable energy","long",20,"Compare renewable and non-renewable methods of generating electricity, considering reliability, cost and environmental impact. (20 marks)","Compare fossil fuels, nuclear, wind, solar, hydro and tidal. Assess emissions, waste, intermittency, dispatchability, resource depletion, land use, cost and energy security."),
  written("q3","Section B · Radioactivity and matter","Radioactive materials and Matter – models and explanations","long",25,"Explain the properties of alpha, beta and gamma radiation and evaluate how radioactive sources can be used safely. (25 marks)","Discuss nature, charge, ionisation, penetration, shielding, half-life, contamination versus irradiation, exposure time, distance, handling and monitoring."),
  written("q4","Section B · Scientific investigation","Ideas about Science and Practical Skills","long",25,"A student investigates the relationship between current and potential difference for a component. Explain a suitable method, analyse possible results and evaluate reliability and safety. (25 marks)","Use circuit diagram, ammeter in series, voltmeter in parallel, variable resistor, repeated readings, I–V graph, component heating, control variables, uncertainties and safe low-voltage supply."),
 ],
 combined:[
  mcq("m1","Section A · Synoptic science","Ideas about Science","Which statement best describes a scientific model?",["A simplified representation used to explain or predict phenomena","A guaranteed exact copy of reality","A personal opinion that cannot be tested","A result that never changes"],0,"A. Models simplify systems and can be tested and refined against evidence."),
  mcq("m2","Section A · Practical skills","Practical Skills","Why are repeat measurements useful?",["They remove all uncertainty","They help identify anomalies and improve reliability","They guarantee a hypothesis is correct","They change the independent variable"],1,"B. Repeats help identify anomalies and calculate a more reliable mean."),
  mcq("m3","Section A · Energy and ecosystems","Synoptic science","Which process transfers energy from the Sun into chemical stores in food?",["Respiration","Photosynthesis","Evaporation","Diffusion"],1,"B. Photosynthesis stores light energy in chemical bonds."),
  mcq("m4","Section A · Materials and resources","Synoptic science","Which action is most likely to reduce demand for newly extracted materials?",["Single-use consumption","Recycling and reuse","Increasing landfill","Reducing product repair"],1,"B. Reuse and recycling reduce demand for virgin resources."),
  mcq("m5","Section A · Quantitative skills","Quantitative skills","A value increases from 40 to 50. What is the percentage increase?",["10%","20%","25%","50%"],2,"C. Increase 10 ÷ 40 × 100 = 25%."),
  written("q1","Section B · Integrated biology and chemistry","Synoptic science","long",15,"Explain how carbon moves through living organisms and the atmosphere, including the roles of photosynthesis, respiration and decomposition. (15 marks)","Explain carbon dioxide uptake by photosynthesis, transfer through food chains, respiration, decomposition and combustion. Link biological and chemical processes."),
  written("q2","Section B · Integrated physics and chemistry","Synoptic science","long",15,"Explain how energy transfers and chemical reactions are involved in electricity generation using a fuel or renewable resource. (15 marks)","Trace energy stores/transfers and generator operation where relevant; discuss chemical energy, thermal energy, kinetic energy and electrical output, with efficiency and losses."),
  written("q3","Section B · Scientific evidence","Ideas about Science","long",17,"A scientific claim is supported by a small set of measurements from one investigation. Evaluate the strength of the evidence and explain how confidence could be improved. (17 marks)","Discuss sample size, repeats, control variables, accuracy, precision, uncertainty, reproducibility, peer review, alternative explanations and appropriate cautious conclusions."),
  written("q4","Section B · Practical and quantitative skills","Practical Skills and Quantitative Skills","long",18,"Use the supplied dataset to calculate a mean and percentage change, describe the pattern and evaluate whether the evidence supports the stated conclusion. (18 marks)","Calculate accurately with units, identify trend/anomaly, distinguish correlation from causation, consider uncertainty and sample limitations, and make a proportionate evidence-based conclusion."),
 ],
};

const topicMap:Record<string,string[]> = {
 biology:["B1 You and your genes","B2 Keeping healthy","B3 Living together – food and ecosystems","B4 Using food and controlling growth","B5 The human body – staying alive","B6 Life on Earth – past, present and future","BCP7 Ideas about Science","BCP8 Practical Skills"],
 chemistry:["C1 Air and water","C2 Chemical patterns","C3 Chemicals of the natural environment","C4 Material choices","C5 Chemical analysis","C6 Making useful chemicals","BCP7 Ideas about Science","BCP8 Practical Skills"],
 physics:["P1 Radiation and waves","P2 Sustainable energy","P3 Electric circuits","P4 Explaining motion","P5 Radioactive materials","P6 Matter – models and explanations","BCP7 Ideas about Science","BCP8 Practical Skills"],
 combined:["B1–B6 Biology","C1–C6 Chemistry","P1–P6 Physics","BCP7 Ideas about Science","BCP8 Practical Skills"],
};
const titles:Record<string,string>={biology:"Biology",chemistry:"Chemistry",physics:"Physics",combined:"Combined Science"};

function buildPaper(key:"biology"|"chemistry"|"physics"|"combined",tier:"Foundation"|"Higher",paperNumber:number):OriginalMockBlueprint{
 const questions=sets[key].map((question,index)=>({
   ...question,
   id:`ocr-j260-${key}-${tier.toLowerCase()}-q${index+1}`,
   title:`${tier} tier · ${question.title}`,
   prompt:tier==="Higher"
    ?`${question.prompt.replace(/ \(\d+ marks\)$/, "")} Higher-tier practice: apply the scientific model to unfamiliar evidence and justify each step. (${question.marks} marks)`
    :question.prompt,
   guidance:tier==="Higher"
    ?`${question.guidance} Higher-tier responses should include detailed application, precise terminology and multi-step reasoning.`
    :`${question.guidance} Foundation-tier responses should demonstrate clear core knowledge and accurate interpretation of evidence.`,
 }));
 return {
  id:`ocr-gcse-combined-science-j260-${key}-${tier.toLowerCase()}`,
  title:`Combined Science B · ${titles[key]} · ${tier} tier`,
  qualification:"GCSE",board:"OCR",subject:"Combined Science B (Twenty First Century)",specificationCode:SPEC,
  specificationReferenceUrl:REF,paperNumber,tier,durationMinutes:105,
  maximumMarks:key==="combined"?75:95,calculatorAllowed:true,
  topics:topicMap[key],
  questionTypes:["Written examination · 1 hour 45 minutes","Short-answer practical, mathematical, objective, synoptic and structured questions","Extended Level of Response questions","Original practice paper aligned to the J260 component structure"],
  sourceMaterial:[{title:`${titles[key]} · J260 resource`,text:key==="combined"
   ?"This synoptic paper draws on biology, chemistry, physics, Ideas about Science and Practical Skills across the qualification."
   :`This paper assesses all ${titles[key]} chapters and integrates Ideas about Science and Practical Skills.`}],
  questions,
 };
}

export const OCR_GCSE_COMBINED_SCIENCE_B_J260_MOCKS:OriginalMockBlueprint[]=[
 buildPaper("biology","Foundation",1),buildPaper("chemistry","Foundation",2),buildPaper("physics","Foundation",3),buildPaper("combined","Foundation",4),
 buildPaper("biology","Higher",5),buildPaper("chemistry","Higher",6),buildPaper("physics","Higher",7),buildPaper("combined","Higher",8),
];
