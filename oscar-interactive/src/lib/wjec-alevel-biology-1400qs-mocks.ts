import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Draft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildUnit(number: number, title: string, duration: number, marks: number, topics: string[], questions: Draft[], sourceMaterial?: { title: string; text: string }[], idSuffix = ""): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== marks) throw new Error(`WJEC Biology 1400QS Unit ${number}: ${total} marks, expected ${marks}`);
  return {
    id: `wjec-alevel-1400qs-unit-${number}${idSuffix ? `-${idSuffix}` : ""}`,
    title,
    qualification: "A-level",
    board: "WJEC",
    subject: "Biology",
    specificationCode: "1400QS",
    specificationReferenceUrl: "https://www.wjec.co.uk/qualifications/biology-as-a-level/",
    paperNumber: number,
    tier: "Not applicable",
    durationMinutes: duration,
    maximumMarks: marks,
    topics,
    questionTypes: ["Short structured response", "Extended response", "Data analysis", "Practical methods", "Calculations"],
    ...(sourceMaterial ? { sourceMaterial } : {}),
    questions: questions.map((question, index) => ({
      ...question,
      id: `wjec-1400qs-u${number}${idSuffix ? `-${idSuffix}` : ""}-q${String(index + 1).padStart(2, "0")}`,
    })),
  };
}

const unit1 = buildUnit(1, "Basic Biochemistry and Cell Organisation", 90, 80,
  ["Biological molecules", "Proteins and enzymes", "Cell structure", "Membranes and transport", "Cell division"],
  [
    { title:"1. Biological molecules", topic:"Biological molecules", type:"long", marks:20, prompt:"Compare the structures and biological roles of starch, glycogen, cellulose and triglycerides. Explain how their monomers are joined, and describe appropriate biochemical tests for identifying starch, reducing sugars, proteins and lipids.", guidance:"Credit α-glucose and 1,4/1,6 glycosidic bonds; branching and compact storage; β-glucose and cellulose microfibrils; glycerol/fatty acids and ester bonds; hydrophobic energy storage; iodine, Benedict's, Biuret and emulsion tests with positive results. Up to 20." },
    { title:"2. Proteins and enzymes", topic:"Proteins and enzymes", type:"long", marks:20, prompt:"Explain how the primary, secondary, tertiary and quaternary structures of proteins arise. Use an enzyme as an example to explain specificity, the effect of temperature and pH, and why denaturation reduces activity.", guidance:"Credit amino-acid sequence and peptide bonds; α-helices/β-pleated sheets and hydrogen bonds; tertiary interactions including ionic, hydrogen, disulfide and hydrophobic interactions; active-site complementarity/induced fit; temperature and pH effects on bonds and conformation; denaturation and loss of function. Up to 20." },
    { title:"3. Cell structure and membranes", topic:"Cell structure", type:"long", marks:20, prompt:"Compare prokaryotic and eukaryotic cells, then explain how the fluid-mosaic model accounts for the selective permeability of cell-surface membranes. Apply your answer to the movement of ions and glucose into a cell.", guidance:"Credit nucleus, DNA form, ribosomes and membrane-bound organelles; phospholipid bilayer, proteins, cholesterol and glycoproteins; diffusion, facilitated diffusion and active transport; electrochemical gradients, ATP and carrier proteins; correct application. Up to 20." },
    { title:"4. Cell division", topic:"Cell division", type:"long", marks:20, prompt:"Describe the stages of the cell cycle and mitosis. Explain how checkpoints help maintain genetic stability and discuss how uncontrolled cell division can contribute to the development of a tumour.", guidance:"Credit interphase and DNA replication; prophase, metaphase, anaphase and telophase; spindle fibres and chromosome separation; cytokinesis; checkpoints and DNA-damage control; mutations in cell-cycle regulatory genes and uncontrolled proliferation. Up to 20." },
  ]);

const unit2 = buildUnit(2, "Biodiversity and Physiology of Body Systems", 90, 80,
  ["Classification and biodiversity", "Evolution", "Gas exchange", "Transport", "Digestion and absorption", "Homeostasis"],
  [
    { title:"1. Classification and biodiversity", topic:"Classification and biodiversity", type:"long", marks:20, prompt:"Explain how organisms can be classified using evolutionary relationships. Describe the use of DNA sequence comparisons and explain why biodiversity is important to ecosystem stability and human wellbeing.", guidance:"Credit hierarchical classification and phylogeny; common ancestry; DNA base-sequence comparison and molecular clocks with limitations; species richness/evenness/genetic diversity; ecosystem services, resilience, food/medicine and conservation value. Up to 20." },
    { title:"2. Gas exchange and transport", topic:"Gas exchange", type:"long", marks:20, prompt:"Explain how the mammalian gas-exchange system is adapted for efficient oxygen uptake and carbon dioxide removal. Describe how haemoglobin loads and unloads oxygen and explain the significance of the oxygen dissociation curve.", guidance:"Credit alveolar surface area, thin moist epithelium, capillary supply and ventilation; diffusion gradients; haemoglobin loading at high pO₂ and unloading at low pO₂; cooperative binding and sigmoid curve; Bohr effect where appropriate. Up to 20." },
    { title:"3. Digestion and absorption", topic:"Digestion and absorption", type:"long", marks:20, prompt:"Describe the digestion of carbohydrates, proteins and lipids in the human digestive system. Explain how the small intestine is adapted for absorption and how absorbed products are transported to tissues.", guidance:"Credit amylases/maltase, proteases/peptidases, lipases and bile emulsification; hydrolysis; villi and microvilli, thin epithelium and capillaries/lacteals; co-transport and facilitated diffusion; portal circulation and lymph transport of lipids. Up to 20." },
    { title:"4. Homeostasis", topic:"Homeostasis", type:"long", marks:20, prompt:"Explain how blood glucose concentration is regulated by negative feedback. Compare the roles of insulin and glucagon and discuss the consequences of impaired regulation.", guidance:"Credit pancreatic islet cells; insulin release when glucose rises; increased uptake, glycogenesis and reduced blood glucose; glucagon release when glucose falls; glycogenolysis/gluconeogenesis; negative feedback; diabetes and consequences of poor control. Up to 20." },
  ]);

const unit3 = buildUnit(3, "Energy, Homeostasis and the Environment", 120, 90,
  ["Photosynthesis", "Respiration", "Nervous coordination", "Hormonal coordination", "Ecology and ecosystems", "Nutrient cycles"],
  [
    { title:"1. Photosynthesis and respiration", topic:"Energy transfers", type:"long", marks:30, prompt:"Compare the stages of photosynthesis and aerobic respiration. Explain how ATP is generated in each process and discuss how environmental factors can limit photosynthetic rate in a crop plant.", guidance:"Credit light-dependent reactions, photolysis, ATP and reduced NADP; Calvin cycle, carbon fixation and RuBP regeneration; glycolysis, link reaction, Krebs cycle and oxidative phosphorylation; chemiosmosis and ATP synthase; light, CO₂, temperature and limiting factors. Up to 30." },
    { title:"2. Nervous and hormonal coordination", topic:"Homeostasis", type:"long", marks:30, prompt:"Explain how a stimulus is detected and a response coordinated by the nervous system. Include the generation and propagation of an action potential, synaptic transmission and the role of hormones in maintaining internal conditions.", guidance:"Credit resting potential, depolarisation and repolarisation; voltage-gated channels and refractory period; myelination and saltatory conduction; calcium influx, vesicles and neurotransmitter receptors at synapses; endocrine signalling and negative feedback; accurate comparison. Up to 30." },
    { title:"3. Ecosystems and nutrient cycling", topic:"Ecology and ecosystems", type:"long", marks:30, prompt:"A woodland is affected by increased nitrogen deposition. Explain how nutrient availability can affect plant growth, competition and biodiversity. Describe the role of decomposers in nutrient cycling and evaluate how ecologists could monitor changes in the ecosystem.", guidance:"Credit limiting nutrients and plant productivity; competitive interactions and species composition; decomposition, mineralisation and nutrient return; quadrats/transects, random sampling, indicator species and abiotic measurements; repeat sampling, controls, seasonal variation and uncertainty. Up to 30." },
  ]);

const unit4 = buildUnit(4, "Variation, Inheritance and Options", 120, 90,
  ["Genetic variation", "Inheritance", "Evolution and selection", "Population genetics", "Option topics"],
  [
    { title:"Section A · 1. Genetic variation and inheritance", topic:"Genetic variation", type:"long", marks:20, prompt:"Explain how meiosis and fertilisation generate genetic variation. Describe how a dihybrid cross can be used to predict offspring genotypes and phenotypes, and explain how linkage can alter expected ratios.", guidance:"Credit crossing over, independent assortment and segregation; random fertilisation; allele notation and gametes; valid genetic diagram and ratios; linked genes and reduced recombination; distinguish expected ratios from observed data. Up to 20." },
    { title:"Section A · 2. Evolution and natural selection", topic:"Evolution and selection", type:"long", marks:20, prompt:"A population of insects becomes resistant to a pesticide over several generations. Explain the genetic basis of resistance and how natural selection changes allele frequencies. Discuss how reproductive isolation can eventually lead to speciation.", guidance:"Credit mutation and heritable variation; selection pressure and differential reproductive success; allele-frequency change; geographic/reproductive isolation; divergence, reduced gene flow and speciation; avoid suggesting organisms mutate because they need to. Up to 20." },
    { title:"Section A · 3. Population genetics and conservation", topic:"Population genetics", type:"long", marks:30, prompt:"Evaluate the use of population-genetic evidence in planning conservation programmes. Include genetic drift, inbreeding, gene flow, effective population size and the role of habitat corridors.", guidance:"Credit allele-frequency variation; bottlenecks and founder effects; inbreeding and reduced heterozygosity; effective population size; gene flow and corridors; genetic monitoring; trade-offs between translocation, local adaptation and disease risk; balanced evaluation. Up to 30." },
    { title:"Section B · 4. Option question · Choose ONE", topic:"Option topics", type:"long", marks:20, prompt:"Choose ONE option and answer the corresponding task. (A) Immunology and Disease: explain how vaccination generates immunological memory and evaluate one challenge in controlling an emerging infectious disease. OR (B) Human Musculoskeletal Anatomy: explain how antagonistic muscle pairs produce movement at a synovial joint and how training can affect performance. OR (C) Neurobiology and Behaviour: explain how sensory receptors transduce a stimulus and how neural circuits can influence behaviour.", guidance:"Award up to 20 for the selected option only. Immunology: antigen presentation, clonal selection, plasma/memory cells, antibodies and population-level limitations. Musculoskeletal: tendons, joints, antagonistic contraction, sliding filament mechanism and adaptation. Neurobiology: receptor potentials, action potentials, synapses, integration and behaviour evidence. Credit accurate, developed application; do not penalise candidates for not answering unselected options." },
  ]);

const unit5Experimental = buildUnit(5, "Practical Examination · Experimental Task", 120, 20,
  ["Experimental task", "Practical skills", "Experimental design"],
  [
    { title:"Experimental task · Enzyme investigation", topic:"Experimental task", type:"long", marks:20, prompt:"A practical investigation is designed to determine how temperature affects the activity of an enzyme. Set out a safe and valid experimental procedure using suitable apparatus. Identify variables, controls, repeats and the measurements required, and explain how the results should be processed.", guidance:"Credit appropriate enzyme/substrate system; temperature-controlled water baths; calibrated thermometer; fixed pH, concentrations and volumes; equilibration; timed sampling and suitable rate measurement; repeats; mean and graph; safety and practical competence. Up to 20." },
  ],
  undefined,
  "experimental",
);

const unit5Analysis = buildUnit(5, "Practical Examination · Practical Analysis Task", 60, 30,
  ["Practical analysis", "Data processing", "Evaluation", "Microscope skills"],
  [
    { title:"Practical analysis · Enzyme data", topic:"Practical analysis", type:"calculation", marks:30, prompt:"Use Source A to calculate the mean rate at each temperature, identify the optimum temperature, calculate the percentage increase in activity from 10 °C to 30 °C, and evaluate the reliability and validity of the investigation. Suggest two improvements.", guidance:"Credit means 12, 28 and 46 units min⁻¹ for 10, 20 and 30 °C; optimum at 30 °C; percentage increase=(46−12)/12×100≈283%; discuss spread, repeats, controls and validity; improvements such as more repeats, tighter temperature/pH control and calibrated equipment. Up to 30." },
  ],
  [
    { title:"Source A · Enzyme practical results", text:"Initial rate of product formation (arbitrary units per minute), three repeats at each temperature: 10 °C: 11, 12, 13; 20 °C: 26, 28, 30; 30 °C: 43, 46, 49; 40 °C: 29, 31, 33. pH and substrate concentration were kept constant. These original illustrative results are supplied for practice." },
  ],
  "analysis",
);


export const WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS: OriginalMockBlueprint[] = [unit1, unit2, unit3, unit4, unit5Experimental, unit5Analysis];
