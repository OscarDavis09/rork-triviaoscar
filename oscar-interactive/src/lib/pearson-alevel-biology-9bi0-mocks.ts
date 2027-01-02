import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Draft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildPaper(number: number, title: string, duration: number, marks: number, topics: string[], questions: Draft[], sourceMaterial?: { title: string; text: string }[]): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== marks) throw new Error(`Pearson Edexcel Biology B 9BI0 Paper ${number}: ${total} marks, expected ${marks}`);
  return {
    id: `pearson-alevel-9bi0-paper-${number}`,
    title,
    qualification: "A-level",
    board: "Pearson Edexcel",
    subject: "Biology",
    specificationCode: "9BI0",
    specificationReferenceUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/biology-b-2015.html",
    paperNumber: number,
    tier: "Not applicable",
    durationMinutes: duration,
    maximumMarks: marks,
    topics,
    questionTypes: ["Short open response", "Open response", "Calculations", "Data analysis", "Extended writing"],
    ...(sourceMaterial ? { sourceMaterial } : {}),
    questions: questions.map((question, index) => ({
      ...question,
      id: `pearson-9bi0-p${number}-q${String(index + 1).padStart(2, "0")}`,
    })),
  };
}

const paper1 = buildPaper(1, "Advanced Biochemistry, Microbiology and Genetics", 105, 90,
  ["Biological molecules", "Cells", "Viruses", "Microbiology", "Reproduction", "Classification and biodiversity", "Exchange and transport", "Genes and gene expression"],
  [
    { title:"1. Biological molecules", topic:"Biological molecules", type:"long", marks:20, prompt:"Explain how the structures of starch, glycogen, cellulose and triglycerides relate to their biological roles. Include the types of bonds involved, the properties that make each molecule suitable for its function, and how the molecules can be tested for in biological samples.", guidance:"Credit α-glucose and 1,4/1,6 glycosidic bonds in starch/glycogen; branching and compact storage; β-glucose and 1,4 bonds in cellulose with hydrogen-bonded microfibrils; glycerol and fatty acids joined by ester bonds; energy storage, insulation and hydrophobicity; suitable biochemical tests and positive results. Up to 20." },
    { title:"2. Cell structure and membranes", topic:"Cells", type:"long", marks:20, prompt:"Compare prokaryotic and eukaryotic cells and explain how the fluid-mosaic model accounts for selective transport across cell-surface membranes. Apply your answer to the uptake of a nutrient by an epithelial cell.", guidance:"Credit absence/presence of nucleus and membrane-bound organelles; DNA form, ribosomes and cell size; phospholipid bilayer, intrinsic/extrinsic proteins, cholesterol and glycoproteins; diffusion, facilitated diffusion, active transport and co-transport; correct application to epithelial absorption. Up to 20." },
    { title:"3. Microbiology and infection", topic:"Microbiology", type:"long", marks:25, prompt:"A laboratory investigates the effect of an antimicrobial compound on bacterial growth. Describe how to prepare a suitable culture, explain how to measure bacterial growth over time, and evaluate the use of an inhibition-zone method to compare antimicrobial effectiveness. Include aseptic technique and safety.", guidance:"Credit sterile nutrient agar/broth and equipment; inoculation using aseptic technique; controlled incubation conditions; serial dilution/optical density/colony counts; clear-zone diameter and limitations including diffusion, solubility and growth rate; repeats and controls; safe handling, sealed plates and approved disposal. Up to 25." },
    { title:"4. Genes and inheritance", topic:"Genes and gene expression", type:"long", marks:25, prompt:"Explain how a gene can influence a phenotype through transcription and translation. Discuss how a mutation in a coding sequence may alter a protein and how genetic crosses and linkage data can be used to investigate inheritance.", guidance:"Credit DNA template and complementary transcription; mRNA processing; codons, tRNA anticodons and peptide bonds; primary structure and folding; substitution/insertion/deletion effects; genotype/phenotype; valid genetic cross; linkage and recombination interpretation; distinguish association from causation. Up to 25." },
  ]);

const paper2 = buildPaper(2, "Advanced Physiology, Evolution and Ecology", 105, 90,
  ["Biological molecules", "Cells", "Classification and biodiversity", "Exchange and transport", "Origins of genetic variation", "Control systems", "Ecosystems"],
  [
    { title:"1. Exchange and transport", topic:"Exchange and transport", type:"long", marks:20, prompt:"Explain how the mammalian circulatory system and lungs maintain efficient transport of oxygen and carbon dioxide. Compare the adaptations of alveoli and capillaries, and explain how changes in ventilation and blood flow maintain diffusion gradients.", guidance:"Credit large surface area, thin exchange barriers, moist surfaces and rich blood supply; partial-pressure gradients; ventilation and perfusion; haemoglobin loading/unloading and dissociation curve where relevant; double circulation and pressure differences. Up to 20." },
    { title:"2. Origins of genetic variation", topic:"Origins of genetic variation", type:"long", marks:20, prompt:"Explain how meiosis, mutation and random fertilisation generate genetic variation. Describe how this variation provides the raw material for natural selection and explain the conditions needed for a population to evolve.", guidance:"Credit crossing over, independent assortment and segregation; mutation creating new alleles; random gamete fusion; heritable variation; differential reproductive success; selection pressures; allele-frequency change over generations; distinguish individual adaptation from population evolution. Up to 20." },
    { title:"3. Control systems", topic:"Control systems", type:"long", marks:25, prompt:"Describe how the nervous and endocrine systems coordinate a response to a change in internal conditions. Use blood-glucose regulation as an example, explaining negative feedback, the roles of insulin and glucagon, and the consequences of impaired regulation.", guidance:"Credit receptors/control centre/effectors; neurones and synapses; hormones transported in blood; pancreatic islet cells; insulin increasing glucose uptake and glycogenesis; glucagon promoting glycogenolysis/gluconeogenesis; negative feedback; consequences of insufficient insulin/action and appropriate terminology. Up to 25." },
    { title:"4. Ecosystems and population change", topic:"Ecosystems", type:"long", marks:25, prompt:"A habitat experiences a decline in a predator population. Explain how this may affect food-web relationships, population sizes and nutrient cycling. Describe how ecologists could estimate the abundance and distribution of organisms and evaluate the limitations of their methods.", guidance:"Credit trophic interactions and trophic cascades; density-dependent and density-independent factors; decomposition and nutrient cycling; random/systematic sampling, quadrats and transects; capture-mark-release-recapture assumptions; sampling bias, detectability, seasonality and ethical considerations. Up to 25." },
  ]);

const paper3 = buildPaper(3, "General and Practical Principles in Biology", 150, 120,
  ["Practical skills", "Mathematical skills", "Synoptic biology", "Data analysis", "Experimental design"],
  [
    { title:"1. Practical investigation and enzyme kinetics", topic:"Practical skills", type:"long", marks:30, prompt:"A student investigates how pH affects the activity of an enzyme. Design a valid method, identify variables that must be controlled, explain how initial rate should be calculated, and evaluate how repeats and uncertainty should be handled.", guidance:"Credit appropriate enzyme/substrate system; buffer solutions; calibrated pH and temperature control; fixed enzyme/substrate concentrations and volumes; timing and sampling; suitable colorimetric or product-measurement method; initial gradient; repeats, mean, anomalies and uncertainty; safety. Up to 30." },
    { title:"2. Data analysis and statistical reasoning", topic:"Data analysis", type:"calculation", marks:30, prompt:"Source A gives the mean growth rate of seedlings under three nutrient treatments, with five replicate plants per treatment. Calculate the percentage difference between treatments A and C, describe the pattern, identify an appropriate statistical test for comparing all three independent groups, and interpret a result of p = 0.018 at a 5% significance level.", guidance:"Credit percentage difference with a stated denominator; accurate interpretation of means and variation; one-way ANOVA for three independent groups if assumptions are met, or a justified non-parametric alternative; null hypothesis of no difference; p<0.05 means reject null and infer a statistically significant difference; avoid claiming causation beyond design. Up to 30." },
    { title:"3. Genetics, evolution and selection", topic:"Synoptic biology", type:"long", marks:30, prompt:"A population of insects becomes increasingly resistant to a pesticide over several generations. Explain the genetic origin of resistance, how pesticide exposure changes allele frequencies, and how a researcher could investigate whether resistance carries a fitness cost when the pesticide is absent.", guidance:"Credit pre-existing/new mutation variation; inheritance of resistance alleles; differential survival and reproduction; change in allele frequency through selection; experimental control populations with/without pesticide; measure survival/reproductive success across generations; replicate, control genetic background and environmental variables; distinguish resistance from induced mutation. Up to 30." },
    { title:"4. Ecosystem function and human impact", topic:"Synoptic biology", type:"long", marks:30, prompt:"A freshwater ecosystem receives increased nutrient input from agricultural runoff. Explain the process of eutrophication, predict effects on biodiversity and dissolved oxygen, and evaluate a monitoring programme that combines water-quality measurements with surveys of indicator species.", guidance:"Credit nutrient enrichment; algal bloom; light limitation; death and decomposition; increased microbial respiration and oxygen depletion; changes in species composition and fish/invertebrate populations; monitor nitrate/phosphate, dissolved oxygen, turbidity/chlorophyll and indicator taxa; sampling frequency, sites, controls and seasonal variation. Up to 30." },
  ],
  [
    { title:"Source A · Seedling growth data", text:"Mean increase in seedling height over seven days (mm), five independent plants per treatment: Treatment A (no added nutrient): mean 12.0, range 10.5–13.8; Treatment B (low nutrient): mean 16.5, range 14.9–18.1; Treatment C (high nutrient): mean 19.2, range 16.0–22.4. All plants received the same light intensity, water volume and temperature. These are original illustrative data for this practice paper." },
  ]);

export const PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS: OriginalMockBlueprint[] = [paper1, paper2, paper3];
