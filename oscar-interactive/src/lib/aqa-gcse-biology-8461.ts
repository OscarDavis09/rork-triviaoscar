import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const cells=[
 ["bacterial cell","has cytoplasm, a cell membrane, a cell wall and circular DNA free in the cytoplasm","has a nucleus containing linear chromosomes","contains chloroplasts and a large permanent vacuole","has mitochondria and a cellulose cell wall"],
 ["animal cell","has a nucleus, cytoplasm, cell membrane and mitochondria","has a cellulose cell wall and chloroplasts","has circular DNA free in the cytoplasm only","has no cell membrane"],
 ["plant cell","may contain chloroplasts, a cellulose cell wall and a permanent vacuole","has no cell membrane","contains only circular DNA and no nucleus","has a cell wall made from chitin"],
 ["yeast cell","is a eukaryotic cell with a nucleus and a cell wall","is a prokaryote with no nucleus","has no cell membrane","contains no genetic material"],
 ["red blood cell","has a biconcave shape and no nucleus when mature, leaving more room for haemoglobin","contains many chloroplasts","has a large nucleus to store oxygen","has a cellulose cell wall"],
 ["root hair cell","has a long extension that increases surface area for water and mineral ion uptake","has a thick waterproof wall to prevent absorption","contains no mitochondria","has a ciliated surface to move mucus"],
 ["sperm cell","has an acrosome, a nucleus and a tail to help it reach an egg","has a large permanent vacuole and chloroplasts","has a cellulose cell wall","has no mitochondria"],
 ["nerve cell","has a long axon to carry impulses over long distances","has no cell membrane","is specialised to absorb mineral ions from soil","has a thick cellulose wall"],
 ["muscle cell","contains many mitochondria to supply energy for contraction","contains chloroplasts to make glucose","has no cytoplasm","has a cell wall to resist contraction"],
 ["palisade cell","contains many chloroplasts to absorb light for photosynthesis","has no nucleus and no cytoplasm","is specialised to transport oxygen","has a long flagellum for movement"],
] as const;
for(let i=0;i<10;i++){const [cell,correct,d1,d2,d3]=cells[i];add("Cell biology","cell-structure-and-specialisation","AQA 8461 Topic 1: cell biology","Relate specialised cell structures to their functions.",
 `Which feature is characteristic of a ${cell}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const transport=[
 ["osmosis","the net movement of water through a partially permeable membrane from a dilute solution to a more concentrated solution","the movement of solute particles from low to high concentration using ATP","the movement of any gas through an open space","the breakdown of glucose in mitochondria"],
 ["diffusion","the net movement of particles from a region of higher concentration to lower concentration","the movement of water only through a partially permeable membrane","the movement of particles against a concentration gradient using energy","the bulk movement of blood through arteries"],
 ["active transport","the movement of substances against a concentration gradient using energy from respiration","the net movement of particles down a concentration gradient","the movement of water through a partially permeable membrane","the movement of particles without any energy input in all cases"],
 ["a villus","has a large surface area and a good blood supply to absorb digested nutrients","has a thick wall to prevent absorption","produces bile to neutralise stomach acid","stores faeces before egestion"],
 ["the small intestine","absorbs soluble products of digestion into the blood or lymph","produces insulin and glucagon","filters urea from the blood","is the main site of gas exchange"],
 ["the left ventricle","pumps oxygenated blood to the rest of the body at high pressure","pumps deoxygenated blood to the lungs","receives blood directly from the vena cava","absorbs nutrients from food"],
 ["the pulmonary artery","carries deoxygenated blood from the heart to the lungs","carries oxygenated blood from the lungs to the heart","carries oxygenated blood from the heart to the body","carries urine from the kidney"],
 ["xylem","transports water and mineral ions from roots towards leaves","transports sucrose from leaves to roots","carries electrical impulses","transports blood cells"],
 ["phloem","transports dissolved sugars around the plant by translocation","moves water only upwards through dead tubes","absorbs light for photosynthesis","provides structural support only"],
 ["the alveoli","provide a large surface area and thin walls for rapid gas exchange","pump blood around the body","produce digestive enzymes","store urine before excretion"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=transport[i];add("Organisation","transport-and-exchange","AQA 8461 Topic 2: organisation","Explain transport, exchange surfaces and movement of substances.",
 `Which statement correctly describes ${term}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const infection=[
 ["a virus","reproduces inside living host cells and may damage them","is a single cell that divides independently","is always killed by antibiotics","is a type of antibody"],
 ["antibiotics","kill bacteria or stop their growth but do not treat viral infections","kill viruses by breaking down their protein coats","work against every pathogen","stimulate the body to produce red blood cells"],
 ["vaccination","introduces antigens so the immune system can produce memory cells","introduces a large dose of active disease-causing pathogens in every case","destroys all pathogens before they enter the body","replaces white blood cells"],
 ["white blood cells","can engulf pathogens and produce antibodies or antitoxins","transport most oxygen around the body","produce bile for digestion","carry electrical impulses along axons"],
 ["antibodies","are proteins that bind to specific antigens","are enzymes that digest starch","are produced by red blood cells","are antibiotics made by the liver"],
 ["a pathogen","is a microorganism or agent that causes disease","is any harmless organism living in the gut","is a type of vitamin","is a cell that carries oxygen"],
 ["antibiotic resistance","can spread when resistant bacteria survive treatment and reproduce","occurs because bacteria deliberately decide to adapt","means viruses become resistant bacteria","is caused by taking a complete course of antibiotics"],
 ["a monoclonal antibody","is produced from a clone of identical antibody-producing cells","is a mixture of unrelated antibodies from many species","is an antibiotic that kills all pathogens","is a type of red blood cell"],
 ["a drug clinical trial","helps assess safety, dosage and effectiveness in people","guarantees that a drug has no side effects","replaces all laboratory testing","is used only to identify pathogens"],
 ["plant disease","may be caused by pathogens and can be identified through symptoms and testing","is always caused by a lack of sunlight","cannot spread between plants","is treated effectively with human antibiotics in every case"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=infection[i];add("Infection and response","pathogens-and-immune-response","AQA 8461 Topic 3: infection and response","Describe pathogens, immune defences, vaccination and medicines.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const bioenergetics=[
 ["increasing light intensity","increases the rate of photosynthesis until another factor becomes limiting","always increases the rate without limit","reduces the availability of carbon dioxide","stops chlorophyll absorbing light"],
 ["increasing carbon dioxide concentration","can increase the rate of photosynthesis until another factor becomes limiting","always decreases photosynthesis","has no effect on photosynthesis at any concentration","converts glucose directly into oxygen"],
 ["a limiting factor","is a factor in shortest supply that restricts the rate of a process","is a factor that never changes a reaction rate","is always the temperature of the surroundings","is a substance that stops all enzyme activity"],
 ["aerobic respiration","releases energy from glucose using oxygen","releases energy without oxygen and produces lactic acid in muscles","takes place only in chloroplasts","stores energy in glucose"],
 ["anaerobic respiration in human muscles","produces lactic acid and releases less energy per glucose molecule than aerobic respiration","uses oxygen to produce carbon dioxide and water","produces ethanol and carbon dioxide","releases more energy than aerobic respiration"],
 ["photosynthesis","uses light energy to convert carbon dioxide and water into glucose and oxygen","breaks down glucose using oxygen","converts proteins into mineral ions","takes place in mitochondria only"],
 ["the light-dependent reactions","use light energy absorbed by chlorophyll","occur only in the absence of light","convert lactic acid into glucose in muscles","take place in the nucleus"],
 ["fermentation in yeast","produces ethanol and carbon dioxide when oxygen is unavailable","produces lactic acid and oxygen","requires a high oxygen concentration","is the same process as photosynthesis"],
 ["metabolism","is the sum of all the chemical reactions in a cell or organism","is the movement of water through xylem only","is the breakdown of food in the mouth only","is the exchange of gases in the lungs only"],
 ["a plant in darkness","cannot carry out photosynthesis without light but continues to respire","photosynthesises at its maximum rate","stops all chemical reactions","produces oxygen by respiration"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=bioenergetics[i];add("Bioenergetics","photosynthesis-and-respiration","AQA 8461 Topic 4: bioenergetics","Explain photosynthesis, respiration and factors affecting reaction rates.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const homeostasis=[
 ["insulin","lowers blood glucose concentration by increasing uptake and storage of glucose","raises blood glucose by breaking down glycogen","is released by the thyroid gland to control heart rate","stops the kidneys filtering blood"],
 ["glucagon","raises blood glucose concentration by stimulating glycogen breakdown","lowers blood glucose by increasing uptake into cells","is produced by red blood cells","controls body temperature by sweating"],
 ["negative feedback","reverses a change to keep an internal condition near its optimum","increases a change until the body loses control","prevents any variation in the body","is the same as positive selection in evolution"],
 ["thermoregulation","maintains body temperature within a suitable range","controls the sequence of bases in DNA","moves glucose through the phloem","breaks down pathogens in the blood"],
 ["ADH","increases water reabsorption by the kidneys","increases water loss in urine","lowers blood glucose directly","stimulates the production of antibodies"],
 ["a reflex arc","allows a rapid automatic response to a stimulus","is a conscious decision made by the cerebrum","is the movement of water through xylem","is the process of protein synthesis"],
 ["the pancreas","produces insulin and glucagon to help regulate blood glucose","produces bile to emulsify lipids","filters urea from blood","produces red blood cells"],
 ["the kidneys","remove urea and regulate water and ion levels in the blood","produce digestive enzymes for the small intestine","exchange oxygen and carbon dioxide","make insulin"],
 ["vasodilation","widens blood vessels near the skin, increasing heat loss","narrows skin blood vessels to reduce heat loss","stops sweat production permanently","increases insulation by raising body hair"],
 ["the menstrual cycle","is controlled by hormones including FSH, LH, oestrogen and progesterone","is controlled only by insulin","occurs independently of hormones","is the same as meiosis"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=homeostasis[i];add("Homeostasis and response","hormonal-and-nervous-control","AQA 8461 Topic 5: homeostasis and response","Explain how the body coordinates responses and maintains internal conditions.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const inheritance=[
 ["a gene","a section of DNA that codes for a protein or functional product","a complete organism's entire genetic material","an alternative version of a chromosome","a type of cell membrane"],
 ["an allele","an alternative version of a gene","a type of protein that digests DNA","a complete set of chromosomes","a cell produced by mitosis"],
 ["a chromosome","a long DNA molecule carrying many genes","a single amino acid","a membrane-bound organelle","a type of enzyme"],
 ["meiosis","produces genetically varied haploid gametes","produces two genetically identical diploid body cells","produces four genetically identical diploid cells","copies DNA without cell division"],
 ["a dominant allele","is expressed in the phenotype when one copy is present","is expressed only when two copies are present","is always more common in a population","is always beneficial"],
 ["a homozygous organism","has two identical alleles for a particular gene","has two different alleles for every gene","has no chromosomes","has only one copy of each gene"],
 ["a mutation","is a change in the DNA sequence that can create a new allele","is always harmful and lethal","is a change in an organism's behaviour only","is the same as fertilisation"],
 ["a Punnett square","can be used to predict possible genotypes and probabilities in offspring","shows the exact outcome of every individual fertilisation","shows the order of amino acids in a protein","measures the rate of photosynthesis"],
 ["DNA","has a double helix structure and uses four bases to store genetic information","is made from amino acids","is found only in the cytoplasm of animal cells","contains only two types of base"],
 ["protein synthesis","uses genetic information to assemble amino acids into a polypeptide","converts proteins into DNA","occurs only in the cell wall","is the same as osmosis"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=inheritance[i];add("Inheritance, variation and evolution","genes-dna-and-inheritance","AQA 8461 Topic 6: inheritance, variation and evolution","Explain genetic information, inheritance and variation.",
 `Which statement correctly describes ${term}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const evolution=[
 ["natural selection","individuals with advantageous inherited characteristics are more likely to survive and reproduce","organisms choose mutations they need during their lifetime","all individuals change in the same way","acquired traits are always inherited"],
 ["selective breeding","humans choose parents with desired characteristics to produce offspring","natural selection occurs without human influence","genes are edited directly using enzymes","all offspring are genetically identical"],
 ["genetic engineering","involves modifying an organism's DNA, for example by inserting a gene","involves selecting parents without changing DNA","is the same as cloning every cell","occurs only through environmental changes"],
 ["antibiotic resistance","resistant bacteria survive and pass on resistance alleles to offspring","bacteria become resistant because they intend to survive","antibiotics create the same mutation in every bacterium","resistance can never spread between bacteria"],
 ["evolution","is the change in inherited characteristics of a population over generations","is an individual's growth during its lifetime","is the same as learning a new behaviour","occurs only in animals"],
 ["fossils","provide evidence of organisms that lived in the past and how life has changed","show every organism that ever lived","are always complete skeletons","cannot provide evidence for evolution"],
 ["extinction","occurs when no individuals of a species remain alive","occurs when a species moves to a new habitat","means every individual changes into a new species immediately","is always caused by a single predator"],
 ["variation","can be genetic, environmental or a combination of both","is always caused by genes alone","is always caused by diet alone","is identical in every member of a species"],
 ["speciation","can occur when populations become reproductively isolated and accumulate genetic differences","occurs whenever two individuals reproduce","requires all organisms to have identical alleles","is the same as selective breeding"],
 ["a cloned organism","is genetically very similar to the organism from which its nucleus or cells were taken","is produced by fertilisation between two unrelated gametes","always has a different genome","cannot be a plant"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=evolution[i];add("Inheritance, variation and evolution","natural-selection-and-biotechnology","AQA 8461 Topic 6: inheritance, variation and evolution","Explain evolution, selection, biotechnology and causes of variation.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const ecology=[
 ["a producer","makes organic molecules, usually by photosynthesis","feeds only on other animals","breaks down dead material only","occupies the final trophic level"],
 ["a primary consumer","feeds directly on producers","makes glucose using light energy","feeds only on secondary consumers","recycles water into oxygen"],
 ["decomposers","break down dead organisms and waste, returning materials to the environment","produce all the energy in an ecosystem","stop nutrients being recycled","are always top predators"],
 ["a quadrat","can estimate the abundance or distribution of organisms in a habitat","measures the mass of every animal in a habitat","identifies an organism's DNA sequence","counts only organisms that move"],
 ["random sampling","reduces bias when choosing sampling locations","guarantees every species is counted","selects only the largest plants","removes the need for repeats"],
 ["biodiversity","is the variety of different species in an area","is the total mass of rocks in a habitat","is the number of abiotic factors only","is the amount of rainfall in a year"],
 ["a food chain","shows feeding relationships and the transfer of biomass and energy","shows that energy is recycled without loss","includes every organism in an ecosystem","shows only non-living factors"],
 ["the carbon cycle","moves carbon between organisms, the atmosphere and other stores","moves only water through plants","describes how alleles are inherited","is the movement of blood through the heart"],
 ["deforestation","can reduce biodiversity and increase atmospheric carbon dioxide","always increases the number of habitats","has no effect on carbon dioxide","creates new species immediately"],
 ["a transect","can investigate how the distribution of organisms changes across a habitat","measures blood pressure in animals","counts only flying organisms","tests the pH inside a single cell"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=ecology[i];add("Ecology","ecosystems-and-sampling","AQA 8461 Topic 7: ecology","Describe ecosystems, sampling, biodiversity and material cycles.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const practical=[
 ["investigating osmosis in potato cylinders","measure the change in mass after placing equal-sized cylinders in solutions of different concentrations","measure only the colour of the potato","use different potato sizes and different solution volumes each time","boil each cylinder before weighing"],
 ["testing the effect of pH on amylase","use a buffer to control pH and measure the time taken for starch to disappear","change pH and temperature together","add iodine directly to the enzyme before mixing","measure the mass of the test tube only"],
 ["investigating photosynthesis with pondweed","measure oxygen production while changing light intensity and controlling other variables","change light intensity, temperature and carbon dioxide at the same time","count the leaves after one minute","measure the mass of the water only"],
 ["sampling a field with quadrats","use random coordinates and repeat samples to improve reliability","place every quadrat where the most plants are visible","take one sample only and assume it represents the whole field","avoid recording the area sampled"],
 ["calculating magnification","divide image size by actual size using the same units","divide actual size by image size","add image size and actual size","multiply both sizes without converting units"],
 ["a fair test","changes one independent variable while controlling relevant variables","changes every variable at the same time","uses no repeats","does not measure a dependent variable"],
 ["repeating measurements","helps identify anomalies and calculate a more reliable mean","guarantees the result is correct","removes all random error","makes control variables unnecessary"],
 ["a line graph","is suitable for showing a relationship between two continuous variables","is used only for categories with no numerical order","cannot show a trend","always proves that one variable causes another"],
 ["an anomalous result","is a result that does not fit the pattern of the other measurements","is the mean of all measurements","is always the largest result","must be included without comment"],
 ["a control variable","is a factor kept the same so the effect of the independent variable can be isolated","is the variable deliberately changed","is the result measured","is a variable that cannot affect the investigation"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=practical[i];add("Working scientifically","required-practicals-and-data-analysis","AQA 8461: required practical activities and working scientifically","Apply practical methods, variables, data handling and evaluation.",
 `In a biology investigation involving ${term}, which approach is most appropriate?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const digestion=[
 ["amylase","breaks starch down into sugars such as maltose","breaks proteins down into amino acids","breaks lipids down into glycerol only","converts glucose into starch"],
 ["protease","breaks proteins down into amino acids","breaks starch down into glucose","breaks lipids down into fatty acids","converts amino acids into DNA"],
 ["lipase","breaks lipids down into fatty acids and glycerol","breaks proteins down into amino acids","breaks starch down into maltose","converts glucose into carbon dioxide"],
 ["bile","neutralises stomach acid and emulsifies fats to increase their surface area","is an enzyme that digests proteins","is produced by the pancreas to break down starch","absorbs glucose into the blood"],
 ["the stomach","contains hydrochloric acid, which provides a suitable pH for protease and helps kill pathogens","absorbs most digested nutrients into the blood","produces bile to emulsify fats","is the main site of oxygen absorption"],
 ["peristalsis","is the wave of muscle contractions that moves food through the digestive system","is the breakdown of starch by amylase","is the movement of water through a partially permeable membrane","is the release of insulin into the blood"],
 ["an enzyme's active site","has a shape complementary to its substrate","changes shape to fit every possible substrate","is made from DNA","is the part of the enzyme that stores glucose"],
 ["a high temperature above an enzyme's optimum","can denature the enzyme by changing the shape of its active site","always increases enzyme activity without limit","turns the enzyme into a substrate","has no effect on enzyme structure"],
 ["a change in pH","can alter the shape of an enzyme's active site and reduce its activity","always increases the rate of every enzyme reaction","changes the amino acid sequence in every enzyme instantly","has no effect on enzyme activity"],
 ["the small intestine","has a large surface area and a good blood supply to absorb digested food molecules","produces red blood cells","stores bile permanently","is where most urine is produced"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=digestion[i];add("Organisation","digestion-and-enzymes","AQA 8461 Topic 2: organisation","Explain digestion, enzyme action and the roles of digestive organs.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`AQA-8461-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Biology",examBoard:"AQA",specificationCode:"8461",specificationVersion:"AQA GCSE Biology 8461",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const AQA_GCSE_BIOLOGY_8461_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const AQA_GCSE_BIOLOGY_8461_QUESTION_COUNT=AQA_GCSE_BIOLOGY_8461_QUESTIONS.length;
