import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC="J250";
const REF="https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-combined-science-a-j250-from-2016/specification-at-a-glance/";

type Q=OriginalMockQuestion;
const mcq=(id:string,title:string,topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number,guidance:string):Q=>({
  id,title,topic,type:"mcq",marks:2,prompt,options,correctAnswerIndex,guidance,
});
const written=(id:string,title:string,topic:string,type:"short"|"long"|"calculation",marks:number,prompt:string,guidance:string):Q=>({
  id,title,topic,type,marks,prompt,guidance,
});

const questionSets:Record<string,Q[]> = {
  bio1:[
    mcq("m1","Section A · Cell level systems","Cell level systems","Which structure controls the movement of substances into and out of an animal cell?",["Cell membrane","Nucleus","Ribosome","Mitochondrion"],0,"A. The cell membrane controls movement into and out of the cell."),
    mcq("m2","Section A · Cell level systems","Cell level systems","Which process produces two genetically identical daughter cells?",["Meiosis","Mitosis","Fertilisation","Diffusion"],1,"B. Mitosis produces two genetically identical daughter cells."),
    mcq("m3","Section A · Scaling up","Scaling up","Which feature increases the surface-area-to-volume ratio of an exchange surface?",["A thicker membrane","A smaller surface area","Folding or branching","A larger diffusion distance"],2,"C. Folding and branching increase surface area relative to volume."),
    mcq("m4","Section A · Organism level systems","Organism level systems","Which blood vessel carries blood away from the heart?",["Vein","Capillary","Artery","Venule"],2,"C. Arteries carry blood away from the heart."),
    mcq("m5","Section A · Practical skills","Practical skills","Which variable should be changed when investigating the effect of light intensity on photosynthesis?",["Pondweed length","Light intensity","Water temperature","Carbon dioxide concentration"],1,"B. Light intensity is the independent variable."),
    written("q1","Section B · Microscopy","Cell level systems","calculation",10,"A cell image is 24 mm wide and the actual cell is 80 µm wide. Calculate the magnification. Show your working. (10 marks)","Convert 24 mm to 24,000 µm. Magnification = 24,000 ÷ 80 = ×300. Award conversion, formula, substitution and answer."),
    written("q2","Section B · Exchange surfaces","Scaling up","long",12,"Explain how the structure of the lungs and small intestine makes them effective exchange surfaces. (12 marks)","Discuss large surface area, thin exchange distance, rich blood supply, ventilation/movement maintaining concentration gradients, villi/microvilli and specialised epithelial surfaces."),
    written("q3","Section B · Organ systems","Organism level systems","long",14,"Explain how the circulatory and respiratory systems work together to supply cells with oxygen and remove carbon dioxide. (14 marks)","Explain ventilation, gas exchange in alveoli, diffusion gradients, haemoglobin transport, heart/circulation, capillary exchange and carbon dioxide removal via lungs."),
    written("q4","Section B · Practical skills","Practical skills","long",14,"Plan an investigation into how light intensity affects the rate of photosynthesis in pondweed. Include variables, measurements, repeats and safety. (14 marks)","Credit independent/dependent variables, lamp distance or light meter, oxygen volume/bubbles per time, controls for temperature/CO2/pondweed length, repeats/means, safe lamp/water handling and limitations."),
  ],
  bio2:[
    mcq("m1","Section A · Community level systems","Community level systems","What is the role of a decomposer in an ecosystem?",["Release mineral ions from dead material","Produce sunlight","Remove all carbon dioxide","Prevent energy transfer"],0,"A. Decomposers break down dead material and return mineral ions to the environment."),
    mcq("m2","Section A · Genes and inheritance","Genes, inheritance and selection","Where are chromosomes found in a human cell?",["Cell membrane","Nucleus","Cytoplasm only","Ribosome"],1,"B. Chromosomes are found in the nucleus."),
    mcq("m3","Section A · Selection","Genes, inheritance and selection","Which process increases the frequency of an advantageous allele over generations?",["Natural selection","Osmosis","Respiration","Transpiration"],0,"A. Individuals with advantageous inherited characteristics are more likely to reproduce."),
    mcq("m4","Section A · Global challenges","Global challenges","Which is a likely consequence of deforestation?",["Increased carbon storage in trees","Loss of habitats and biodiversity","No change to the carbon cycle","Reduced soil erosion in every case"],1,"B. Deforestation can destroy habitats and reduce biodiversity."),
    mcq("m5","Section A · Practical skills","Practical skills","Which method is suitable for estimating the abundance of a plant in a field?",["Quadrat sampling","Measuring blood pressure","Using a thermometer only","Counting cloud types"],0,"A. Quadrats can estimate plant frequency or percentage cover."),
    written("q1","Section B · Ecology calculations","Community level systems","calculation",10,"A food chain transfers 12,000 kJ to producers. If 10% is transferred to primary consumers, calculate the energy transferred. (10 marks)","12,000 × 0.10 = 1,200 kJ. Award method and unit."),
    written("q2","Section B · Inheritance","Genes, inheritance and selection","long",12,"Explain how genetic information is inherited and how variation can arise in a population. (12 marks)","Discuss DNA, genes, chromosomes, alleles, gametes, fertilisation, mutation and sexual reproduction; link variation to inherited characteristics."),
    written("q3","Section B · Natural selection","Genes, inheritance and selection","long",14,"Explain how natural selection can lead to antibiotic resistance in bacteria. (14 marks)","Mutation creates variation; antibiotic is selection pressure; susceptible bacteria die; resistant bacteria survive, reproduce and pass on resistance; frequency increases. Avoid teleological claims."),
    written("q4","Section B · Global challenges","Global challenges","long",14,"Assess strategies that could reduce biodiversity loss while supporting human needs. (14 marks)","Evaluate protected areas, habitat restoration, sustainable agriculture/forestry, legislation, education and community management. Consider livelihoods, cost, enforcement and long-term ecosystem resilience."),
  ],
  chem1:[
    mcq("m1","Section A · Particles","Particles","Which state of matter has particles that move freely and are far apart?",["Solid","Liquid","Gas","Crystal"],2,"C. Gas particles are far apart and move randomly."),
    mcq("m2","Section A · Elements","Elements, compounds and mixtures","What is the chemical symbol for sodium?",["S","So","Na","N"],2,"C. Sodium has the symbol Na."),
    mcq("m3","Section A · Mixtures","Elements, compounds and mixtures","Which method separates an insoluble solid from a liquid?",["Distillation","Filtration","Chromatography","Crystallisation"],1,"B. Filtration separates an insoluble solid from a liquid."),
    mcq("m4","Section A · Chemical reactions","Chemical reactions","What is conserved in a chemical reaction in a closed system?",["Number of molecules","Mass","Volume of gas in every reaction","Temperature"],1,"B. Mass is conserved because atoms are rearranged."),
    mcq("m5","Section A · Practical skills","Practical skills","Which apparatus is most suitable for measuring a fixed volume of solution accurately?",["Beaker","Conical flask","Volumetric pipette","Evaporating basin"],2,"C. A volumetric pipette delivers a fixed accurate volume."),
    written("q1","Section B · Formulae","Particles","calculation",10,"Calculate the relative formula mass (Mr) of magnesium chloride, MgCl2. Use Mg=24 and Cl=35.5. (10 marks)","Mr = 24 + 2(35.5) = 95. Award atom count, substitution and answer."),
    written("q2","Section B · Separation","Elements, compounds and mixtures","long",12,"Describe how to separate and obtain pure water from a mixture of salt water. Explain the scientific principles involved. (12 marks)","Use simple distillation: heat to evaporate water, condense vapour in a cooled condenser, collect distillate; salt remains. Explain boiling point and condensation."),
    written("q3","Section B · Chemical reactions","Chemical reactions","long",14,"Explain how the reactivity series can be used to predict displacement reactions and describe the evidence for a reaction. (14 marks)","A more reactive metal displaces a less reactive metal from its compound; apply to examples and describe colour change, metal deposition or temperature change where relevant."),
    written("q4","Section B · Practical skills","Practical skills","long",14,"Plan a practical investigation to compare the reactivity of two metals with dilute acid. Include measurements, control variables and safety. (14 marks)","Credit equal metal mass/surface area, same acid concentration/volume/temperature, measure gas volume or time, repeats, rate comparison, eye protection and safe hydrogen handling."),
  ],
  chem2:[
    mcq("m1","Section A · Predicting reactions","Predicting and identifying reactions and products","Which gas is produced when an acid reacts with a carbonate?",["Hydrogen","Oxygen","Carbon dioxide","Nitrogen"],2,"C. Acid + carbonate produces salt, water and carbon dioxide."),
    mcq("m2","Section A · Chemical analysis","Predicting and identifying reactions and products","Which test identifies carbon dioxide?",["Glowing splint relights","Limewater turns cloudy","Damp litmus turns blue","Squeaky pop"],1,"B. Carbon dioxide turns limewater cloudy."),
    mcq("m3","Section A · Monitoring reactions","Monitoring and controlling chemical reactions","What happens to reaction rate when temperature increases?",["Particles move more slowly","Fewer collisions occur","More particles have energy above activation energy","Activation energy always increases"],2,"C. A greater proportion of particles have energy at least equal to activation energy."),
    mcq("m4","Section A · Global challenges","Global challenges","Which is a finite resource?",["Wind","Sunlight","Crude oil","Tidal energy"],2,"C. Crude oil is a finite fossil-fuel resource."),
    mcq("m5","Section A · Practical skills","Practical skills","Which measurement helps determine the rate of a gas-producing reaction?",["Gas volume over time","Colour of the lab bench","Mass of the thermometer","Length of the ruler"],0,"A. Measuring gas volume at regular time intervals allows rate to be calculated."),
    written("q1","Section B · Acids and reactions","Predicting and identifying reactions and products","short",10,"Describe how to test for hydrogen, oxygen and carbon dioxide. (10 marks)","Hydrogen gives a squeaky pop with a lit splint; oxygen relights a glowing splint; carbon dioxide turns limewater cloudy."),
    written("q2","Section B · Rates","Monitoring and controlling chemical reactions","calculation",12,"A reaction produces 72 cm³ of gas in 24 seconds. Calculate the mean rate of gas production. (12 marks)","Rate = 72 ÷ 24 = 3 cm³/s. Award formula, substitution, answer and unit."),
    written("q3","Section B · Energy changes","Monitoring and controlling chemical reactions","long",14,"Explain how temperature and concentration affect reaction rate using collision theory. (14 marks)","Explain collision frequency, successful collisions, activation energy and proportion of particles with sufficient energy; higher concentration increases collision frequency."),
    written("q4","Section B · Global challenges","Global challenges","long",14,"Evaluate strategies for reducing the environmental impact of extracting and using finite resources. (14 marks)","Assess recycling, reuse, substitution, efficiency, renewable alternatives and reduced consumption. Consider cost, energy, waste, availability and life-cycle effects."),
  ],
  phys1:[
    mcq("m1","Section A · Matter","Matter","Which state has a fixed volume but no fixed shape?",["Solid","Liquid","Gas","Plasma only"],1,"B. Liquids have a fixed volume but take the shape of their container."),
    mcq("m2","Section A · Forces","Forces","What is the unit of force?",["Joule","Watt","Newton","Pascal"],2,"C. Force is measured in newtons."),
    mcq("m3","Section A · Electricity","Electricity and magnetism","Which component is used to measure current?",["Voltmeter","Ammeter","Thermometer","Barometer"],1,"B. An ammeter measures current and is connected in series."),
    mcq("m4","Section A · Magnetism","Electricity and magnetism","What happens when like magnetic poles are brought together?",["They attract","They repel","They disappear","They become neutral"],1,"B. Like poles repel."),
    mcq("m5","Section A · Practical skills","Practical skills","Which graph is most suitable for showing how extension changes with force?",["Bar chart","Line graph","Pie chart","Pictogram"],1,"B. A line graph is suitable for continuous measurements."),
    written("q1","Section B · Density","Matter","calculation",10,"A sample has mass 360 g and volume 120 cm³. Calculate its density. (10 marks)","Density = mass ÷ volume = 360 ÷ 120 = 3 g/cm³."),
    written("q2","Section B · Forces","Forces","long",12,"Explain the relationship between resultant force, mass and acceleration. (12 marks)","Use F=ma; describe proportionality, direction of acceleration and balanced/unbalanced forces. Apply to a numerical or everyday example."),
    written("q3","Section B · Circuits","Electricity and magnetism","calculation",14,"A 6 Ω resistor is connected to a 12 V supply. Calculate the current and the energy transferred in 60 seconds. (14 marks)","I=V/R=12/6=2 A. P=VI=24 W; E=Pt=24×60=1,440 J. Award both stages and units."),
    written("q4","Section B · Practical skills","Practical skills","long",14,"Describe how to investigate the resistance of a wire and explain how to improve the accuracy of the measurements. (14 marks)","Use ammeter in series, voltmeter in parallel, vary length, measure V and I, calculate R=V/I, repeat, keep material/diameter/temperature constant, avoid heating and use a suitable graph."),
  ],
  phys2:[
    mcq("m1","Section A · Waves","Waves and radioactivity","Which type of wave can travel through a vacuum?",["Sound","Water wave","Electromagnetic wave","Seismic P-wave only"],2,"C. Electromagnetic waves can travel through a vacuum."),
    mcq("m2","Section A · Radioactivity","Waves and radioactivity","Which radiation is the most strongly ionising?",["Alpha","Beta","Gamma","Radio"],0,"A. Alpha radiation is strongly ionising."),
    mcq("m3","Section A · Energy","Energy","Which energy resource is renewable?",["Coal","Natural gas","Wind","Oil"],2,"C. Wind is replenished naturally."),
    mcq("m4","Section A · Global challenges","Global challenges","Which action is most likely to reduce household energy demand?",["Leaving lights on","Improving insulation","Opening windows in winter while heating","Using less efficient appliances"],1,"B. Insulation reduces heat transfer and energy demand."),
    mcq("m5","Section A · Practical skills","Practical skills","What is the frequency of a wave?",["Distance between two crests","Number of waves passing a point each second","Maximum displacement","Time for one wave to travel 1 m"],1,"B. Frequency is the number of waves passing a point per second."),
    written("q1","Section B · Wave calculations","Waves and radioactivity","calculation",10,"A wave has frequency 4 Hz and wavelength 1.5 m. Calculate its speed. (10 marks)","v=fλ=4×1.5=6 m/s. Award formula, substitution and unit."),
    written("q2","Section B · Radiation","Waves and radioactivity","long",12,"Compare alpha, beta and gamma radiation in terms of their properties and uses. (12 marks)","Describe nature, charge, ionising ability, penetration and suitable uses, with correct shielding and risk comparisons."),
    written("q3","Section B · Energy","Energy","long",14,"Explain how energy can be generated from renewable and non-renewable resources and compare their environmental impacts. (14 marks)","Compare fossil fuels, nuclear, wind, solar, hydro and tidal; consider reliability, emissions, waste, land use, resource depletion and intermittency."),
    written("q4","Section B · Global challenges","Global challenges","long",14,"Evaluate ways that households and governments can reduce energy use and greenhouse-gas emissions. (14 marks)","Assess insulation, efficient appliances, public transport, electrification, renewables, pricing, regulation and investment. Consider cost, equity, rebound effects and long-term impact."),
  ],
};

const topics:Record<string,string[]> = {
  bio1:["B1 Cell level systems","B2 Scaling up","B3 Organism level systems","CS7 Practical skills"],
  bio2:["B4 Community level systems","B5 Genes, inheritance and selection","B6 Global challenges","CS7 Practical skills"],
  chem1:["C1 Particles","C2 Elements, compounds and mixtures","C3 Chemical reactions","CS7 Practical skills"],
  chem2:["C4 Predicting and identifying reactions and products","C5 Monitoring and controlling chemical reactions","C6 Global challenges","CS7 Practical skills"],
  phys1:["P1 Matter","P2 Forces","P3 Electricity and magnetism","CS7 Practical skills"],
  phys2:["P4 Waves and radioactivity","P5 Energy","P6 Global challenges","CS7 Practical skills"],
};
const details:Record<string,{subject:"Biology"|"Chemistry"|"Physics";title:string;number:number;source:string}> = {
  bio1:{subject:"Biology",title:"Biology Paper 1 · Cell level systems, scaling up and organism level systems",number:1,source:"The paper assesses Gateway Biology topics B1–B3 and practical skills CS7."},
  bio2:{subject:"Biology",title:"Biology Paper 2 · Community level systems, genes and global challenges",number:2,source:"The paper assesses Gateway Biology topics B4–B6, assumes knowledge of B1–B3 and assesses practical skills CS7."},
  chem1:{subject:"Chemistry",title:"Chemistry Paper 3 · Particles, elements and chemical reactions",number:3,source:"The paper assesses Gateway Chemistry topics C1–C3 and practical skills CS7."},
  chem2:{subject:"Chemistry",title:"Chemistry Paper 4 · Predicting reactions, monitoring reactions and global challenges",number:4,source:"The paper assesses Gateway Chemistry topics C4–C6, assumes knowledge of C1–C3 and assesses practical skills CS7."},
  phys1:{subject:"Physics",title:"Physics Paper 5 · Matter, forces, electricity and magnetism",number:5,source:"The paper assesses Gateway Physics topics P1–P3 and practical skills CS7."},
  phys2:{subject:"Physics",title:"Physics Paper 6 · Waves, radioactivity, energy and global challenges",number:6,source:"The paper assesses Gateway Physics topics P4–P6, assumes knowledge of P1–P3 and assesses practical skills CS7."},
};

function buildPaper(key:string,tier:"Foundation"|"Higher",paperNumber:number):OriginalMockBlueprint{
  const info=details[key];
  const questions=questionSets[key].map((question,index)=>({
    ...question,
    id:`ocr-j250-${key}-${tier.toLowerCase()}-${index+1}`,
    title:`${tier} tier · ${question.title}`,
    prompt:tier==="Higher"
      ? `${question.prompt.replace(/ \(\d+ marks\)$/, "")} Higher-tier practice: include precise scientific reasoning and linked application of the data. (${question.marks} marks)`
      :question.prompt,
    guidance:tier==="Higher"
      ? `${question.guidance} Higher-tier responses should demonstrate precise terminology, multi-step reasoning and quantitative interpretation.`
      : `${question.guidance} Foundation-tier responses should demonstrate accurate core knowledge and clear use of scientific terms and units.`,
  }));
  return {
    id:`ocr-gcse-combined-science-j250-${key}-${tier.toLowerCase()}`,
    title:`Combined Science A · ${info.title} · ${tier} tier`,
    qualification:"GCSE",board:"OCR",subject:"Combined Science A (Gateway)",specificationCode:SPEC,
    specificationReferenceUrl:REF,paperNumber,tier,durationMinutes:70,maximumMarks:60,calculatorAllowed:true,
    topics:topics[key],
    questionTypes:["Section A · Multiple choice · 10 marks","Section B · Structured short-answer, practical, mathematical and extended response · 50 marks","Original practice layout · 60 marks · 1 hour 10 minutes"],
    sourceMaterial:[{title:`${info.subject} resource · ${tier} tier`,text:info.source}],
    questions,
  };
}

export const OCR_GCSE_COMBINED_SCIENCE_A_J250_MOCKS:OriginalMockBlueprint[]=[
  buildPaper("bio1","Foundation",1),buildPaper("bio2","Foundation",2),
  buildPaper("chem1","Foundation",3),buildPaper("chem2","Foundation",4),
  buildPaper("phys1","Foundation",5),buildPaper("phys2","Foundation",6),
  buildPaper("bio1","Higher",7),buildPaper("bio2","Higher",8),
  buildPaper("chem1","Higher",9),buildPaper("chem2","Higher",10),
  buildPaper("phys1","Higher",11),buildPaper("phys2","Higher",12),
];
