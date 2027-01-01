export type OriginalMockQuestion = {
  id: string;
  title: string;
  prompt: string;
  marks: number;
  guidance: string;
  type: "short" | "long" | "calculation" | "mcq";
  options?: [string, string, string, string];
  correctAnswerIndex?: number;
  topic: string;
};

export type OriginalMockBlueprint = {
  id: string;
  title: string;
  qualification: "GCSE" | "A-level";
  board: string;
  subject: string;
  specificationCode: string;
  paperNumber: number;
  tier: "Foundation" | "Higher" | "Not applicable";
  durationMinutes: number;
  maximumMarks: number;
  topics: string[];
  questionTypes: string[];
  questions: OriginalMockQuestion[];
};

/**
 * Original independent practice paper. Its assessment coverage, duration, marks
 * and question-type mix follow the published AQA GCSE Biology 8461 Paper 1 outline.
 * Questions and mark guidance are independently authored, not copied from AQA.
 */
export const AQA_GCSE_BIOLOGY_PAPER_1: OriginalMockBlueprint = {
  id: "aqa-gcse-biology-8461-paper-1",
  title: "Biology · Paper 1",
  qualification: "GCSE",
  board: "AQA",
  subject: "Biology",
  specificationCode: "8461",
  paperNumber: 1,
  tier: "Not applicable",
  durationMinutes: 105,
  maximumMarks: 100,
  topics: ["Cell biology", "Organisation", "Infection and response", "Bioenergetics"],
  questionTypes: ["Multiple choice", "Structured short answer", "Calculations", "Practical methods and evaluation", "Extended response"],
  questions: [
    { id:"aqa-bio1-q01", title:"1. Cell structures", topic:"Cell biology", type:"mcq", marks:1, prompt:"Which structure is present in a plant cell but not in an animal cell? Select one answer.", options:["Cell membrane","Cytoplasm","Cellulose cell wall","Ribosome"], correctAnswerIndex:2, guidance:"C — cellulose cell wall. Plant cells have a cellulose cell wall; animal cells do not." },
    { id:"aqa-bio1-q02", title:"2. Microscopy", topic:"Cell biology", type:"calculation", marks:3, prompt:"A cell image is 36 mm long. The actual cell is 0.12 mm long. Calculate the magnification. Show your working and give your answer as a number followed by ×.", guidance:"Award 1 mark for magnification = image size ÷ actual size; 1 mark for 36 ÷ 0.12; 1 mark for 300×. Accept equivalent correct working." },
    { id:"aqa-bio1-q03", title:"3. Transport across membranes", topic:"Cell biology", type:"long", marks:5, prompt:"A root hair cell absorbs mineral ions from soil when the concentration of these ions is lower in the soil than inside the cell. Explain how the ions can enter the cell and why this process requires energy.", guidance:"Indicative points: movement against a concentration gradient; active transport; carrier proteins in the cell membrane; specific ions bind to carrier proteins; energy supplied by respiration/ATP changes carrier protein shape and moves ions across. Credit linked explanation, up to 5 marks." },
    { id:"aqa-bio1-q04", title:"4. Osmosis practical", topic:"Cell biology", type:"long", marks:6, prompt:"A student investigates osmosis using equal-sized potato cylinders placed in different sucrose solutions. Describe a suitable method, including how the student should make the results reliable and calculate the percentage change in mass.", guidance:"Indicative marking points: prepare a range of known sucrose concentrations; use equal-sized cylinders from the same potato; measure and record initial mass; blot dry consistently; immerse for a fixed time and temperature; remove/blot and measure final mass; repeat each concentration and calculate a mean; percentage change = (final mass − initial mass) ÷ initial mass × 100. Award up to 6 for valid method, control variables, repeats and calculation." },
    { id:"aqa-bio1-q05", title:"5. Cell division", topic:"Cell biology", type:"long", marks:5, prompt:"Explain the importance of mitosis in the growth and repair of a multicellular organism.", guidance:"Indicative points: DNA is replicated before division; chromosomes are separated so each new nucleus receives an identical set; the nucleus divides; cytoplasm and cell membrane divide; two genetically identical daughter cells are produced; this increases cell number for growth and replaces damaged or worn-out cells. Up to 5." },
    { id:"aqa-bio1-q06", title:"6. Enzymes in digestion", topic:"Organisation", type:"short", marks:4, prompt:"Describe the role of amylase, where it is produced, and the product formed when it digests starch.", guidance:"Award 1 mark for amylase is a carbohydrase/enzyme; 1 for breaks down starch; 1 for produced by salivary glands and pancreas (accept small intestine context where appropriate); 1 for product is sugars such as maltose." },
    { id:"aqa-bio1-q07", title:"7. The heart and circulation", topic:"Organisation", type:"long", marks:6, prompt:"Explain how the structure of the heart keeps oxygenated and deoxygenated blood separate and maintains double circulation.", guidance:"Indicative points: four chambers; septum separates left and right sides; right side pumps deoxygenated blood to lungs; gas exchange oxygenates blood; pulmonary vein returns oxygenated blood to left atrium; left ventricle pumps blood at high pressure to the body; valves prevent backflow. Up to 6." },
    { id:"aqa-bio1-q08", title:"8. Blood vessels", topic:"Organisation", type:"mcq", marks:1, prompt:"Which blood vessel carries blood from the heart to the lungs?", options:["Aorta","Pulmonary artery","Pulmonary vein","Vena cava"], correctAnswerIndex:1, guidance:"B — pulmonary artery. It carries deoxygenated blood from the right ventricle to the lungs." },
    { id:"aqa-bio1-q09", title:"9. Data interpretation: enzyme activity", topic:"Organisation", type:"calculation", marks:4, prompt:"A student records the following mean times for starch to disappear at different pH values: pH 4 = 180 s; pH 5 = 90 s; pH 6 = 45 s; pH 7 = 60 s. Calculate the rate at pH 6 using rate = 1 ÷ time. Give your answer to 3 significant figures in s⁻¹.", guidance:"Award 1 mark for using rate = 1/time; 1 for 1/45; 1 for 0.0222; 1 for correct s⁻¹ unit and 3 significant figures." },
    { id:"aqa-bio1-q10", title:"10. The digestive system", topic:"Organisation", type:"long", marks:5, prompt:"Explain how the small intestine is adapted for efficient absorption of digested food molecules.", guidance:"Indicative points: long and folded; villi and microvilli provide large surface area; epithelium one cell thick gives short diffusion distance; good blood supply maintains concentration gradient; lacteals absorb fatty acids/glycerol. Up to 5." },
    { id:"aqa-bio1-q11", title:"11. Communicable disease", topic:"Infection and response", type:"short", marks:4, prompt:"State what a pathogen is and describe two ways pathogens can be transmitted between people.", guidance:"1 mark: pathogen is a microorganism that causes infectious disease. Award up to 1 each for valid transmission routes such as droplets/air, direct contact, contaminated food or water, bodily fluids, or vectors, with clear description." },
    { id:"aqa-bio1-q12", title:"12. The immune response", topic:"Infection and response", type:"long", marks:6, prompt:"Describe how the immune system responds when a bacterium enters the body. Include the roles of white blood cells and antibodies.", guidance:"Indicative points: phagocytes engulf/digest pathogens; lymphocytes recognise antigens; lymphocytes produce specific antibodies; antibodies bind to antigens and help destroy/neutralise pathogens; some lymphocytes become memory cells; secondary response is faster/stronger. Up to 6." },
    { id:"aqa-bio1-q13", title:"13. Vaccination", topic:"Infection and response", type:"short", marks:4, prompt:"Explain how vaccination can reduce the spread of a communicable disease through a population.", guidance:"Award for harmless/inactive pathogen or its antigens introduced; lymphocytes stimulated to make specific antibodies; memory cells remain; faster antibody production on later exposure; fewer susceptible hosts/reduced transmission (herd immunity if accurately explained). Up to 4." },
    { id:"aqa-bio1-q14", title:"14. Antibiotics and resistance", topic:"Infection and response", type:"long", marks:6, prompt:"A patient stops taking an antibiotic as soon as they feel better. Explain why completing the prescribed course is important and how antibiotic resistance can develop in a bacterial population.", guidance:"Indicative points: some bacteria may remain after symptoms improve; stopping early allows survivors to reproduce; random mutations may confer resistance; antibiotic kills susceptible bacteria; resistant bacteria survive and reproduce; resistance allele is passed on, increasing frequency; antibiotics do not treat viruses. Up to 6." },
    { id:"aqa-bio1-q15", title:"15. Drug development", topic:"Infection and response", type:"short", marks:4, prompt:"Describe two stages used to test a new medicine before it is routinely prescribed to patients.", guidance:"Award up to 2 for preclinical testing on cells/tissues/animals to assess toxicity, efficacy and dose; up to 2 for clinical trials involving healthy volunteers and then patients, small then larger groups, placebo/control, double-blind where appropriate." },
    { id:"aqa-bio1-q16", title:"16. Photosynthesis", topic:"Bioenergetics", type:"long", marks:6, prompt:"Write the word equation for photosynthesis and explain how light intensity, carbon dioxide concentration and temperature can affect the rate of photosynthesis.", guidance:"Award 1 for carbon dioxide + water → glucose + oxygen; 1 for light energy/chlorophyll; up to 3 for explaining each limiting factor can restrict rate and increasing it raises rate only until another factor becomes limiting; 1 for temperature optimum/enzymes denature at high temperatures." },
    { id:"aqa-bio1-q17", title:"17. Limiting factors", topic:"Bioenergetics", type:"calculation", marks:4, prompt:"A plant produces 24 cm³ of oxygen in 8 minutes during photosynthesis. Calculate the mean rate of oxygen production in cm³ per minute. A second plant produces 39 cm³ in 13 minutes. Compare the two rates.", guidance:"Award 1 mark for 24 ÷ 8 = 3 cm³/min; 1 for 39 ÷ 13 = 3 cm³/min; 1 for identifying rates are equal; 1 for a clear comparison with units." },
    { id:"aqa-bio1-q18", title:"18. Aerobic respiration", topic:"Bioenergetics", type:"long", marks:5, prompt:"Describe aerobic respiration and explain why muscle cells may respire anaerobically during vigorous exercise.", guidance:"Indicative points: glucose reacts with oxygen; carbon dioxide and water produced; energy transferred; during vigorous exercise oxygen supply may not meet demand; anaerobic respiration releases less energy and produces lactic acid in muscles. Up to 5." },
    { id:"aqa-bio1-q19", title:"19. Exercise and recovery", topic:"Bioenergetics", type:"long", marks:6, prompt:"Explain why breathing rate and heart rate remain elevated for a period after vigorous exercise has stopped.", guidance:"Indicative points: oxygen debt; extra oxygen needed to oxidise/remove lactic acid; increased blood flow transports lactic acid to liver; restore energy/oxygen stores; carbon dioxide removal and body conditions return to resting levels. Up to 6." },
    { id:"aqa-bio1-q20", title:"20. Practical evaluation: photosynthesis", topic:"Bioenergetics", type:"long", marks:7, prompt:"A student uses pondweed and a lamp to investigate the effect of light intensity on photosynthesis by counting bubbles released per minute. Evaluate this method and describe improvements that would produce more valid and reliable results.", guidance:"Indicative points: bubble size varies so count is imprecise; measure gas volume with a gas syringe/capillary; control temperature using water bath/heat shield; keep pondweed species/length and carbon dioxide concentration constant; measure lamp distance/light intensity; allow acclimatisation; repeat and calculate means; test a range of values; identify anomalous results. Up to 7." },
    { id:"aqa-bio1-q21", title:"21. Extended response: infection and treatment", topic:"Infection and response", type:"long", marks:7, prompt:"A new bacterial disease is spreading through a community. Explain how vaccination, good hygiene and appropriate antibiotic use can each help control the disease. Your answer should link biological mechanisms to their effects on transmission or treatment.", guidance:"Level-based indicative marking: Level 3 (6–7): coherent, well-linked explanation covering all three approaches, accurate mechanisms and distinction between prevention and treatment. Level 2 (3–5): some accurate mechanisms but links or coverage incomplete. Level 1 (1–2): isolated relevant statements. 0: no relevant content. Credit vaccination and memory cells/herd protection; hygiene breaking transmission routes; antibiotics killing/inhibiting bacteria, not viruses; resistance stewardship. This is an original indicative rubric, not an official AQA mark scheme." }
  ]
};
