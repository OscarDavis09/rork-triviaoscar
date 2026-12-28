import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Cell biology","cell-structure-and-membranes",[
["Which organelle is the main site of aerobic respiration?","mitochondrion","ribosome","Golgi apparatus","lysosome","Mitochondria contain enzymes and electron carriers for aerobic respiration."],
["A prokaryotic cell lacks","a membrane-bound nucleus","ribosomes","a plasma membrane","DNA","Prokaryotic DNA is located in a nucleoid region rather than a nucleus."],
["The fluid mosaic model describes","a phospholipid bilayer with embedded proteins","a rigid cellulose wall","a protein bilayer with no lipids","a single carbohydrate layer","The membrane is a dynamic phospholipid bilayer containing proteins."],
["Facilitated diffusion moves a substance","down its concentration gradient through a membrane protein","against its gradient using ATP","into a vesicle","through the nucleus","Facilitated diffusion uses channel or carrier proteins without direct energy input."],
["Osmosis is the net movement of water","from higher to lower water potential through a partially permeable membrane","from lower to higher water potential","through a fully permeable membrane only","using ATP against a gradient","Water moves down a water-potential gradient across a partially permeable membrane."],
["A lysosome contains","hydrolytic enzymes","chlorophyll","DNA polymerase only","haemoglobin","Lysosomes digest macromolecules and worn-out cell components."],
["Ribosomes are the site of","translation","DNA replication","lipid digestion","glycolysis","Ribosomes assemble amino acids into polypeptides using mRNA instructions."],
["The Golgi apparatus is responsible for","modifying and packaging proteins","replicating DNA","producing ATP in respiration","absorbing light","The Golgi modifies, sorts and packages proteins and lipids."],
["A phospholipid is amphipathic because it has","a hydrophilic head and hydrophobic tails","two hydrophilic tails","a hydrophobic head and hydrophilic tails","only non-polar groups","The phosphate head interacts with water while fatty acid tails are non-polar."],
["Active transport differs from diffusion because it","can move substances against a concentration gradient using energy","always moves substances down a gradient","requires no membrane proteins","only transports water","Active transport uses energy to move substances against their electrochemical gradient."]
]],
["Biological molecules","proteins-carbohydrates-and-lipids",[
["A condensation reaction between monosaccharides forms","a glycosidic bond and water","a peptide bond and oxygen","a phosphodiester bond and carbon dioxide","an ionic bond and ATP","Condensation joins monosaccharides through a glycosidic link and releases water."],
["Proteins are polymers of","amino acids","fatty acids","nucleotides","monosaccharides","Amino acids are joined by peptide bonds to form polypeptides."],
["A triglyceride consists of","one glycerol and three fatty acids","three glycerol molecules","two amino acids and a phosphate","three nucleotides","A triglyceride contains glycerol esterified to three fatty acids."],
["The primary structure of a protein is its","amino-acid sequence","three-dimensional folded shape","number of subunits","pattern of alpha helices only","Primary structure is the order of amino acids in a polypeptide."],
["A competitive enzyme inhibitor","competes with substrate for the active site","binds permanently to DNA","increases substrate affinity","changes the enzyme's gene","Competitive inhibitors occupy the active site and reduce substrate binding."],
["A non-competitive inhibitor","binds away from the active site and alters enzyme conformation","mimics substrate at the active site","increases enzyme concentration","acts as a coenzyme","Binding at another site changes the active site's shape or activity."],
["An enzyme's optimum temperature is the temperature at which","its activity is highest under the stated conditions","it is completely denatured","all substrates stop moving","the reaction becomes irreversible","Enzyme activity reaches a maximum at its optimum temperature."],
["A reducing sugar can be detected using","Benedict's reagent with heating","Biuret reagent only","iodine solution only","ethanol emulsion test","Reducing sugars reduce copper(II) ions in Benedict's reagent."],
["The Biuret test detects","peptide bonds","reducing sugars","starch","lipids","The Biuret reagent forms a violet complex in the presence of peptide bonds."],
["A buffer resists pH change because it","accepts or donates hydrogen ions","removes all water","contains only a strong acid","stops all reactions","Buffer components can take up or release H+ ions."]
]],
["Genetics","dna-and-gene-expression",[
["DNA replication is semi-conservative because","each new molecule contains one original strand and one new strand","both strands are newly made","each daughter molecule contains two original strands","only half the genes are copied","Each parental strand acts as a template for a new complementary strand."],
["DNA helicase","breaks hydrogen bonds between complementary bases","joins DNA fragments","translates mRNA","forms peptide bonds","Helicase unwinds DNA by separating complementary strands."],
["DNA ligase","joins DNA fragments by forming phosphodiester bonds","unwinds the double helix","synthesises mRNA","breaks peptide bonds","Ligase seals breaks in the sugar-phosphate backbone."],
["A codon consists of","three bases on mRNA","two amino acids","four nucleotides","three polypeptides","Each codon is a triplet of mRNA nucleotides."],
["Transfer RNA","delivers a specific amino acid to the ribosome","carries DNA from the nucleus","replicates chromosomes","forms the cell membrane","Each tRNA has an anticodon and carries a corresponding amino acid."],
["Transcription in a eukaryotic cell occurs in","the nucleus","the ribosome","the Golgi apparatus","the cytoplasm only","RNA is synthesised from a DNA template in the nucleus."],
["Translation occurs at","ribosomes","the nucleus only","lysosomes","the cell wall","Ribosomes translate mRNA codons into an amino-acid sequence."],
["A silent mutation","changes a DNA base without changing the encoded amino acid","always creates a stop codon","deletes an entire chromosome","changes the number of genes","The degeneracy of the genetic code means some substitutions are synonymous."],
["A frameshift mutation can result from","an insertion or deletion not divisible by three","a substitution of one base only","a change in one amino acid without affecting codons","a chromosome crossing over","A non-triplet insertion or deletion changes the reading frame downstream."],
["Alternative splicing allows","different mRNA transcripts to be produced from one pre-mRNA","DNA to replicate without enzymes","introns to be translated in every case","one codon to code for all amino acids","Different combinations of exons can be joined to form different transcripts."]
]],
["Genetics","inheritance-and-evolution",[
["Meiosis produces cells that are","haploid and genetically varied","diploid and genetically identical","tetraploid","haploid and identical in all cases","Meiosis halves chromosome number and creates genetic variation."],
["Crossing over occurs during","prophase I","metaphase II","mitosis","telophase II","Homologous chromosomes exchange sections between non-sister chromatids in prophase I."],
["Independent assortment results from","random orientation of homologous pairs at metaphase I","DNA replication during cytokinesis","random splitting in mitosis","fertilisation occurring twice","Different orientations create varied combinations of maternal and paternal chromosomes."],
["An individual with genotype Bb is","heterozygous","homozygous dominant","homozygous recessive","hemizygous","Heterozygous means carrying two different alleles at a locus."],
["A test cross uses an individual that is","homozygous recessive","homozygous dominant","heterozygous at every locus","always from another species","Crossing with a homozygous recessive individual can reveal an unknown genotype."],
["Natural selection changes allele frequencies because","individuals with advantageous heritable traits leave more offspring","organisms change their genes because they need to","all mutations are beneficial","acquired traits are always inherited","Differential reproductive success alters allele frequencies over generations."],
["Genetic drift has a stronger effect in","small populations","very large populations","populations with no alleles","populations with unlimited migration","Random allele-frequency changes are proportionally larger in small populations."],
["Gene flow occurs when","alleles move between populations through migration and reproduction","a gene is switched off","a mutation is removed","all individuals become homozygous","Breeding migrants transfer alleles between populations."],
["Speciation is more likely when populations","become reproductively isolated and accumulate genetic differences","exchange genes continuously","remain genetically identical","stop undergoing mutation","Reproductive isolation allows populations to diverge."],
["A founder effect occurs when","a new population is established by a small sample of the original population","a population doubles each generation","all members migrate out","mutation stops","The founding group carries an unrepresentative sample of the original gene pool."]
]],
["Physiology","circulation-and-gas-exchange",[
["The left ventricle has a thicker wall because it","pumps blood around the systemic circulation at higher pressure","pumps blood only to the lungs","contains more valves","receives blood from the vena cava","The left ventricle must generate sufficient pressure to supply the whole body."],
["Haemoglobin transports","oxygen in red blood cells","glucose in plasma","antibodies","platelets","Haemoglobin binds oxygen reversibly for transport."],
["The Bohr effect is","reduced haemoglobin affinity for oxygen as carbon dioxide concentration rises","increased affinity when carbon dioxide rises","oxygen binding to plasma proteins","glucose transport into red cells","Higher CO2 encourages oxygen unloading in active tissues."],
["Capillaries are adapted for exchange because they","have thin walls and a large total surface area","have thick muscular walls","contain valves at every branch","have no blood flow","A thin endothelium and extensive network create a short diffusion distance."],
["The sinoatrial node is","the natural pacemaker of the heart","a valve between ventricles","the main oxygen store","the site of red blood cell production","The SAN initiates electrical impulses that set heart rhythm."],
["The oxygen dissociation curve is sigmoid because","oxygen binding to haemoglobin is cooperative","oxygen binds irreversibly","each haem group acts independently","oxygen is carried only in plasma","Binding one oxygen molecule increases the affinity of the remaining haem groups."],
["A right shift of the oxygen dissociation curve means","haemoglobin has a lower affinity for oxygen","haemoglobin has a higher affinity at all partial pressures","oxygen cannot bind","the blood contains no carbon dioxide","A right shift facilitates oxygen release in tissues."],
["During exercise, ventilation increases partly because","carbon dioxide production and oxygen demand rise","muscle cells stop respiring","blood becomes less acidic","the lungs reduce surface area","Higher metabolic activity increases CO2 output and oxygen demand."],
["In the lungs, oxygen diffuses into blood because","alveolar oxygen partial pressure is higher than in deoxygenated blood","oxygen concentration is higher in venous blood","haemoglobin actively pumps oxygen","carbon dioxide blocks diffusion","A partial-pressure gradient drives oxygen into capillary blood."],
["The pulmonary artery carries","deoxygenated blood from the right ventricle to the lungs","oxygenated blood to the body","blood from the lungs to the left atrium","blood from the aorta to the heart","The pulmonary artery is unusual because it carries deoxygenated blood."]
]],
["Physiology","kidney-and-homeostasis",[
["Ultrafiltration occurs in","the glomerulus and Bowman's capsule","the collecting duct","the ureter","the loop of Henle only","High pressure forces small molecules from glomerular capillaries into the filtrate."],
["Large plasma proteins remain in the blood because","they are too large to pass through the filtration barrier","they are actively pumped by red cells","they are converted into glucose","they dissolve in the basement membrane","The filtration barrier retains most large proteins and blood cells."],
["Glucose is selectively reabsorbed mainly in","the proximal convoluted tubule","the collecting duct","the ureter","the renal pelvis","Glucose is reabsorbed from filtrate in the proximal convoluted tubule."],
["ADH increases water reabsorption by","increasing aquaporin channels in collecting duct membranes","closing all aquaporins","increasing protein filtration","reducing the medullary gradient","ADH increases collecting duct permeability to water by promoting aquaporin insertion."],
["Negative feedback maintains homeostasis by","counteracting deviations from a set point","amplifying every deviation","preventing receptors detecting change","stopping all physiological processes","Negative feedback reverses a change and helps restore normal conditions."],
["Insulin lowers blood glucose by","promoting cellular uptake and glycogen synthesis","stimulating glycogen breakdown","increasing liver glucose release","blocking glucose entry into muscle","Insulin promotes uptake and storage of glucose."],
["Glucagon raises blood glucose by","stimulating glycogenolysis and gluconeogenesis","increasing glycogen synthesis","increasing glucose uptake","inhibiting liver glucose output","Glucagon stimulates the liver to release glucose."],
["The loop of Henle helps concentrate urine by","establishing a water-potential gradient in the medulla","filtering plasma proteins","producing ADH","preventing sodium movement","Countercurrent multiplication creates an osmotic gradient."],
["Vasodilation helps cool the body because","skin blood flow increases and heat transfer rises","skin arterioles constrict","sweat production stops","hair erector muscles contract","Vasodilation brings more warm blood close to the skin surface."],
["Shivering generates heat through","rapid involuntary muscle contractions","reduced cellular respiration","increased skin blood flow","prevention of ATP hydrolysis","Muscle contractions increase metabolic heat production."]
]],
["Plant biology","photosynthesis-and-transport",[
["The light-dependent reactions occur in","thylakoid membranes","mitochondrial matrix","cytoplasm","nucleus","Photosystems and electron carriers are located in thylakoid membranes."],
["Photolysis of water produces","electrons, protons and oxygen","carbon dioxide and glucose","ATP and pyruvate","starch and NADP","Light energy splits water, releasing electrons, protons and oxygen."],
["The Calvin cycle occurs in","the chloroplast stroma","the thylakoid lumen","mitochondrial matrix","cytoplasm","Calvin-cycle enzymes are located in the stroma."],
["Rubisco catalyses","carbon dioxide fixation to RuBP","the splitting of water","ATP hydrolysis","glucose breakdown","Rubisco catalyses the carboxylation of ribulose bisphosphate."],
["Xylem transports","water and mineral ions from roots towards leaves","sucrose from leaves to roots","amino acids only","oxygen to the roots","Xylem vessels conduct water and dissolved mineral ions."],
["Cohesion helps maintain","a continuous column of water in xylem","separate droplets in vessels","sucrose movement in phloem","stomatal closure","Hydrogen bonding between water molecules supports the continuous transpiration stream."],
["A potometer estimates","water uptake as an indirect measure of transpiration","the exact rate of photosynthesis","the rate of phloem translocation","chlorophyll concentration","Water uptake is used as an estimate because not all absorbed water is transpired."],
["Guard cells open stomata when","they become turgid","they become flaccid","their walls dissolve","they stop transporting ions","Turgid guard cells curve apart, opening the stomatal pore."],
["Phloem transports","assimilates such as sucrose","water only","oxygen only","mineral ions only","Phloem translocation distributes organic solutes around the plant."],
["A sink in translocation is a region where","assimilates are unloaded and used or stored","sucrose is always produced","water evaporates","stomata open","Sinks remove assimilates for growth, respiration or storage."]
]],
["Energy and metabolism","respiration-and-enzymes",[
["Glycolysis occurs in","the cytoplasm","mitochondrial matrix","inner mitochondrial membrane","nucleus","Glycolysis is the first stage of respiration and occurs in the cytoplasm."],
["The link reaction converts pyruvate into","acetyl coenzyme A","lactate only","glucose","RuBP","Pyruvate is decarboxylated and dehydrogenated before combining with coenzyme A."],
["The Krebs cycle takes place in","the mitochondrial matrix","cytoplasm","thylakoid membrane","Golgi apparatus","Krebs-cycle enzymes are located in the mitochondrial matrix."],
["Oxidative phosphorylation occurs at","the inner mitochondrial membrane","the outer cell membrane","nuclear envelope","cytoplasm","Electron transport chains and ATP synthase are embedded in the inner mitochondrial membrane."],
["Oxygen acts as the final electron acceptor in","the electron transport chain","glycolysis","Calvin cycle","link reaction","Oxygen accepts electrons and protons to form water."],
["Anaerobic respiration in mammalian muscle produces","lactate","ethanol and carbon dioxide","oxygen","acetyl coenzyme A","Lactate formation regenerates NAD so glycolysis can continue."],
["ATP is an effective energy currency because","hydrolysis releases energy in manageable amounts","it stores genetic information","it is insoluble in water","it cannot be regenerated","ATP is rapidly hydrolysed and resynthesised to couple energy-requiring reactions."],
["The respiratory quotient is","carbon dioxide produced divided by oxygen consumed","oxygen consumed divided by ATP produced","ATP divided by glucose","water lost divided by CO2","RQ compares carbon dioxide output with oxygen uptake."],
["Aerobic respiration requires","oxygen and respiratory substrate","absence of mitochondria","no enzyme activity","absence of ATP","Aerobic respiration uses oxygen as the terminal electron acceptor."],
["Enzyme activity can be reduced by","denaturation changing the active-site shape","increasing substrate concentration in every case","adding more product","lowering activation energy","Denaturation changes the enzyme's structure and reduces substrate binding."]
]],
["Ecology and evolution","ecosystems-and-biodiversity",[
["A quadrat is best used to sample","relatively stationary organisms such as plants","fast-moving birds","migrating fish","large mammals across continents","Quadrats estimate abundance or percentage cover in a defined area."],
["Random sampling helps reduce","sampling bias","species richness","population size","measurement units","Random placement reduces the investigator's choice of convenient sampling locations."],
["A transect is useful for studying","distribution changes along an environmental gradient","DNA sequence","age of every individual","blood glucose concentration","Transects record changes in species distribution across a defined line or belt."],
["Species richness is","the number of different species in a community","the total number of individuals","the dry mass of a population","the number of trophic levels","Richness counts the number of species, not the individuals."],
["A keystone species has","a disproportionately large effect on its community","the largest population in every habitat","no predators","an invasive origin necessarily","Removing a keystone species can substantially change community structure."],
["Primary succession begins where","soil is absent or poorly developed","mature soil and woodland already exist","all species are established","only seasonal change occurs","Primary succession begins on newly exposed surfaces without developed soil."],
["Natural selection occurs when","heritable variations influence reproductive success","organisms change genes because they need to","all mutations are beneficial","acquired traits are always inherited","Differential reproductive success changes allele frequencies over generations."],
["Genetic drift is most influential in","small populations","very large populations","populations with no genetic variation","populations with unlimited gene flow","Random allele-frequency changes have a greater proportional effect in small populations."],
["A population bottleneck can cause","a loss of genetic diversity through random sampling","a population to gain unlimited new alleles","all mutations to stop","reproductive isolation to disappear","A sharp reduction in population size can remove alleles by chance."],
["Biodiversity includes variation","within species, between species and between ecosystems","only the number of animals","only genetic variation","only the number of habitats","Biodiversity can be considered at genetic, species and ecosystem levels."]
]]
] as const;
for(const row of [
 ["An antibody binds to an antigen because","its variable region has a complementary shape","its constant region changes into DNA","it destroys every cell it contacts","it is identical to every antigen","Antibody variable regions have binding sites complementary to specific antigens."],
 ["A plasma cell is specialised to","secrete large quantities of antibodies","engulf pathogens by phagocytosis","present oxygen to tissues","produce red blood cells","Plasma cells are differentiated B lymphocytes that secrete antibodies."],
 ["A memory B cell contributes to","a faster and stronger secondary immune response","the first barrier against infection","the production of platelets","the breakdown of glucose","Memory cells persist and respond rapidly on subsequent exposure."],
 ["Phagocytosis involves","engulfing and digesting a pathogen","producing antibodies","releasing insulin","replicating viral DNA","Phagocytes engulf pathogens into vesicles and digest them with enzymes."],
 ["An antigen is","a molecule recognised by components of the immune system","an antibody secreted by a plasma cell","a type of red blood cell","an enzyme that digests bacteria","Antigens are recognised as targets by immune receptors and antibodies."],
 ["Vaccination provides protection by","stimulating an immune response and formation of memory cells","causing the disease in every recipient","destroying all lymphocytes","preventing antigen recognition","Vaccines expose the immune system to antigen and can establish immunological memory."],
 ["A pathogen is","an organism or agent that causes disease","a cell that always benefits its host","a type of antibody","a normal digestive enzyme","Pathogens cause disease in a host."],
 ["Antibiotics are ineffective against viruses because","viruses do not have the bacterial structures and metabolic processes targeted by antibiotics","viruses are larger than bacteria","viruses contain no genetic material","antibiotics only act outside the body","Antibiotics target bacterial processes such as cell-wall synthesis or bacterial ribosomes."],
 ["Herd immunity occurs when","enough individuals are immune to reduce transmission through a population","every individual has the same antibody concentration","a pathogen becomes harmless","all individuals are infected simultaneously","High population immunity reduces opportunities for a pathogen to spread."],
 ["An autoimmune disease occurs when","the immune system attacks the body's own cells or tissues","the immune system cannot recognise any pathogen","antibodies are never produced","a bacterium becomes resistant to antibiotics","Autoimmunity involves an immune response against self-antigens."]
])add("Immunity and disease","immune-response-and-pathogens",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`EDUQAS-A400QS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Biology",examBoard:"Eduqas",specificationCode:"A400QS",specificationVersion:"Eduqas A-level Biology A400QS",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply Eduqas A-level biology to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`Eduqas A400QS: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTION_COUNT=EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS.length;
