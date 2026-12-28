import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Atomic structure","atoms-isotopes-and-electrons",[
["The atomic number of an element is the number of","protons","neutrons","nucleons","electron shells","Atomic number is defined by the number of protons in the nucleus."],
["Isotopes of an element have different numbers of","neutrons","protons","electrons in neutral atoms","outer shells","Isotopes have the same proton number but different neutron numbers."],
["Relative atomic mass is calculated as","the weighted mean of isotopic masses","the mass of the most abundant isotope only","the total number of protons","the mass of one atom in grams","Relative atomic mass accounts for isotopic abundance."],
["The first ionisation energy is the energy required to","remove one electron from each atom in one mole of gaseous atoms","remove all electrons from one mole of solid atoms","add an electron to a gaseous atom","break a covalent bond","The definition refers to gaseous atoms and removal of one electron per atom."],
["A large jump between successive ionisation energies indicates","the next electron is being removed from an inner shell","the atom has gained a proton","the nucleus has split","the atom has become an isotope","Inner-shell electrons are closer to the nucleus and require much more energy to remove."],
["The electron configuration of a neutral potassium atom is","1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹","1s² 2s² 2p⁶ 3s² 3p⁶ 4s²","1s² 2s² 2p⁶ 3s² 3p⁵ 4s²","1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹","Potassium has nineteen electrons, with one in the 4s subshell."],
["An orbital can hold a maximum of","two electrons with opposite spins","four electrons with the same spin","one electron only","eight electrons","The Pauli exclusion principle limits an orbital to two opposite-spin electrons."],
["The relative mass of a proton is approximately","1","0","1/1836","1836","A proton has relative mass approximately one."],
["Mass spectrometry separates ions according to","mass-to-charge ratio","boiling point","pH","electronegativity only","Ions are separated according to their mass-to-charge ratio."],
["A molecular ion peak can provide the","relative molecular mass","pH of a sample","reaction rate","oxidation state of every atom","The molecular ion peak corresponds to the molecule after electron removal."]
]],
["Bonding and structure","ionic-covalent-and-metallic-bonding",[
["An ionic bond is the attraction between","oppositely charged ions","two shared electron pairs","temporary dipoles only","neutral molecules","Ionic bonding is electrostatic attraction between oppositely charged ions."],
["A covalent bond contains","a shared pair of electrons","a transferred proton","a shared neutron","a pair of nuclei","The shared electron pair is attracted to both bonded nuclei."],
["A coordinate bond forms when","one atom donates both electrons in the shared pair","each atom supplies one proton","two ions exchange neutrons","a molecule loses an electron","A dative covalent bond has both bonding electrons supplied by one atom."],
["The shape of ammonia is trigonal pyramidal because","nitrogen has three bonding pairs and one lone pair","nitrogen has four bonding pairs","it has two lone pairs and two bonds","the molecule is linear","The lone pair repels bonding pairs more strongly, producing a pyramidal shape."],
["The bond angle in water is less than tetrahedral because","two lone pairs repel bonding pairs","oxygen has no lone pairs","the molecule is linear","hydrogen bonds are the only forces","Two lone pairs compress the H-O-H bond angle."],
["A permanent dipole exists when","bond dipoles do not cancel due to molecular shape","all bonds are non-polar","the molecule contains ions only","electrons are shared equally","Molecular polarity depends on bond polarity and geometry."],
["London dispersion forces arise from","temporary dipoles inducing dipoles in neighbouring particles","permanent ionic charges only","complete electron transfer","covalent bonds breaking","Fluctuations in electron distribution produce instantaneous and induced dipoles."],
["Hydrogen bonding occurs when hydrogen is bonded to","nitrogen, oxygen or fluorine","carbon or silicon","any metal","sulfur only","N-H, O-H and F-H bonds are sufficiently polar to form hydrogen bonds."],
["Diamond is hard because","each carbon forms four strong covalent bonds in a giant 3D network","it contains weak intermolecular forces","its atoms move freely","its layers slide","Strong covalent bonds extend throughout the lattice."],
["Graphite conducts electricity because","each carbon atom has a delocalised electron","it contains mobile positive ions","all bonds are metallic","it is a liquid","Each carbon forms three covalent bonds, leaving one delocalised electron."]
]],
["Formulae and calculations","moles-and-quantitative-chemistry",[
["One mole contains approximately","6.02 × 10²³ entities","6.02 × 10²³ grams","one entity per atom","the same mass for all substances","The Avogadro constant gives the number of particles in one mole."],
["The empirical formula gives","the simplest whole-number ratio of atoms","the exact molecular arrangement","the total mass of a sample","the number of moles in solution","An empirical formula represents the simplest integer atom ratio."],
["The number of moles in 10 g of calcium carbonate (Mr = 100) is","0.10 mol","1.0 mol","10 mol","0.01 mol","Moles equal mass divided by molar mass."],
["The concentration of a solution containing 0.2 mol in 0.5 dm³ is","0.4 mol dm⁻³","0.1 mol dm⁻³","2.5 mol dm⁻³","0.7 mol dm⁻³","Concentration equals moles divided by volume in dm³."],
["The percentage yield is","actual yield divided by theoretical yield multiplied by 100","theoretical yield divided by actual yield multiplied by 100","mass of reactant divided by volume","moles divided by time","Percentage yield compares actual product with theoretical maximum."],
["Atom economy measures","the proportion of reactant atoms incorporated into the desired product","percentage yield only","reaction rate","product cost","Atom economy compares desired product formula mass with total reactant formula mass."],
["The limiting reagent is","the reactant that is used up first","the reactant in greatest excess","the catalyst","the solvent","The limiting reagent determines the maximum amount of product."],
["A titre is the","volume of solution delivered from a burette","mass of the solid sample","concentration of the indicator","temperature at equivalence","A titre is the volume delivered during a titration."],
["The number of particles in 0.25 mol is approximately","1.51 × 10²³","6.02 × 10²³","2.41 × 10²⁴","0.25 × 10²³","Multiply the amount in moles by the Avogadro constant."],
["A balanced chemical equation conserves","the number of atoms of each element","the number of molecules on each side","the total volume of gases always","the number of bonds","Atoms are conserved in a chemical reaction."]
]],
["Energetics","enthalpy-and-bond-energies",[
["An exothermic reaction has","a negative enthalpy change","a positive enthalpy change","zero heat transfer","negative activation energy","Heat is released to the surroundings, so ΔH is negative."],
["The standard enthalpy of formation is the enthalpy change when","one mole of compound forms from its elements in standard states","one mole burns completely","one mole dissolves","one mole of bonds breaks","Formation produces one mole of compound from elements in standard states."],
["Hess's law is valid because","enthalpy change is independent of the route taken","activation energy is always zero","all reactions are reversible","temperature never changes","Enthalpy is a state function and depends only on initial and final states."],
["Bond enthalpy calculations use","energy to break bonds minus energy released forming bonds","energy released forming bonds minus energy to break bonds","sum of bond lengths","rate multiplied by time","Breaking bonds requires energy; forming bonds releases energy."],
["A catalyst increases reaction rate by","providing an alternative pathway with lower activation energy","increasing the enthalpy change","changing the equilibrium constant","raising product energy","A catalyst lowers activation energy without changing ΔH or K."],
["The enthalpy of neutralisation is defined per mole of","water formed","acid used","alkali used","hydrogen gas released","Neutralisation enthalpy is measured for one mole of water formed."],
["A calorimetry experiment loses heat to its surroundings. The measured temperature rise is","smaller than the true rise","larger than the true rise","always identical","unrelated to reaction","Heat loss reduces the observed temperature change."],
["Lattice enthalpy becomes more exothermic when","ionic charges increase and ionic radii decrease","charges decrease and radii increase","ions become neutral","the solid melts","Stronger electrostatic attraction results from larger charges and shorter distances."],
["An endothermic reaction","absorbs energy from its surroundings","releases heat","has a negative enthalpy change","cannot occur spontaneously","Endothermic reactions have a positive enthalpy change."],
["The enthalpy change of combustion is measured for","complete combustion of one mole of a substance","formation of one mole of compound","neutralisation of one mole of acid","breaking one mole of bonds","Combustion enthalpy is the heat change when one mole burns completely in oxygen."]
]],
["Kinetics and equilibria","rates-and-equilibrium",[
["Reaction rate can be measured as","change in concentration per unit time","total mass only","equilibrium constant only","activation energy divided by pressure","Rate measures concentration change with time."],
["Increasing temperature usually increases rate because","more particles have energy equal to or above activation energy","activation energy becomes zero","particles stop colliding","all collisions become successful","A greater fraction of particles can overcome the activation energy barrier."],
["For rate = k[A]²[B], the overall order is","three","two","one","four","Overall order is the sum of the exponents, two plus one."],
["A zero-order reaction with respect to A has a rate that","does not depend on [A]","is proportional to [A]","is proportional to [A]²","is inversely proportional to [A]","Zero order means concentration of A does not affect rate."],
["Dynamic equilibrium occurs when","forward and reverse rates are equal in a closed system","reactant and product concentrations are equal","both reactions stop","all reactants are consumed","Opposing reactions continue at equal rates at dynamic equilibrium."],
["Increasing pressure shifts gaseous equilibrium towards","the side with fewer gas molecules if the numbers differ","the side with more gas molecules always","the side with more solids","the side with larger enthalpy","The system responds to increased pressure by favouring fewer gas molecules."],
["For an exothermic forward reaction, increasing temperature shifts equilibrium","towards reactants","towards products","in no direction","towards solids only","Increasing temperature favours the endothermic reverse reaction."],
["A catalyst added at equilibrium","speeds up reaching equilibrium but does not change its position","increases product yield","changes K","stops the reverse reaction","A catalyst speeds both directions and does not change equilibrium composition."],
["A Maxwell-Boltzmann distribution represents","the distribution of molecular energies at a given temperature","the number of isotopes","concentration at equilibrium","electron configuration","It shows the fraction of molecules with different kinetic energies."],
["The rate constant k depends on","temperature and reaction pathway","initial concentration only","total volume only","colour of mixture","The rate constant is temperature-dependent and reflects the reaction mechanism."]
]],
["Redox and electrochemistry","oxidation-states-and-electrodes",[
["Oxidation is","loss of electrons","gain of electrons","gain of neutrons","loss of protons","Oxidation is electron loss; reduction is electron gain."],
["A reducing agent","donates electrons and is itself oxidised","accepts electrons and is reduced","does not change oxidation state","must contain oxygen","A reducing agent supplies electrons to another species."],
["The oxidation state of sulfur in SO₄²⁻ is","+6","+4","+2","−2","Four oxygen atoms contribute −8, so sulfur is +6."],
["A standard electrode potential is measured relative to","the standard hydrogen electrode","a copper electrode in any solution","a sodium electrode","the most reactive metal","The standard hydrogen electrode is assigned zero volts."],
["A positive standard cell potential indicates","a feasible cell reaction under standard conditions","the reaction is endothermic","entropy change is zero","no electron transfer occurs","A positive E°cell indicates a thermodynamically feasible reaction."],
["Reduction occurs at the","cathode","anode","salt bridge","external wire","The cathode is the electrode where reduction occurs."],
["A salt bridge allows","ion movement to maintain electrical neutrality","electrons to flow through solution","electrodes to mix","the reaction to heat up","Ions move through the bridge to prevent charge accumulation."],
["Disproportionation occurs when","the same element is oxidised and reduced","two elements exchange protons","an acid neutralises a base","a catalyst is consumed","One element in a species undergoes oxidation and reduction simultaneously."],
["Electrolysis of molten sodium chloride produces","sodium at the cathode and chlorine at the anode","chlorine at the cathode and sodium at the anode","hydrogen and oxygen","sodium hydroxide and hydrogen","Na+ is reduced at the cathode and chloride is oxidised at the anode."],
["The Faraday constant is the charge carried by","one mole of electrons","one electron","one mole of protons","one mole of ions of any charge","The Faraday constant is approximately 96 500 C per mole of electrons."]
]],
["Inorganic chemistry","periodicity-and-transition-metals",[
["Across a period, first ionisation energy generally increases because","nuclear charge increases while shielding changes relatively little","atomic radius increases greatly","proton number decreases","electrons enter a new shell each time","Increasing nuclear charge strengthens attraction to outer electrons."],
["The first ionisation energy of aluminium is lower than magnesium because","the electron removed from aluminium is in a higher-energy 3p orbital","aluminium has fewer protons","magnesium has more shells","aluminium has a full outer shell","The 3p electron is easier to remove than a 3s electron."],
["The solubility of Group 2 hydroxides generally","increases down the group","decreases down the group","remains constant","is zero","Group 2 hydroxides become more soluble down the group."],
["The solubility of Group 2 sulfates generally","decreases down the group","increases down the group","remains constant","is unrelated to ionic size","Group 2 sulfate solubility decreases down the group."],
["Transition metal complexes are often coloured because","d-orbital energy levels split and allow electronic transitions","they have no d electrons","their nuclei emit visible light","they contain only s orbitals","Absorption of visible light can promote electrons between split d levels."],
["A ligand forms a coordinate bond by","donating a lone pair to a central metal ion","accepting a proton only","donating a neutron","sharing a nucleus","Ligands donate lone pairs to form coordinate bonds."],
["The coordination number is","the number of coordinate bonds to the central metal ion","the charge on the ligand","the metal oxidation state","the number of protons","Coordination number counts donor atoms bonded to the metal centre."],
["A transition metal catalyst can be effective because","it can change oxidation state during a catalytic cycle","it is always consumed","it has no variable oxidation states","it raises activation energy","Variable oxidation states can provide alternative reaction pathways."],
["A ligand substitution reaction occurs when","one ligand is replaced by another","the metal nucleus changes","all ligands are oxidised","the complex becomes an element","A new ligand replaces an existing ligand in the coordination sphere."],
["A complex ion contains","a central metal ion bonded to ligands","only neutral atoms","a metal ion with no surrounding species","a lattice of anions only","Ligands donate electron pairs to a central metal ion."]
]],
["Organic chemistry","organic-structure-and-mechanisms",[
["A homologous series has members with","the same functional group and general formula","identical molecular formulae","identical boiling points","different functional groups in every member","Successive members differ by CH₂ and share similar chemical properties."],
["A structural isomer has","the same molecular formula but different connectivity","a different molecular formula","the same connectivity but different isotopes","the same empirical formula only","Structural isomers differ in how atoms are connected."],
["A nucleophile is","an electron-pair donor","an electron-pair acceptor","a proton donor only","always positively charged","Nucleophiles donate an electron pair to an electron-deficient centre."],
["An electrophile is","an electron-pair acceptor","an electron-pair donor","always negatively charged","a molecule with no electron deficiency","Electrophiles accept an electron pair from a nucleophile."],
["Homolytic fission produces","two radicals","two ions","one neutral molecule and one proton","two identical ions","Each atom receives one electron from the bonding pair."],
["Heterolytic fission produces","two ions","two radicals","two neutrons","two identical neutral atoms","Both bonding electrons go to one atom, forming ions."],
["An alkene undergoes addition because","its electron-rich pi bond can react with an electrophile","it contains no multiple bonds","its sigma bond is ionic","it has no electrons","The pi bond is electron-rich and can be broken as atoms add."],
["A haloalkane reacts with aqueous hydroxide by","nucleophilic substitution","electrophilic addition","free-radical substitution","condensation","Hydroxide acts as a nucleophile and replaces the halogen."],
["A primary alcohol oxidised under reflux with excess acidified dichromate forms","a carboxylic acid","a ketone","an alkene","an ether","Reflux with excess oxidising agent allows full oxidation."],
["A secondary alcohol oxidises to","a ketone","an aldehyde","a carboxylic acid directly","an alkane","Oxidation of a secondary alcohol forms a ketone."]
]],
["Organic chemistry","functional-groups-and-synthesis",[
["An ester is formed from","a carboxylic acid and an alcohol","an alkane and chlorine","an aldehyde and an alkene","an amine and a ketone only","Esterification combines a carboxylic acid and an alcohol."],
["The functional group in a carboxylic acid is","-COOH","-CHO","-OH only","-COO-","Carboxylic acids contain the carboxyl group."],
["Tollens' reagent gives a silver mirror with","an aldehyde","a ketone","an alkane","an ester","Aldehydes reduce silver(I) ions to metallic silver."],
["Bromine water is decolourised by an alkene because","bromine adds across the C=C bond","the alkene forms a precipitate","the alkene is reduced to an alcohol","bromine is neutralised","Electrophilic addition consumes bromine to form a dibromoalkane."],
["Benzene is stabilised by","delocalised pi electrons","three isolated double bonds","ionic bonding","hydrogen bonds between carbon atoms","Delocalisation spreads pi electron density around the ring."],
["Nitration of benzene uses","concentrated nitric acid and concentrated sulfuric acid","dilute hydrochloric acid and water","bromine water and UV light","sodium hydroxide and ethanol","The acid mixture generates the nitronium ion electrophile."],
["Addition polymerisation involves","opening carbon-carbon double bonds and linking monomers","loss of water from every monomer","forming peptide bonds","joining amino acids only","Alkene monomers link as their double bonds open."],
["Condensation polymerisation releases","a small molecule such as water or HCl","no by-product in every case","only oxygen","free electrons","Condensation links monomers while eliminating a small molecule."],
["A synthetic route has improved atom economy when","a greater proportion of reactant atoms enter the desired product","the percentage yield alone increases","the reaction rate decreases","more solvent is used","Atom economy measures the proportion of reactant atoms incorporated into the desired product."],
["A high percentage yield means","actual product is close to the theoretical maximum","atom economy must be high","no purification is needed","the reaction is always fast","Percentage yield compares actual and theoretical product amounts."]
]],
["Analytical chemistry","spectroscopy-and-chromatography",[
["Infrared spectroscopy identifies","functional groups from characteristic bond vibrations","molecular mass only","number of neutrons","pH","Different bonds absorb infrared radiation at characteristic wavenumbers."],
["A broad absorption around 3200–3600 cm⁻¹ commonly indicates","an O-H bond","a C=O bond","a C-H bond only","a C≡N bond","Hydrogen-bonded O-H stretching often gives a broad band in this region."],
["A strong absorption near 1700 cm⁻¹ often indicates","a carbonyl C=O bond","a C-C single bond","an O-H bond","a C-H bending vibration","Carbonyl stretching typically produces a strong IR absorption around 1700 cm⁻¹."],
["Proton NMR provides information about","different hydrogen environments","number of neutrons","reaction rate","concentration of all ions","Chemical shifts and splitting patterns reveal proton environments."],
["In proton NMR, integration indicates","the relative number of hydrogen atoms in each environment","the number of carbon atoms","molecular mass","bond angle","Peak integration is proportional to the number of contributing protons."],
["Mass spectrometry identifies ions by","mass-to-charge ratio","boiling point","pH","optical rotation","Ions are separated according to mass-to-charge ratio."],
["A molecular ion peak is formed when","a molecule loses an electron to form a positive ion","a molecule gains a neutron","a molecule loses a proton only","a molecule becomes a radical anion","Electron impact ionisation can remove an electron to form M+."],
["Thin-layer chromatography separates compounds by","different affinities for stationary and mobile phases","nuclear mass only","melting point only","electrical charge only","Components move different distances because their phase interactions differ."],
["Rf is calculated as","distance travelled by substance divided by distance travelled by solvent front","distance travelled by solvent divided by substance distance","mass divided by volume","peak area divided by time","Rf is the ratio of spot distance to solvent-front distance."],
["A pure substance generally gives","one spot in a suitable chromatography system","no spot","exactly three spots","a continuous smear in every case","A single component normally produces one spot if the method resolves it."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`PEARSON-9CH0-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Chemistry",examBoard:"Pearson Edexcel",specificationCode:"9CH0",specificationVersion:"Pearson Edexcel A-level Chemistry 9CH0",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply Pearson Edexcel A-level chemistry to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`Pearson Edexcel 9CH0: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTION_COUNT=PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS.length;
