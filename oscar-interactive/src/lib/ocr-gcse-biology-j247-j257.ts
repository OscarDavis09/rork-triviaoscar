import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Cell level systems","cell-structure-and-function",[
["Which structure controls the movement of substances into and out of an animal cell?","cell membrane","cell wall","nucleus","ribosome","The cell membrane is selectively permeable and regulates exchange."],
["Which organelle contains most of a eukaryotic cell's genetic material?","nucleus","mitochondrion","Golgi apparatus","vacuole","The nucleus contains chromosomes made from DNA."],
["What is the function of ribosomes?","protein synthesis","aerobic respiration","photosynthesis","lipid storage","Ribosomes join amino acids to make polypeptides."],
["Which structure is found in plant cells but not animal cells?","cellulose cell wall","cell membrane","cytoplasm","mitochondrion","Plant cells have a cellulose cell wall; animal cells do not."],
["A bacterial cell is described as prokaryotic because it","has no membrane-bound nucleus","has no DNA","has no ribosomes","has no cell membrane","Prokaryotic DNA is not enclosed within a membrane-bound nucleus."],
["What is the function of a plant cell's large permanent vacuole?","maintaining turgor and storing cell sap","making proteins","releasing energy in respiration","controlling cell division","The vacuole contains cell sap and helps maintain turgor pressure."],
["Which instrument uses visible light to magnify cells?","light microscope","transmission electron microscope","scanning electron microscope","spectrophotometer","A light microscope uses visible light and lenses to produce an image."],
["Why can an electron microscope show smaller cell structures than a light microscope?","electrons have a shorter wavelength than visible light","electrons travel more slowly","it uses a lower magnification","it has no lenses","The shorter electron wavelength gives a higher resolving power."],
["A specialised cell is adapted to its function by","having features suited to its role","having no organelles","always being smaller than other cells","containing no genetic material","Specialised structures improve how a cell performs its function."],
["Which sequence shows levels of organisation from smallest to largest?","cell, tissue, organ, organ system","organ, cell, tissue, organ system","tissue, organ system, cell, organ","cell, organ, tissue, organ system","Cells form tissues, tissues form organs and organs form systems."]
]],
["Genes and inheritance","dna-and-inheritance",[
["A gene is","a section of DNA that codes for a protein or functional product","a whole cell","a type of carbohydrate","a complete chromosome set","Genes are regions of DNA that carry instructions for functional products."],
["A chromosome is made mainly from","DNA and associated proteins","cellulose and starch","lipids and glucose","RNA and glycogen","Chromosomes contain long DNA molecules associated with proteins."],
["An allele is","a different version of a gene","a type of cell division","a complete organism","a protein made by ribosomes","Alleles are alternative forms of the same gene."],
["An organism with two identical alleles for a gene is","homozygous","heterozygous","hybridised","mutated","Homozygous individuals carry two copies of the same allele."],
["If B is dominant to b, which genotype shows the recessive phenotype?","bb","BB","Bb","all three genotypes","The recessive phenotype appears only when no dominant allele is present."],
["What is the role of meiosis in sexual reproduction?","producing gametes with half the chromosome number","producing identical body cells","doubling chromosome number","repairing damaged tissues","Meiosis halves chromosome number so fertilisation restores the diploid number."],
["Fertilisation is the","fusion of nuclei from two gametes","division of one body cell","production of pollen only","replication of DNA","Fertilisation combines genetic material from two gametes."],
["A mutation is","a change in genetic material","a guaranteed beneficial adaptation","the movement of an organism","a type of nutrition","Mutations are changes in DNA and can have different effects."],
["Why do offspring from sexual reproduction show genetic variation?","they inherit combinations of alleles from two parents","they have no DNA","they are exact genetic copies","their genes change because they need to","Sexual reproduction combines genetic material from two parents."],
["Natural selection occurs when individuals with advantageous inherited features","survive and reproduce more successfully","choose to change their genes","stop competing for resources","always become a new species immediately","Differential reproductive success changes the frequency of inherited alleles."]
]],
["Health and disease","pathogens-and-immunity",[
["A pathogen is","a microorganism or agent that causes disease","a cell that always protects the body","a type of antibody","a nutrient used in respiration","Pathogens cause infectious disease in a host."],
["Which pathogen is not a living cell?","virus","bacterium","fungus","protist","Viruses are acellular particles that reproduce inside host cells."],
["Antibiotics are used to treat","bacterial infections","viral infections such as influenza","all inherited disorders","all allergic reactions","Antibiotics target bacterial structures or processes, not viruses."],
["What is the role of white blood cells in defence?","recognising and helping destroy pathogens","transporting most oxygen","clotting blood","producing digestive enzymes in the gut","White blood cells include phagocytes and lymphocytes that defend against infection."],
["Antibodies help defend the body by","binding to specific antigens","breaking down all red blood cells","carrying oxygen","digesting food in the stomach","Antibodies bind specifically to antigens on pathogens or toxins."],
["Vaccination can protect a person by","stimulating immune memory before exposure to the pathogen","causing every vaccinated person to develop the disease","removing all microorganisms from the body","replacing white blood cells","Vaccines stimulate an immune response and can create memory cells."],
["Which action reduces the spread of many infectious diseases?","washing hands thoroughly","sharing unwashed utensils","ignoring food hygiene","using antibiotics for every cold","Handwashing removes pathogens and reduces transmission."],
["A non-communicable disease is one that","is not transmitted between people","is always caused by a virus","must be inherited","always has no environmental risk factors","Non-communicable diseases are not passed from person to person."],
["Which is a risk factor for coronary heart disease?","smoking","regular physical activity","a balanced diet","not smoking","Smoking damages blood vessels and increases cardiovascular risk."],
["Why can bacteria become resistant to an antibiotic?","resistant variants survive and reproduce when the antibiotic is used","individual bacteria deliberately adapt during treatment","antibiotics turn bacteria into viruses","all bacteria become resistant at the same time","Selection favours bacteria with resistance genes, which can spread."]
]],
["Ecosystems","interdependence-and-sampling",[
["A population is","all organisms of one species in an area","all species in an ecosystem","all non-living factors in a habitat","one individual organism","A population consists of members of the same species in a defined area."],
["A community consists of","all the populations of different species in an area","one population only","all the abiotic factors","all organisms on Earth","A community includes populations of different species living together."],
["An ecosystem includes","a community and its abiotic environment","only animals","only plants","only climate measurements","Ecosystems include living organisms and the non-living environment."],
["A producer is an organism that","makes organic molecules using an energy source","eats only other animals","decomposes dead material only","cannot photosynthesise","Producers form organic molecules, commonly through photosynthesis."],
["In a food chain, arrows show the direction of","energy transfer","movement of water only","movement of oxygen only","population growth","Arrows point from the organism eaten to the organism that eats it."],
["Why is less energy available at each successive trophic level?","energy is lost through respiration, heat, waste and uneaten material","energy is created at every level","all energy is stored permanently","predators do not respire","Not all biomass is transferred and much energy is dissipated or lost."],
["Decomposers are important because they","break down dead material and recycle nutrients","produce sunlight","stop all nutrient cycling","remove oxygen from the atmosphere permanently","Decomposers return mineral nutrients to the environment."],
["A quadrat is suitable for estimating","the abundance or percentage cover of plants in a sample area","the speed of flying birds","the age of every fish","the mass of a moving mammal","Quadrats sample organisms that do not move rapidly."],
["Random sampling helps reduce","bias in choosing sample locations","the number of species in the habitat","the size of the study area","the accuracy of measuring equipment","Random placement reduces the influence of personal choice."],
["Biodiversity refers to the variety of","life at genetic, species and ecosystem levels","only large mammals","only plants in one field","non-living materials","Biodiversity includes variation within species, between species and ecosystems."]
]],
["Photosynthesis and plant biology","photosynthesis-and-transport",[
["Which word equation represents photosynthesis?","carbon dioxide + water → glucose + oxygen","glucose + oxygen → carbon dioxide + water","water + oxygen → glucose + carbon dioxide","glucose → lactic acid + oxygen","Photosynthesis uses light energy to convert carbon dioxide and water into glucose and oxygen."],
["Where in a plant cell does photosynthesis take place?","chloroplast","mitochondrion","nucleus","ribosome","Chloroplasts contain chlorophyll and the photosynthetic machinery."],
["What is the role of chlorophyll?","absorbing light energy","absorbing mineral ions from soil","transporting sucrose","breaking down proteins","Chlorophyll pigments absorb light used to drive photosynthesis."],
["Which factor can limit the rate of photosynthesis?","light intensity","the colour of the pot","the age of the gardener","the direction of gravity","Light intensity can limit photosynthesis when light is in short supply."],
["Why can increasing carbon dioxide concentration increase photosynthesis?","carbon dioxide is a reactant in photosynthesis","carbon dioxide is the main source of light","it increases soil mineral concentration directly","it replaces chlorophyll","Carbon dioxide supplies the carbon fixed into organic molecules."],
["What is the function of xylem?","transporting water and mineral ions","transporting sucrose from leaves","carrying electrical impulses","absorbing light","Xylem vessels conduct water and dissolved mineral ions through the plant."],
["What does phloem transport?","dissolved sugars and other assimilates","water only from roots","oxygen into the leaf","carbon dioxide into roots","Phloem translocates assimilates such as sucrose around the plant."],
["Transpiration is the loss of water vapour mainly through","stomata in leaves","root hair cells","the xylem vessels","the flower petals only","Water evaporates from leaf cells and diffuses out through stomata."],
["Guard cells control","the opening and closing of stomata","the movement of sugars in phloem","the production of pollen","the division of root cells","Changes in guard-cell turgor alter the stomatal aperture."],
["A plant needs nitrate ions to make","amino acids and proteins","glucose directly from light","cellulose only","oxygen for photosynthesis","Nitrate ions provide nitrogen needed to synthesise amino acids."]
]],
["Respiration and growth","cellular-respiration-and-development",[
["What is the main purpose of cellular respiration?","to transfer energy from glucose for cellular processes","to produce light for photosynthesis","to store genetic information","to make water impermeable","Respiration releases energy from organic molecules for cell activity."],
["Which equation represents aerobic respiration?","glucose + oxygen → carbon dioxide + water","carbon dioxide + water → glucose + oxygen","glucose → ethanol + oxygen","protein + oxygen → starch","Aerobic respiration uses oxygen to break down glucose, releasing energy."],
["Where does most aerobic respiration take place in eukaryotic cells?","mitochondria","chloroplasts","vacuoles","cell walls","Mitochondria contain the stages of aerobic respiration after glycolysis."],
["Anaerobic respiration in human muscles produces","lactate","ethanol and carbon dioxide","oxygen","starch","When oxygen supply is insufficient, muscle cells convert pyruvate to lactate."],
["Enzymes are biological catalysts because they","increase reaction rate without being used up","are used up in every reaction","always increase temperature","change the products into different elements","Enzymes lower activation energy and are not consumed by the reaction."],
["A high temperature can denature an enzyme by","changing the shape of its active site","increasing the number of genes","turning it into a carbohydrate","making the substrate disappear","Heat can disrupt bonds maintaining the enzyme's three-dimensional structure."],
["A stem cell is a cell that can","differentiate into other cell types","only carry oxygen","never divide","form a cell wall in animals","Stem cells can self-renew and differentiate into specialised cells."],
["Mitosis produces","two genetically identical daughter cells","four genetically different gametes","one haploid cell","cells with half the chromosome number","Mitosis maintains chromosome number and produces genetically identical cells."],
["Why do organisms grow?","their cells increase in number and/or size","their chromosomes disappear","all cells become gametes","their tissues lose water only","Growth involves increases in cell number, cell size or both."],
["Which plant hormone is involved in shoot growth responses to light?","auxin","insulin","adrenaline","glucagon","Auxin distribution helps cause differential cell elongation in phototropism."]
]],
["Human body systems","transport-and-exchange",[
["What is the function of red blood cells?","transporting oxygen using haemoglobin","producing antibodies","clotting wounds","digesting pathogens","Haemoglobin in red blood cells binds and transports oxygen."],
["Which blood vessel carries blood away from the heart?","artery","vein","capillary","lymph vessel","Arteries carry blood away from the heart under pressure."],
["Why do arteries have thick muscular and elastic walls?","to withstand and maintain high blood pressure","to allow blood to flow backwards","to exchange gases directly with every cell","to contain valves along their whole length","Arterial walls withstand high pressure and stretch and recoil."],
["Capillaries are adapted for exchange because they","have walls one cell thick","have thick layers of muscle","contain valves","carry blood at the highest pressure","Thin capillary walls provide a short diffusion distance."],
["What is the function of the heart's valves?","preventing backflow of blood","producing red blood cells","increasing blood oxygen directly","controlling breathing rate","Valves ensure blood flows in the correct direction."],
["Which organ absorbs most digested nutrients into the blood?","small intestine","stomach","large intestine","oesophagus","The small intestine has villi and microvilli that provide a large absorptive surface."],
["Alveoli provide an efficient gas-exchange surface because they","have a large surface area and thin moist walls","have thick dry walls","contain cartilage rings","have no blood supply","Large surface area, short diffusion distance and blood flow support gas exchange."],
["During inhalation, the diaphragm","contracts and flattens","relaxes and domes upwards","stops moving","pushes air directly into the lungs","Diaphragm contraction increases thoracic volume and lowers pressure."],
["What is the role of the kidneys?","filtering blood and regulating water and ion balance","producing bile","absorbing oxygen from air","pumping blood around the body","Kidneys remove wastes and regulate the composition of body fluids."],
["Homeostasis is the maintenance of","a stable internal environment","a constant external temperature everywhere","the same heart rate at all times","identical blood pressure during exercise","Homeostasis keeps internal conditions within suitable limits."]
]],
["Coordination and reproduction","nervous-and-hormonal-control",[
["A receptor is a cell or organ that","detects a stimulus","carries out a muscle contraction","secretes digestive enzymes only","stores oxygen","Receptors detect changes in the internal or external environment."],
["A neurone carries","electrical impulses","blood plasma","oxygen in haemoglobin","hormones through ducts","Neurones transmit electrical signals through the nervous system."],
["A synapse is","a junction between neurones","a type of blood vessel","a part of the kidney","a plant root hair","Neurones communicate across synapses using neurotransmitters."],
["A reflex action is usually","rapid and automatic","slow and always conscious","controlled only by hormones","a type of cell division","Reflex pathways produce rapid responses without conscious decision-making."],
["Hormones are transported around the body mainly in","the blood","the airways","the digestive tract","the spinal cord","Endocrine glands release hormones into the bloodstream."],
["Insulin helps lower blood glucose by","promoting glucose uptake and storage as glycogen","causing the liver to release more glucose","stopping cells using glucose","breaking down red blood cells","Insulin promotes glucose uptake and glycogen synthesis."],
["Which gland produces adrenaline?","adrenal glands","thyroid gland","pituitary gland","pancreas","Adrenal glands release adrenaline during the fight-or-flight response."],
["In the menstrual cycle, ovulation is the","release of an egg from an ovary","implantation of an embryo","breakdown of the uterus","production of sperm","Ovulation is the release of a secondary oocyte from an ovary."],
["Fertilisation in humans normally occurs in","the oviduct","the uterus lining","the cervix","the vagina","The sperm and egg usually fuse in the oviduct."],
["The placenta allows","exchange of substances between maternal and fetal blood without normally mixing them","direct mixing of all maternal and fetal blood","the fetus to breathe air","the fetus to digest food in the uterus","The placenta transfers oxygen, nutrients and waste products between circulations."]
]],
["Evolution and classification","adaptation-and-biodiversity",[
["Evolution is the change in inherited characteristics of populations","over successive generations","during one individual's lifetime only","when an organism chooses to change","without genetic variation","Evolution describes changes in heritable traits in populations over generations."],
["A fossil provides evidence about","organisms that lived in the past","the exact DNA of every extinct organism","future climate with certainty","all living species today","Fossils preserve evidence of past organisms and evolutionary change."],
["An adaptation is an inherited feature that","increases survival or reproductive success in a particular environment","always makes an organism larger","is acquired through exercise only","is identical in every species","Adaptations improve fitness in the environment where they evolved."],
["Artificial selection occurs when humans","choose organisms with desired inherited characteristics to breed","allow only natural predators to select prey","prevent all reproduction","change an organism's genes by exercise","Selective breeding increases the frequency of desired inherited traits."],
["Asexual reproduction usually produces offspring that are","genetically very similar to the parent","genetically different from two parents","formed by fusion of gametes","always haploid","Asexual reproduction involves one parent and usually produces clones."],
["Classification groups organisms using","shared characteristics and evolutionary relationships","their body size only","their habitat only","the order in which they were discovered","Classification reflects similarities and evolutionary relationships."],
["A species is commonly defined as a group of organisms that can","breed to produce fertile offspring","live in the same habitat only","look identical in every feature","eat the same food","The biological species concept focuses on interbreeding and fertile offspring."],
["Deforestation can reduce biodiversity by","destroying and fragmenting habitats","increasing every population","preventing climate change","creating more specialist habitats everywhere","Habitat loss reduces resources and isolates populations."],
["Conservation aims to","protect species, habitats and genetic diversity","remove all competition from ecosystems","stop all natural selection","replace every ecosystem with farmland","Conservation maintains biodiversity and ecosystem function."],
["A population may become extinct when","its birth rate remains below its death rate and numbers decline to zero","every individual has abundant resources","all habitats are protected","its genetic variation increases","A sustained decline can lead to the loss of every individual."]
]],
["Practical skills and scientific evidence","investigations-and-data",[
["In an experiment, the independent variable is the factor that is","deliberately changed","measured as the outcome","kept constant","ignored during analysis","The independent variable is changed to investigate its effect."],
["The dependent variable is the factor that is","measured","deliberately changed","always kept constant","not recorded","The dependent variable is the outcome measured in an investigation."],
["Why should control variables be kept constant?","to make it fair to test the independent variable","to increase random error","to change several factors at once","to guarantee the hypothesis is correct","Controlling other factors helps isolate the effect of the independent variable."],
["Repeating measurements helps to","identify anomalies and improve reliability","remove the need for a method","guarantee accuracy","change the independent variable","Repeats help reveal anomalous results and assess consistency."],
["A hypothesis is","a testable proposed explanation or prediction","a proven fact that cannot change","a list of apparatus","a result from a graph","A hypothesis can be tested using evidence."],
["Which graph is usually suitable for showing how a continuous variable changes with another continuous variable?","scatter graph","pie chart","bar chart of categories only","pictogram","A scatter graph shows the relationship between two continuous variables."],
["The mean is calculated by","adding values and dividing by the number of values","subtracting the smallest from the largest","multiplying all values","choosing the middle value only","The arithmetic mean is the total divided by the number of observations."],
["An anomalous result is one that","does not fit the overall pattern of results","is always the largest value","must be deleted without checking","proves the hypothesis","An anomalous result differs markedly from the general pattern and should be investigated."],
["Why should a biological investigation include a risk assessment?","to identify hazards and reduce the chance of harm","to increase the number of variables","to make results more dramatic","to remove the need for supervision","Risk assessment identifies hazards and suitable control measures."],
["A scientific conclusion should be based on","the evidence collected and the limitations of the method","the researcher's preferred outcome","one unsupported opinion","the hypothesis alone","Conclusions should interpret results and acknowledge uncertainty or limitations."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-GCSE-BIOLOGY-${String(i+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Biology",examBoard:"OCR",specificationCode:"J247/J257",specificationVersion:"OCR GCSE Biology A (Gateway) J247 and Biology B (Twenty First Century Science) J257, specifications v3.5/v3.3 (2024)",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply OCR GCSE biology knowledge to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`OCR J247/J257: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const OCR_GCSE_BIOLOGY_J247_J257_QUESTION_COUNT=OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS.length;
