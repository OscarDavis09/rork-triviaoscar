import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC="1SC0";
const REF="https://qualifications.pearson.com/en/qualifications/edexcel-gcses/sciences-2016/combined-science.html";
type Q=OriginalMockQuestion;
const mcq=(id:string,title:string,topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number,guidance:string):Q=>({
 id,title,topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance,
});
const written=(id:string,title:string,topic:string,type:"short"|"long"|"calculation",marks:number,prompt:string,guidance:string):Q=>({
 id,title,topic,type,marks,prompt,guidance,
});

const sets:Record<string,Q[]> = {
 bio1:[
  mcq("q1","Question 1 · Cells and control","Cells and control","Which organelle contains most of the genetic material in a human cell?",["Nucleus","Ribosome","Cell membrane","Cytoplasm"],0,"A. The nucleus contains chromosomes made from DNA."),
  written("q2","Question 2 · Cell biology","Key concepts in biology", "short",5,"Describe how the structures of a bacterial cell differ from those of a typical animal cell. (5 marks)","Credit absence of nucleus, circular chromosomal DNA, plasmids, cell wall, membrane, cytoplasm, ribosomes and possible flagellum."),
  written("q3","Question 3 · Microscopy","Cells and control","calculation",8,"A cell image is 30 mm wide. The actual cell is 75 µm wide. Calculate the magnification. Show your working. (8 marks)","Convert 30 mm to 30,000 µm. Magnification = image size ÷ actual size = 30,000 ÷ 75 = ×400. Award unit conversion, formula and answer."),
  written("q4","Question 4 · Genetics","Genetics","long",10,"Explain how DNA, genes and chromosomes are related and how alleles can influence inherited characteristics. (10 marks)","Explain DNA as genetic material, genes as sections of DNA, chromosomes as long DNA molecules, alleles as variants and inheritance through gametes."),
  written("q5","Question 5 · Natural selection","Natural selection and genetic modification","long",16,"Explain how natural selection can lead to antibiotic resistance in a bacterial population. (16 marks)","Explain mutation creates variation, antibiotic is a selection pressure, susceptible bacteria are killed, resistant bacteria survive and reproduce, resistance alleles are inherited and become more common. Do not suggest bacteria deliberately adapt."),
  written("q6","Question 6 · Health and disease","Health, disease and the development of medicines","long",20,"Evaluate how vaccination and the development of medicines can reduce the spread and impact of communicable disease. (20 marks)","Discuss immune response, memory cells, herd protection, vaccine effectiveness and uptake, antibiotics/antivirals, resistance, clinical testing, placebo/control groups, side effects, cost and access."),
 ],
 bio2:[
  mcq("q1","Question 1 · Plant structures","Plant structures and their functions","Which tissue transports water and mineral ions from roots to leaves?",["Phloem","Xylem","Epidermis","Palisade mesophyll"],1,"B. Xylem transports water and mineral ions."),
  written("q2","Question 2 · Photosynthesis","Plant structures and their functions","short",5,"State the word equation for photosynthesis and identify two factors that can limit its rate. (5 marks)","Carbon dioxide + water → glucose + oxygen; light intensity, carbon dioxide concentration or temperature."),
  written("q3","Question 3 · Homeostasis","Animal coordination, control and homeostasis","long",8,"Explain how insulin helps regulate blood glucose concentration. (8 marks)","Pancreas detects raised blood glucose and releases insulin; cells take up glucose and liver/muscle convert it to glycogen; negative feedback restores level."),
  written("q4","Question 4 · Exchange and transport","Exchange and transport in animals","long",10,"Explain how the structure of the lungs supports efficient gas exchange. (10 marks)","Large surface area of alveoli, thin moist walls, dense capillary network, ventilation and blood flow maintain concentration gradients; diffusion of oxygen and carbon dioxide."),
  written("q5","Question 5 · Ecosystems","Ecosystems and material cycles","calculation",16,"A food chain transfers 15,000 kJ to producers. If 8% is transferred to primary consumers, calculate the energy transferred and explain why energy transfer is inefficient. (16 marks)","15,000 × 0.08 = 1,200 kJ. Energy is lost through respiration/heat, movement, waste, uneaten material and une digested biomass. Award calculation and explanation."),
  written("q6","Question 6 · Core practical","Ecosystems and material cycles","long",20,"Describe how to investigate the relationship between organisms and their environment using quadrats and a belt transect. Explain how to improve the reliability of the results. (20 marks)","Use a transect across an environmental gradient, place quadrats systematically at regular intervals, identify species and estimate frequency/percentage cover, repeat transects, calculate means, control sampling method and consider bias."),
 ],
 chem1:[
  mcq("q1","Question 1 · Chemical changes","Chemical changes","Which particles are transferred when an ionic bond forms?",["Neutrons","Electrons","Protons","Molecules"],1,"B. Ionic bonding involves transfer of electrons."),
  written("q2","Question 2 · States of matter","States of matter and mixtures","short",5,"Describe the arrangement and movement of particles in a liquid and a gas. (5 marks)","Liquid particles are close together, randomly arranged and move past each other; gas particles are far apart and move rapidly/randomly."),
  written("q3","Question 3 · Quantitative chemistry","Key concepts in chemistry","calculation",8,"Calculate the relative formula mass (Mr) of aluminium oxide, Al2O3. Use Al=27 and O=16. (8 marks)","Mr = 2×27 + 3×16 = 54 + 48 = 102. Award atom counts, substitution and answer."),
  written("q4","Question 4 · Chemical changes","Chemical changes","long",10,"Explain how electrolysis can be used to extract a reactive metal from a molten ionic compound. (10 marks)","Explain mobile ions, positive ions moving to cathode and gaining electrons, negative ions moving to anode and losing electrons, with suitable half-equations."),
  written("q5","Question 5 · Extracting metals","Extracting metals and equilibria","long",16,"Explain how the reactivity series can be used to predict metal extraction methods and displacement reactions. (16 marks)","Relate reactivity to ease of reduction; metals less reactive than carbon can often be extracted by reduction with carbon, more reactive metals by electrolysis; displacement by a more reactive metal."),
  written("q6","Question 6 · Practical chemistry","Chemical changes","long",20,"Describe a method to investigate the pH change when powdered calcium hydroxide is added to a fixed volume of dilute hydrochloric acid. Explain how to improve accuracy and safety. (20 marks)","Use measured acid volume/concentration, calibrated pH probe or indicator, add weighed calcium hydroxide in small amounts, stir and record pH, repeat, control temperature, use PPE and handle alkali/acid safely."),
 ],
 chem2:[
  mcq("q1","Question 1 · Periodic table","Groups in the periodic table","Which group contains the noble gases?",["Group 1","Group 7","Group 0/18","Group 2"],2,"C. Noble gases are in Group 0 (modern Group 18)."),
  written("q2","Question 2 · Group trends","Groups in the periodic table","short",5,"Describe how the reactivity of Group 1 metals changes down the group. (5 marks)","Reactivity increases down the group because the outer electron is further from the nucleus and more shielded, so it is lost more easily."),
  written("q3","Question 3 · Rates of reaction","Rates of reaction and energy changes","calculation",8,"A reaction produces 84 cm³ of gas in 28 seconds. Calculate the mean rate of gas production. (8 marks)","Rate = 84 ÷ 28 = 3 cm³/s. Award formula, substitution, answer and units."),
  written("q4","Question 4 · Energy changes","Rates of reaction and energy changes","long",10,"Explain how an energy level diagram shows whether a reaction is exothermic or endothermic. (10 marks)","Compare reactant/product energy, direction of energy transfer, temperature change, activation energy and energy profile."),
  written("q5","Question 5 · Fuels","Fuels and Earth science","long",16,"Explain the advantages and disadvantages of using crude oil, natural gas and biofuels as energy resources. (16 marks)","Compare finite/renewable status, energy density, reliability, carbon emissions, pollutants, land use, food competition, cost and energy security."),
  written("q6","Question 6 · Core practical","Rates of reaction and energy changes","long",20,"Plan and evaluate an investigation into how changing concentration affects the rate of reaction between hydrochloric acid and marble chips. (20 marks)","Vary acid concentration, control volume/temperature/mass and chip size, measure gas volume or mass loss over time, repeat, calculate rate, plot graph, address safety and uncertainty."),
 ],
 phys1:[
  mcq("q1","Question 1 · Motion","Motion and forces","What is the SI unit of acceleration?",["m/s","m/s²","N","J"],1,"B. Acceleration is measured in metres per second squared."),
  written("q2","Question 2 · Forces","Motion and forces","calculation",5,"A car changes velocity from 6 m/s to 18 m/s in 4 seconds. Calculate its acceleration. (5 marks)","a=(v−u)/t=(18−6)/4=3 m/s²."),
  written("q3","Question 3 · Energy","Conservation of energy","calculation",8,"A motor transfers 360 J usefully from 600 J of input energy. Calculate its efficiency as a percentage. (8 marks)","Efficiency = 360/600 ×100 = 60%."),
  written("q4","Question 4 · Waves","Waves","long",10,"Compare transverse and longitudinal waves and give an example of each. (10 marks)","Transverse oscillations perpendicular to direction of travel; longitudinal oscillations parallel, with compressions/rarefactions. Examples electromagnetic/water surface and sound."),
  written("q5","Question 5 · Light and spectrum","Light and the electromagnetic spectrum","long",16,"Explain how the electromagnetic spectrum is ordered and compare the uses and risks of ultraviolet, X-rays and gamma rays. (16 marks)","Order by wavelength/frequency; all EM waves travel at same speed in vacuum. Discuss applications, ionising effects, tissue damage and suitable protection."),
  written("q6","Question 6 · Core practical","Radioactivity","long",20,"Describe how to investigate the relationship between distance and intensity of radiation from a source. Explain how to control background radiation and improve reliability. (20 marks)","Use GM tube/counter, measure background count, fixed counting time, vary distance, repeat, subtract background, plot count rate against distance, keep source orientation and shielding consistent, minimise exposure and use safe handling."),
 ],
 phys2:[
  mcq("q1","Question 1 · Electricity","Electricity and circuits","Which component measures current?",["Voltmeter","Ammeter","Thermometer","Barometer"],1,"B. An ammeter measures current and is connected in series."),
  written("q2","Question 2 · Work and energy","Energy – forces doing work","calculation",5,"A force of 40 N moves an object 3 m in the direction of the force. Calculate the work done. (5 marks)","Work done = force × distance = 40 × 3 = 120 J."),
  written("q3","Question 3 · Circuits","Electricity and circuits","calculation",8,"A 12 V supply is connected across a 4 Ω resistor. Calculate the current. (8 marks)","I=V/R=12/4=3 A."),
  written("q4","Question 4 · Magnetism","Magnetism and the motor effect","long",10,"Explain how the motor effect can cause a current-carrying conductor to move in a magnetic field. (10 marks)","A current produces a magnetic field; interaction with external field produces a force; direction depends on current and field; Fleming's left-hand rule."),
  written("q5","Question 5 · Particle model","Particle model and forces and matter","calculation",16,"A metal block has a mass of 540 g and volume 200 cm³. Calculate its density. Then explain how heating affects the internal energy and temperature of a solid. (16 marks)","Density = 540/200 = 2.7 g/cm³. Heating transfers energy to internal store; temperature rises as particles vibrate more, unless energy changes state."),
  written("q6","Question 6 · Core practical","Forces and matter","long",20,"Describe how to investigate the extension of a spring as force is increased. Explain how to identify the limit of proportionality and evaluate the method. (20 marks)","Measure original length, add known weights, measure extension, repeat, plot force-extension graph, straight-line region obeys Hooke's law, identify departure/limit, avoid overloading and consider parallax/repeats."),
 ],
};

const topics:Record<string,string[]> = {
 bio1:["Topic 1 – Key concepts in biology","Topic 2 – Cells and control","Topic 3 – Genetics","Topic 4 – Natural selection and genetic modification","Topic 5 – Health, disease and the development of medicines"],
 bio2:["Topic 1 – Key concepts in biology","Topic 6 – Plant structures and their functions","Topic 7 – Animal coordination, control and homeostasis","Topic 8 – Exchange and transport in animals","Topic 9 – Ecosystems and material cycles"],
 chem1:["Topic 1 – Key concepts in chemistry","Topic 2 – States of matter and mixtures","Topic 3 – Chemical changes","Topic 4 – Extracting metals and equilibria"],
 chem2:["Topic 1 – Key concepts in chemistry","Topic 6 – Groups in the periodic table","Topic 7 – Rates of reaction and energy changes","Topic 8 – Fuels and Earth science"],
 phys1:["Topic 1 – Key concepts of physics","Topic 2 – Motion and forces","Topic 3 – Conservation of energy","Topic 4 – Waves","Topic 5 – Light and the electromagnetic spectrum","Topic 6 – Radioactivity"],
 phys2:["Topic 1 – Key concepts of physics","Topic 8 – Energy – forces doing work","Topic 9 – Forces and their effects","Topic 10 – Electricity and circuits","Topic 12 – Magnetism and the motor effect","Topic 13 – Electromagnetic induction","Topic 14 – Particle model","Topic 15 – Forces and matter"],
};
const paperDetails:Record<string,{subject:"Biology"|"Chemistry"|"Physics";paper:number;title:string;corePracticals:string[]}> = {
 bio1:{subject:"Biology",paper:1,title:"Biology 1",corePracticals:["Microscopy and magnification","Osmosis in potato tissue","Enzyme activity and pH"]},
 bio2:{subject:"Biology",paper:4,title:"Biology 2",corePracticals:["Photosynthesis and light intensity","Respiration in living organisms","Ecology fieldwork using quadrats and belt transects"]},
 chem1:{subject:"Chemistry",paper:2,title:"Chemistry 1",corePracticals:["Chromatography of inks","pH change during neutralisation","Preparation of pure hydrated copper sulfate crystals","Electrolysis of copper sulfate"]},
 chem2:{subject:"Chemistry",paper:5,title:"Chemistry 2",corePracticals:["Rates of reaction: gas production and colour change"]},
 phys1:{subject:"Physics",paper:3,title:"Physics 1",corePracticals:["Force, mass and acceleration","Wave speed, frequency and wavelength","Refraction in glass blocks"]},
 phys2:{subject:"Physics",paper:6,title:"Physics 2",corePracticals:["Current, potential difference and resistance","Density of solids and liquids","Specific heat capacity of water and melting ice","Extension and work done for a spring"]},
};

const resources:Record<string,{title:string;text:string}[]> = {
 bio1:[{title:"Biology 1 resource · Cell and inheritance data",text:"A microscope image shows a cell 30 mm wide; the actual cell width is 75 µm. A population study records a change in allele frequency over several generations after exposure to an antibiotic."}],
 bio2:[{title:"Biology 2 resource · Plant and ecosystem data",text:"A plant investigation records photosynthesis rates at different light intensities. A field transect records species frequency and percentage cover at regular intervals."}],
 chem1:[{title:"Chemistry 1 resource · Chemical data",text:"Relative atomic masses and a set of observations from acid reactions, electrolysis and separation techniques are supplied for quantitative and practical questions."}],
 chem2:[{title:"Chemistry 2 resource · Rates and fuels",text:"A reaction produces 84 cm³ gas in 28 seconds. A resource comparison considers crude oil, natural gas and biofuels with different environmental and economic effects."}],
 phys1:[{title:"Physics 1 resource · Motion and radiation",text:"A vehicle changes velocity from 6 m/s to 18 m/s in 4 seconds. A radiation investigation compares count rate at different distances from a source."}],
 phys2:[{title:"Physics 2 resource · Circuits and forces",text:"A 12 V supply is connected to a 4 Ω resistor. A spring-extension investigation records changes in length as known forces are applied."}],
};

function buildPaper(key:string,tier:"Foundation"|"Higher"):OriginalMockBlueprint{
 const info=paperDetails[key];
 const questions=sets[key].map((question,index)=>({
  ...question,
  id:`pearson-1sc0-${key}-${tier.toLowerCase()}-q${index+1}`,
  title:`${tier} tier · ${question.title}`,
  prompt:tier==="Higher"
   ?`${question.prompt.replace(/ \(\d+ marks\)$/, "")} Higher-tier practice: apply the scientific model to unfamiliar information and justify your reasoning. (${question.marks} marks)`
   :question.prompt,
  guidance:tier==="Higher"
   ?`${question.guidance} Higher-tier responses should demonstrate precise terminology, multi-step reasoning and quantitative interpretation.`
   :`${question.guidance} Foundation-tier responses should demonstrate accurate core knowledge and clear interpretation of evidence.`,
 }));
 return {
  id:`pearson-gcse-combined-science-1sc0-${key}-${tier.toLowerCase()}`,
  title:`Combined Science · ${info.title} · ${tier} tier`,
  qualification:"GCSE",board:"Pearson Edexcel",subject:"Combined Science",specificationCode:SPEC,
  specificationReferenceUrl:REF,paperNumber:info.paper,tier,durationMinutes:70,maximumMarks:60,calculatorAllowed:true,
  topics:topics[key],
  questionTypes:["Written examination · 60 marks · 1 hour 10 minutes","Six questions · multiple choice, short answer, calculations and extended open-response","Core practicals: "+info.corePracticals.join("; "),"Core practical knowledge and mathematical skills assessed in the written paper","All six papers must be taken at the same tier"],
  sourceMaterial:resources[key],
  questions,
 };
}

export const PEARSON_GCSE_COMBINED_SCIENCE_1SC0_MOCKS:OriginalMockBlueprint[]=[
 buildPaper("bio1","Foundation"),buildPaper("chem1","Foundation"),buildPaper("phys1","Foundation"),
 buildPaper("bio2","Foundation"),buildPaper("chem2","Foundation"),buildPaper("phys2","Foundation"),
 buildPaper("bio1","Higher"),buildPaper("chem1","Higher"),buildPaper("phys1","Higher"),
 buildPaper("bio2","Higher"),buildPaper("chem2","Higher"),buildPaper("phys2","Higher"),
];
