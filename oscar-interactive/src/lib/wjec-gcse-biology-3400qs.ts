import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const cells=[
 ["a bacterial cell","contains cytoplasm, a cell membrane, a cell wall and circular DNA free in the cytoplasm","contains a nucleus with linear chromosomes","contains chloroplasts and a permanent vacuole","has mitochondria and a cellulose wall"],
 ["an animal cell","contains a nucleus, cytoplasm, cell membrane and mitochondria","contains a cellulose cell wall and chloroplasts","has circular DNA but no nucleus","has no cell membrane"],
 ["a plant cell","may contain chloroplasts, a cellulose cell wall and a permanent vacuole","has no cell membrane","contains only circular DNA","has a wall made from chitin"],
 ["a red blood cell","has a biconcave shape and no nucleus when mature, leaving more room for haemoglobin","contains many chloroplasts","has a large nucleus to store oxygen","has a cellulose cell wall"],
 ["a root hair cell","has a long extension that increases surface area for water and mineral ion uptake","has a thick waterproof wall to prevent absorption","has no mitochondria","has a ciliated surface to move mucus"],
 ["a sperm cell","has a tail for movement and an acrosome containing enzymes","has a large permanent vacuole and chloroplasts","has a cellulose cell wall","has no mitochondria"],
 ["a nerve cell","has a long axon to carry electrical impulses over long distances","has no cell membrane","absorbs mineral ions from soil","has a thick cellulose wall"],
 ["a muscle cell","contains many mitochondria to supply energy for contraction","contains chloroplasts to make glucose","has no cytoplasm","has a cell wall to resist contraction"],
 ["a palisade cell","contains many chloroplasts to absorb light for photosynthesis","has no nucleus or cytoplasm","transports oxygen around the body","has a long flagellum"],
 ["a yeast cell","is eukaryotic and contains a nucleus and cell wall","is a prokaryote with no nucleus","has no genetic material","has no cell membrane"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=cells[i];add("Cells and organisation","cell-structure-and-specialisation","WJEC 3400QS: cells and organisation","Relate specialised cell structures to their functions.",
 `Which feature is characteristic of ${term}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const transport=[
 ["diffusion","the net movement of particles from a region of higher concentration to lower concentration","the movement of water only through a partially permeable membrane","movement against a concentration gradient using energy","the bulk flow of blood through arteries"],
 ["osmosis","the net movement of water through a partially permeable membrane from a dilute solution to a more concentrated solution","the movement of solute particles from low to high concentration using ATP","the movement of any gas through an open space","the breakdown of glucose in mitochondria"],
 ["active transport","the movement of substances against a concentration gradient using energy from respiration","the net movement of particles down a concentration gradient","the movement of water through a partially permeable membrane","the movement of particles without energy input in all cases"],
 ["the alveoli","provide a large surface area and thin walls for rapid gas exchange","pump blood around the body","produce digestive enzymes","store urine"],
 ["the villi","increase the surface area of the small intestine for nutrient absorption","prevent digested food from entering the blood","produce bile","filter urea from the blood"],
 ["the left ventricle","pumps oxygenated blood to the body at high pressure","pumps deoxygenated blood to the lungs","receives blood directly from the vena cava","absorbs digested food"],
 ["the pulmonary artery","carries deoxygenated blood from the heart to the lungs","carries oxygenated blood from the lungs to the heart","carries oxygenated blood to the body","carries urine from the kidney"],
 ["xylem","transports water and mineral ions from roots towards leaves","transports sucrose from leaves to roots","carries electrical impulses","transports blood cells"],
 ["phloem","transports dissolved sugars around the plant by translocation","moves water only upwards through dead tubes","absorbs light for photosynthesis","provides structural support only"],
 ["the small intestine","absorbs soluble products of digestion into the blood or lymph","produces insulin and glucagon","filters urea from blood","is the main site of gas exchange"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=transport[i];add("Cells and organisation","movement-and-transport","WJEC 3400QS: movement of substances and transport systems","Explain transport across membranes and specialised exchange surfaces.",
 `Which statement correctly describes ${term}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const enzymes=[
 ["amylase","breaks starch down into sugars such as maltose","breaks proteins into amino acids","breaks lipids into fatty acids and glycerol","converts glucose into starch"],
 ["protease","breaks proteins down into amino acids","breaks starch down into maltose","breaks lipids into glycerol only","converts glucose into oxygen"],
 ["lipase","breaks lipids down into fatty acids and glycerol","breaks proteins into amino acids","breaks starch into glucose","converts amino acids into DNA"],
 ["an enzyme's active site","has a shape complementary to its substrate","changes shape to fit every possible substrate","is made from DNA","stores glucose"],
 ["a temperature above an enzyme's optimum","can denature the enzyme by changing the shape of its active site","always increases enzyme activity without limit","turns the enzyme into a substrate","has no effect on its structure"],
 ["a change in pH","can alter the shape of an enzyme's active site and reduce its activity","always increases the rate of every enzyme reaction","changes the amino acid sequence instantly","has no effect on enzyme activity"],
 ["bile","neutralises stomach acid and emulsifies fats to increase their surface area","is an enzyme that digests proteins","is produced by the pancreas to break down starch","absorbs glucose into the blood"],
 ["the stomach","contains hydrochloric acid, which provides a suitable pH for protease and helps kill pathogens","absorbs most digested nutrients into the blood","produces bile to emulsify fats","is the main site of oxygen absorption"],
 ["peristalsis","is the wave of muscle contractions that moves food through the digestive system","is the breakdown of starch by amylase","is the movement of water through a membrane","is the release of insulin"],
 ["the duodenum","receives bile and pancreatic juice and is a major site of chemical digestion","produces red blood cells","stores bile permanently","is where most urine is produced"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=enzymes[i];add("Human body systems","digestion-and-enzymes","WJEC 3400QS: human body systems and digestion","Explain enzyme action and the roles of digestive organs.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const disease=[
 ["a virus","reproduces inside living host cells and may damage them","is a single cell that divides independently","is always killed by antibiotics","is a type of antibody"],
 ["antibiotics","kill bacteria or stop their growth but do not treat viral infections","kill viruses by breaking down their protein coats","work against every pathogen","stimulate the production of red blood cells"],
 ["vaccination","introduces antigens so the immune system can produce memory cells","introduces active disease-causing pathogens in every case","destroys all pathogens before they enter the body","replaces white blood cells"],
 ["white blood cells","can engulf pathogens and produce antibodies or antitoxins","transport most oxygen around the body","produce bile","carry electrical impulses"],
 ["antibodies","are proteins that bind to specific antigens","are enzymes that digest starch","are produced by red blood cells","are antibiotics made by the liver"],
 ["a pathogen","is an organism or agent that causes disease","is any harmless organism living in the gut","is a type of vitamin","is a cell that carries oxygen"],
 ["antibiotic resistance","can spread when resistant bacteria survive treatment and reproduce","occurs because bacteria deliberately decide to adapt","means viruses become bacteria","is caused by taking a full course of antibiotics"],
 ["a monoclonal antibody","is produced from a clone of identical antibody-producing cells","is a mixture of unrelated antibodies from many species","is an antibiotic that kills all pathogens","is a type of red blood cell"],
 ["a clinical trial","helps assess the safety, dosage and effectiveness of a medicine","guarantees that a medicine has no side effects","replaces all laboratory testing","is used only to identify pathogens"],
 ["plant disease","may be caused by pathogens and can be identified through symptoms and testing","is always caused by a lack of sunlight","cannot spread between plants","is treated with human antibiotics in every case"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=disease[i];add("Disease and response","pathogens-and-immune-defence","WJEC 3400QS: disease and response","Describe pathogens, immune defences, vaccination and medicines.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const plants=[
 ["photosynthesis","uses light energy to convert carbon dioxide and water into glucose and oxygen","breaks glucose down using oxygen","converts proteins into mineral ions","takes place only in mitochondria"],
 ["increasing light intensity","increases photosynthesis until another factor becomes limiting","always increases photosynthesis without limit","reduces carbon dioxide availability","stops chlorophyll absorbing light"],
 ["increasing carbon dioxide concentration","can increase the rate of photosynthesis until another factor becomes limiting","always decreases photosynthesis","has no effect at any concentration","converts glucose directly into oxygen"],
 ["a limiting factor","is the factor in shortest supply that restricts the rate of a process","is a factor that never changes a reaction rate","is always temperature","stops all enzyme activity"],
 ["aerobic respiration","releases energy from glucose using oxygen","releases energy without oxygen and produces lactic acid in muscles","takes place only in chloroplasts","stores energy in glucose"],
 ["anaerobic respiration in muscles","produces lactic acid and releases less energy per glucose molecule than aerobic respiration","uses oxygen to produce carbon dioxide and water","produces ethanol and carbon dioxide","releases more energy than aerobic respiration"],
 ["transpiration","is the loss of water vapour from leaves, mainly through stomata","is the movement of sucrose through phloem","is the production of glucose in roots","is the diffusion of oxygen into mitochondria"],
 ["guard cells","control the opening and closing of stomata","carry water through the stem","make antibodies","form the root cap"],
 ["root hair cells","provide a large surface area for water and mineral ion uptake","reduce the surface area of roots","transport sugars to flowers","release oxygen by respiration"],
 ["the waxy cuticle","reduces water loss from the leaf surface","increases uncontrolled evaporation","transports sugars","absorbs mineral ions"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=plants[i];add("Plant physiology and bioenergetics","photosynthesis-and-plant-transport","WJEC 3400QS: plant physiology and photosynthesis","Explain photosynthesis, transpiration and plant transport.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const homeostasis=[
 ["insulin","lowers blood glucose by increasing uptake and storage of glucose","raises blood glucose by breaking down glycogen","is released by the thyroid to control heart rate","stops the kidneys filtering blood"],
 ["glucagon","raises blood glucose by stimulating glycogen breakdown","lowers blood glucose by increasing uptake into cells","is produced by red blood cells","controls temperature by sweating"],
 ["negative feedback","reverses a change to keep an internal condition near its optimum","increases a change until the body loses control","prevents all variation","is the same as natural selection"],
 ["thermoregulation","maintains body temperature within a suitable range","controls inherited characteristics","moves glucose through phloem","breaks down pathogens"],
 ["ADH","increases water reabsorption by the kidneys","increases water loss in urine","lowers blood glucose directly","stimulates antibody production"],
 ["a reflex arc","allows a rapid automatic response to a stimulus","is a conscious decision made by the cerebrum","is water movement through xylem","is protein synthesis"],
 ["the pancreas","produces insulin and glucagon to regulate blood glucose","produces bile to emulsify fats","filters urea from blood","produces red blood cells"],
 ["the kidneys","remove urea and regulate water and ion levels in the blood","produce digestive enzymes","exchange oxygen and carbon dioxide","make insulin"],
 ["vasodilation","widens blood vessels near the skin, increasing heat loss","narrows skin blood vessels to reduce heat loss","stops sweat production permanently","raises body hair"],
 ["the menstrual cycle","is controlled by hormones including FSH, LH, oestrogen and progesterone","is controlled only by insulin","occurs independently of hormones","is the same as meiosis"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=homeostasis[i];add("Coordination and homeostasis","nervous-and-hormonal-control","WJEC 3400QS: coordination and homeostasis","Explain hormonal and nervous control of internal conditions.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const inheritance=[
 ["a gene","a section of DNA that codes for a protein or functional product","an organism's entire genetic material","an alternative version of a chromosome","a type of cell membrane"],
 ["an allele","an alternative version of a gene","a protein that digests DNA","a complete set of chromosomes","a cell produced by mitosis"],
 ["a chromosome","a long DNA molecule carrying many genes","a single amino acid","a membrane-bound organelle","a type of enzyme"],
 ["meiosis","produces genetically varied haploid gametes","produces two genetically identical diploid body cells","produces four identical diploid cells","copies DNA without cell division"],
 ["a dominant allele","is expressed in the phenotype when one copy is present","is expressed only when two copies are present","is always more common in a population","is always beneficial"],
 ["a homozygous organism","has two identical alleles for a particular gene","has two different alleles for every gene","has no chromosomes","has one copy of each gene"],
 ["a mutation","is a change in the DNA sequence that can create a new allele","is always harmful and lethal","is a change in behaviour only","is the same as fertilisation"],
 ["a Punnett square","can predict possible genotypes and probabilities in offspring","shows the exact outcome of every fertilisation","shows the order of amino acids in a protein","measures photosynthesis rate"],
 ["DNA","has a double helix structure and uses four bases to store genetic information","is made from amino acids","is found only in the cytoplasm of animal cells","contains only two types of base"],
 ["protein synthesis","uses genetic information to assemble amino acids into a polypeptide","converts proteins into DNA","occurs only in the cell wall","is the same as osmosis"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=inheritance[i];add("Inheritance and variation","genes-dna-and-inheritance","WJEC 3400QS: inheritance and variation","Explain genetic information, inheritance and variation.",
 `Which statement correctly describes ${term}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const evolution=[
 ["natural selection","individuals with advantageous inherited characteristics are more likely to survive and reproduce","organisms choose mutations they need","all individuals change in the same way","acquired traits are always inherited"],
 ["selective breeding","humans choose parents with desired characteristics to produce offspring","natural selection occurs without human influence","genes are edited directly using enzymes","all offspring are genetically identical"],
 ["genetic engineering","involves modifying an organism's DNA, for example by inserting a gene","selects parents without changing DNA","clones every cell","occurs only through environmental change"],
 ["evolution","is the change in inherited characteristics of a population over generations","is an individual's growth during its lifetime","is learning a new behaviour","occurs only in animals"],
 ["fossils","provide evidence of organisms that lived in the past and how life has changed","show every organism that ever lived","are always complete skeletons","cannot provide evidence for evolution"],
 ["extinction","occurs when no individuals of a species remain alive","occurs when a species moves to a new habitat","means all individuals change immediately","is always caused by one predator"],
 ["variation","can be genetic, environmental or a combination of both","is always caused by genes alone","is always caused by diet alone","is identical in every member of a species"],
 ["speciation","can occur when populations become reproductively isolated and accumulate genetic differences","occurs whenever two individuals reproduce","requires identical alleles","is the same as selective breeding"],
 ["a cloned organism","is genetically very similar to the organism from which its nucleus or cells were taken","is produced by fertilisation between unrelated gametes","always has a different genome","cannot be a plant"],
 ["biodiversity","is the variety of living organisms in an area","is the total mass of soil","is the rate of photosynthesis only","is the number of rocks in a habitat"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=evolution[i];add("Inheritance and variation","evolution-and-selection","WJEC 3400QS: inheritance, variation and evolution","Explain natural selection, biotechnology and evolutionary change.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const ecology=[
 ["a producer","makes organic molecules, usually by photosynthesis","feeds only on other animals","breaks down dead material only","occupies the final trophic level"],
 ["a primary consumer","feeds directly on producers","makes glucose using light energy","feeds only on secondary consumers","recycles water into oxygen"],
 ["decomposers","break down dead organisms and waste, returning materials to the environment","produce all energy in an ecosystem","stop nutrients being recycled","are always top predators"],
 ["a quadrat","can estimate the abundance or distribution of organisms in a habitat","measures the mass of every animal","identifies DNA sequences","counts only moving organisms"],
 ["random sampling","reduces bias when choosing sampling locations","guarantees every species is counted","selects only the largest plants","removes the need for repeats"],
 ["a food chain","shows feeding relationships and the transfer of biomass and energy","shows that energy is recycled without loss","includes every organism in an ecosystem","shows only non-living factors"],
 ["the carbon cycle","moves carbon between organisms, the atmosphere and other stores","moves only water through plants","describes inheritance of alleles","is blood movement through the heart"],
 ["deforestation","can reduce biodiversity and increase atmospheric carbon dioxide","always increases habitat numbers","has no effect on carbon dioxide","creates new species immediately"],
 ["a transect","can investigate how organism distribution changes across a habitat","measures blood pressure","counts only flying organisms","tests pH inside a single cell"],
 ["energy transfer between trophic levels","is inefficient because energy is lost, for example through respiration and waste","is always 100% efficient","creates energy from nothing","always increases at higher trophic levels"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=ecology[i];add("Ecology and the environment","ecosystems-and-sampling","WJEC 3400QS: ecology and the environment","Describe ecosystems, sampling, biodiversity and material cycles.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const practical=[
 ["investigating osmosis in potato cylinders","measure the change in mass after placing equal-sized cylinders in solutions of different concentrations","measure only the colour of the potato","use different potato sizes and solution volumes each time","boil each cylinder before weighing"],
 ["testing the effect of pH on amylase","use a buffer to control pH and measure the time taken for starch to disappear","change pH and temperature together","add iodine directly to the enzyme before mixing","measure the mass of the test tube only"],
 ["investigating photosynthesis with pondweed","measure oxygen production while changing light intensity and controlling other variables","change light intensity, temperature and carbon dioxide together","count leaves after one minute","measure the mass of water only"],
 ["sampling a field with quadrats","use random coordinates and repeat samples to improve reliability","place every quadrat where most plants are visible","take one sample and assume it represents the whole field","avoid recording the area sampled"],
 ["calculating magnification","divide image size by actual size using the same units","divide actual size by image size","add image size and actual size","multiply both sizes without converting units"],
 ["a fair test","changes one independent variable while controlling relevant variables","changes every variable at the same time","uses no repeats","does not measure a dependent variable"],
 ["repeating measurements","helps identify anomalies and calculate a more reliable mean","guarantees every result is correct","removes all random error","makes control variables unnecessary"],
 ["an anomalous result","does not fit the pattern of other measurements and should be investigated","is the mean of all measurements","is always the largest result","must be included without comment"],
 ["a line graph","is suitable for showing a relationship between two continuous variables","is used only for unordered categories","cannot show a trend","always proves causation"],
 ["a control variable","is a factor kept the same so the effect of the independent variable can be isolated","is the variable deliberately changed","is the result measured","cannot affect the investigation"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=practical[i];add("Working scientifically","required-practicals-and-data-analysis","WJEC 3400QS: practical work and working scientifically","Apply practical methods, variables, data handling and evaluation.",
 `In a biology investigation involving ${term}, which approach is most appropriate?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`WJEC-3400QS-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Biology",examBoard:"WJEC",specificationCode:"3400QS",specificationVersion:"WJEC GCSE Biology 3400QS",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const WJEC_GCSE_BIOLOGY_3400QS_QUESTION_COUNT=WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS.length;
