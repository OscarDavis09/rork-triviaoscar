import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Chemical principles","atomic-structure-and-amounts",[
["The atomic number of an element is equal to its number of","protons","neutrons","nucleons","electron shells","Atomic number is defined by the number of protons in the nucleus."],
["Two isotopes of the same element have different numbers of","neutrons","protons","electrons in neutral atoms","outer shells","Isotopes share proton number but differ in neutron number."],
["Relative atomic mass is calculated using","the weighted mean of isotopic masses","the mass of the most abundant isotope only","the total number of protons","the mass of one atom in grams","Relative atomic mass takes account of the relative abundance of each isotope."],
["One mole contains approximately","6.02 × 10²³ particles","6.02 × 10²³ grams","one particle per atom","the same mass for all substances","The Avogadro constant gives the number of entities in one mole."],
["The empirical formula gives","the simplest whole-number ratio of atoms","the exact molecular arrangement","the total number of atoms in a sample","the relative molecular mass","An empirical formula represents the simplest integer ratio."],
["The first ionisation energy is the energy needed to","remove one electron from each atom in one mole of gaseous atoms","remove all electrons from one mole of solid atoms","add one electron to a gaseous atom","break one mole of covalent bonds","The definition specifies gaseous atoms and removal of one electron per atom."],
["A large jump between successive ionisation energies suggests","an electron is being removed from an inner shell","the atom has gained a proton","the nucleus has become unstable","the atom has become an isotope","Inner-shell electrons are closer to the nucleus and require much more energy to remove."],
["The electron configuration of a neutral magnesium atom is","1s² 2s² 2p⁶ 3s²","1s² 2s² 2p⁶ 3s¹","1s² 2s² 2p⁵ 3s³","1s² 2s² 2p⁶ 3p²","Magnesium has twelve electrons, with two in the 3s subshell."],
["The mass-to-charge ratio of an ion is used in","mass spectrometry","infrared spectroscopy only","titration","calorimetry","Mass spectrometers separate ions according to their mass-to-charge ratio."],
["A molecular ion peak can be used to determine","the relative molecular mass","the pH of a solution","the rate constant","the oxidation state of every atom","The molecular ion corresponds to the molecule with an electron removed."]
]],
["Chemical principles","bonding-and-structure",[
["An ionic bond is the electrostatic attraction between","oppositely charged ions","two shared electron pairs","temporary dipoles","neutral molecules","Ionic bonding is electrostatic attraction between oppositely charged ions."],
["A covalent bond is formed by","a shared pair of electrons","transfer of a proton","sharing a neutron","complete transfer of a nucleus","The shared electron pair is attracted to both bonded nuclei."],
["A coordinate bond forms when","one atom donates both electrons in the shared pair","each atom donates one proton","two ions exchange neutrons","a molecule loses an electron","A dative covalent bond has both bonding electrons supplied by one atom."],
["The shape of ammonia is trigonal pyramidal because","nitrogen has three bonding pairs and one lone pair","nitrogen has four bonding pairs","it contains two lone pairs and two bonds","the molecule is linear","The lone pair repels bonding pairs more strongly, producing a pyramidal shape."],
["The bond angle in water is smaller than tetrahedral because","two lone pairs repel bonding pairs","oxygen has no lone pairs","hydrogen bonds are the only forces","the molecule is linear","Two lone pairs compress the H-O-H bond angle."],
["Graphite conducts electricity because","each carbon has a delocalised electron","it contains mobile positive ions","all carbon-carbon bonds are metallic","it has a liquid structure","Each carbon forms three covalent bonds, leaving one delocalised electron."],
["Diamond is hard because","each carbon is covalently bonded to four others in a giant network","it contains weak intermolecular attractions","its atoms move freely","it has layers that slide over each other","Strong covalent bonds extend throughout the three-dimensional lattice."],
["A permanent dipole exists in a molecule when","bond dipoles do not cancel due to molecular shape","all bonds are non-polar","the molecule contains ions only","electrons are shared equally in every bond","Molecular polarity depends on bond polarity and the geometry of the molecule."],
["Hydrogen bonding is strongest when hydrogen is bonded to","nitrogen, oxygen or fluorine","carbon or silicon","any metal","sulfur only","N-H, O-H and F-H bonds are sufficiently polar to form hydrogen bonds."],
["London forces arise from","temporary dipoles inducing dipoles in nearby particles","permanent ionic charges only","complete electron transfer","covalent bonds breaking","Fluctuations in electron distribution produce instantaneous and induced dipoles."]
]],
["Chemical principles","energetics-and-kinetics",[
["An exothermic reaction has","a negative enthalpy change","a positive enthalpy change","zero energy transfer","a negative activation energy","Heat is released to the surroundings, so ΔH is negative."],
["The standard enthalpy of formation is the enthalpy change when","one mole of a compound forms from its elements in standard states","one mole of a substance burns","one mole of ions dissolves","one mole of bonds is broken","Formation produces exactly one mole of compound from its elements."],
["Hess's law works because","enthalpy change is independent of the route taken","activation energy is always constant","all reactions are reversible","temperature never changes","Enthalpy is a state function and depends only on initial and final states."],
["Mean bond enthalpy calculations use","energy to break bonds minus energy released forming bonds","energy released forming bonds minus energy to break bonds","the sum of all bond lengths","the rate of bond formation","Breaking bonds is endothermic and forming bonds is exothermic."],
["A catalyst increases reaction rate by","providing an alternative route with lower activation energy","increasing the enthalpy change","changing the equilibrium constant","increasing the amount of product at equilibrium","Catalysts lower activation energy without changing the overall enthalpy change."],
["Increasing temperature increases rate because","more particles have energy at least equal to activation energy","the activation energy becomes zero","all collisions become successful","the concentration always doubles","A larger fraction of particles can overcome the activation energy barrier."],
["The rate equation rate = k[A][B]² has an overall order of","three","two","one","four","Overall order is the sum of the exponents, one plus two."],
["A zero-order reaction with respect to A has a rate that","is independent of [A]","is proportional to [A]","is proportional to [A]²","is inversely proportional to [A]","Zero order means changing [A] does not affect the rate under those conditions."],
["A dynamic equilibrium requires","a closed system with equal forward and reverse rates","equal concentrations of reactants and products","the reaction to stop","all reactants to be consumed","At dynamic equilibrium, opposing reactions continue at equal rates."],
["For an exothermic forward reaction, raising temperature shifts equilibrium","towards the reactants","towards the products","in no direction","towards the side with more solids only","Increasing temperature favours the endothermic reverse reaction."]
]],
["Chemical principles","redox-and-electrochemistry",[
["Oxidation is","loss of electrons","gain of electrons","gain of neutrons","loss of protons","Oxidation is electron loss and reduction is electron gain."],
["A reducing agent","donates electrons and is oxidised","accepts electrons and is reduced","does not change oxidation state","must contain hydrogen","A reducing agent supplies electrons to another species."],
["The oxidation state of manganese in MnO₄⁻ is"," +7","+4","+2","−1","Four oxygen atoms contribute −8, so manganese must be +7 for an overall charge of −1."],
["A standard electrode potential is measured relative to","the standard hydrogen electrode","a copper electrode in any solution","a sodium electrode","the most reactive metal","The standard hydrogen electrode is assigned a potential of zero volts."],
["A positive standard cell potential indicates","a feasible cell reaction under standard conditions","the reaction must be endothermic","the reaction has zero entropy change","no electron transfer occurs","A positive E°cell indicates a thermodynamically feasible reaction."],
["In an electrochemical cell, reduction occurs at the","cathode","anode","salt bridge","external wire","The cathode is the electrode at which reduction takes place."],
["A salt bridge is used to","allow ion movement and maintain electrical neutrality","carry electrons between electrodes","increase the cell temperature","prevent all ion movement","Ions in the salt bridge complete the circuit and prevent charge build-up."],
["A disproportionation reaction involves","the same element being oxidised and reduced","two elements exchanging protons","a neutralisation reaction","a catalyst being consumed","One element in a species undergoes oxidation and reduction simultaneously."],
["Electrolysis of molten lead bromide produces","lead at the cathode and bromine at the anode","bromine at the cathode and lead at the anode","hydrogen and oxygen","lead oxide and bromine","Pb²⁺ is reduced at the cathode; bromide ions are oxidised at the anode."],
["The Faraday constant is the charge carried by","one mole of electrons","one electron","one mole of protons","one mole of ions of any charge","The Faraday constant is approximately 96 500 coulombs per mole of electrons."]
]],
["Inorganic chemistry","periodicity-and-group-2",[
["Across Period 3, first ionisation energy generally increases because","nuclear charge increases while shielding is similar","atomic radius increases greatly","the number of protons decreases","outer electrons enter a new shell each time","Increasing nuclear charge strengthens attraction to outer electrons."],
["The first ionisation energy of sulfur is lower than phosphorus partly because","paired electrons in a p orbital repel each other","sulfur has fewer protons","phosphorus has more electron shells","sulfur has no p electrons","Pairing in one p orbital increases electron-electron repulsion."],
["The oxides of Period 3 become more acidic across the period because","metallic character decreases and covalent character increases","all elements become more metallic","ionic character increases throughout","oxygen changes its oxidation state","Non-metal oxides tend to be acidic, while many metal oxides are basic."],
["The solubility of Group 2 hydroxides generally","increases down the group","decreases down the group","remains constant","is zero","Group 2 hydroxides become more soluble down the group."],
["The solubility of Group 2 sulfates generally","decreases down the group","increases down the group","remains constant","is unrelated to ionic size","Group 2 sulfates become less soluble down the group."],
["A Group 2 metal reacts with water to form","a hydroxide and hydrogen","an oxide and oxygen","a carbonate and carbon dioxide","a chloride and hydrogen","The general reaction produces M(OH)₂ and H₂."],
["The thermal stability of Group 2 carbonates increases down the group because","larger cations have lower polarising power","larger cations distort carbonate ions more strongly","the carbonate ion becomes smaller","the metals become more electronegative","Larger cations polarise the carbonate ion less, increasing thermal stability."],
["Barium sulfate is suitable as a contrast medium because it","is very insoluble in water","is highly soluble","releases toxic barium ions readily","is a strong acid","Low solubility limits the release and absorption of barium ions."],
["A flame test colour is produced when","excited electrons emit photons as they return to lower energy levels","nuclei emit alpha particles","ions gain neutrons","molecules undergo neutralisation","Electron transitions emit photons of characteristic energies."],
["Group 2 reactivity increases down the group because","outer electrons are further from the nucleus and more shielded","atomic radius decreases","nuclear charge falls","the atoms gain fewer electron shells","The outer electrons are less strongly attracted and are lost more readily."]
]],
["Inorganic chemistry","halogens-and-transition-elements",[
["The oxidising power of halogens decreases down Group 7 because","atoms become larger and attract an incoming electron less strongly","atomic radius decreases","shielding decreases","nuclear charge becomes zero","Increased size and shielding reduce attraction for an additional electron."],
["Chlorine displaces bromide ions because","chlorine is a stronger oxidising agent than bromine","bromine is more reactive","chloride ions are stronger oxidising agents","chlorine loses electrons more readily","Chlorine gains electrons and oxidises bromide ions to bromine."],
["Silver chloride forms a precipitate that is","white","cream","yellow","green","Silver chloride is a white precipitate."],
["A silver bromide precipitate is","cream","white","yellow","black","Silver bromide is cream in colour."],
["Transition metal complexes are often coloured because","d-orbital energy levels split and allow electronic transitions","they have no d electrons","their nuclei emit visible light","they contain only s orbitals","Absorption of visible light can promote d electrons between split energy levels."],
["A ligand forms a coordinate bond by","donating a lone pair to a central metal ion","accepting a proton from water","donating a neutron","sharing a nucleus","Ligands donate a lone pair to form a coordinate bond with the metal centre."],
["The coordination number of a complex ion is","the number of coordinate bonds to the central metal ion","the charge on the ligand","the oxidation state of the metal","the number of protons in the metal","Coordination number counts the number of donor atoms bonded to the metal."],
["A transition metal catalyst may be effective because","it can change oxidation state during a catalytic cycle","it is always consumed","it has no variable oxidation states","it raises activation energy","Variable oxidation states can allow alternative reaction pathways."],
["The complex [Ag(NH₃)₂]⁺ has a coordination number of","2","1","4","6","Two ammonia ligands each donate one lone pair to silver."],
["A ligand substitution reaction occurs when","one ligand is replaced by another in a complex","the metal nucleus changes","all ligands are oxidised","the complex becomes an element","A new ligand replaces an existing ligand in the coordination sphere."]
]],
["Organic chemistry","organic-structure-and-reactions",[
["A homologous series is a family of compounds with","the same functional group and general formula","the same molecular formula","identical physical properties","different functional groups in every member","Members have similar chemical properties and successive members differ by CH₂."],
["A structural isomer has","the same molecular formula but different connectivity","a different molecular formula and identical connectivity","the same structure but different colour","the same empirical formula only","Structural isomers differ in how atoms are connected."],
["A nucleophile is a species that","donates an electron pair","accepts an electron pair","donates a proton only","must be positively charged","Nucleophiles are electron-pair donors."],
["An electrophile is a species that","accepts an electron pair","donates an electron pair","always has a negative charge","must contain a halogen","Electrophiles accept an electron pair from a nucleophile."],
["Homolytic bond fission produces","two radicals","two ions","one molecule and one proton","two neutral molecules with complete shells","Each atom receives one electron from the shared pair."],
["Heterolytic bond fission produces","two ions","two radicals","two neutrons","two identical neutral atoms","Both bonding electrons go to one atom, creating ions."],
["An alkene undergoes electrophilic addition because","its electron-rich pi bond attracts electrophiles","it has no multiple bonds","its sigma bonds are highly polar","it contains a lone pair on every carbon","The pi bond is electron-rich and reacts with electrophiles."],
["A haloalkane reacts with aqueous hydroxide ions by","nucleophilic substitution","electrophilic addition","free-radical substitution","condensation","Hydroxide acts as a nucleophile and replaces the halogen."],
["A primary alcohol oxidised under reflux with excess acidified dichromate forms","a carboxylic acid","a ketone","an alkene","an ether","Reflux with excess oxidising agent allows full oxidation of a primary alcohol."],
["A secondary alcohol oxidises to","a ketone","an aldehyde","a carboxylic acid directly","an alkane","Oxidation of a secondary alcohol forms a ketone."]
]],
["Organic chemistry","functional-groups-and-synthesis",[
["An ester is formed by reaction between","a carboxylic acid and an alcohol","an alkane and chlorine","an aldehyde and an alkene","an amine and a ketone only","Esterification joins a carboxylic acid and an alcohol."],
["The functional group in an aldehyde is","-CHO","-COOH","-OH","-COO-","Aldehydes contain a terminal carbonyl group bonded to hydrogen."],
["Tollens' reagent gives a silver mirror with","an aldehyde","a ketone","an alkane","an ester","Aldehydes reduce silver(I) ions to metallic silver."],
["Bromine water is decolourised by an alkene because","bromine adds across the C=C bond","the alkene forms a precipitate","the alkene is reduced to an alcohol","bromine is neutralised by water","Electrophilic addition consumes bromine and forms a dibromoalkane."],
["The benzene ring is stabilised by","delocalised pi electrons","three isolated double bonds","ionic bonding","hydrogen bonding between carbon atoms","Delocalisation spreads the pi electron density around the ring."],
["Nitration of benzene uses","concentrated nitric acid and concentrated sulfuric acid","dilute hydrochloric acid and water","bromine water and UV light","sodium hydroxide and ethanol","The acid mixture generates the nitronium ion electrophile."],
["Addition polymerisation involves","opening carbon-carbon double bonds and linking monomers","loss of water from every monomer","formation of peptide bonds","joining amino acids only","Alkene monomers add together as their double bonds open."],
["Condensation polymerisation produces","a small molecule such as water or HCl as monomers link","no by-product in any case","only carbon dioxide","free electrons","Condensation links monomers while eliminating a small molecule."],
["Atom economy measures","the proportion of reactant atoms incorporated into the desired product","the percentage yield only","the reaction rate","the cost of the product","Atom economy compares the formula mass of desired product with total reactant formula masses."],
["A high percentage yield means","the actual product amount is close to the theoretical maximum","the reaction has high atom economy necessarily","no purification is needed","the reaction is always fast","Percentage yield compares actual yield with theoretical yield."]
]],
["Analytical chemistry","spectroscopy-and-analysis",[
["Infrared spectroscopy is used to identify","functional groups from characteristic bond vibrations","the exact molecular mass only","the number of neutrons","the pH of a solution","Different bonds absorb infrared radiation at characteristic wavenumbers."],
["A broad absorption around 3200–3600 cm⁻¹ is commonly associated with","an O-H bond","a C=O bond","a C-H bond only","a C≡N bond","Hydrogen-bonded O-H stretching often gives a broad absorption in this region."],
["A strong absorption near 1700 cm⁻¹ often indicates","a carbonyl C=O bond","a C-C single bond","an O-H bond","a C-H bending vibration","Carbonyl stretching typically produces a strong IR absorption around 1700 cm⁻¹."],
["Proton NMR spectroscopy provides information about","different hydrogen environments in a molecule","the number of neutrons in a nucleus","the rate of a reaction","the concentration of all ions","Chemical shifts and splitting patterns reveal distinct proton environments."],
["In proton NMR, integration indicates","the relative number of hydrogen atoms in each environment","the number of carbon atoms","the molecular mass","the bond angle","Peak integration is proportional to the number of protons contributing to a signal."],
["Mass spectrometry can identify fragments by","their mass-to-charge ratios","their boiling points","their pH values","their optical rotations","Fragment ions are separated according to mass-to-charge ratio."],
["A molecular ion peak is produced when","a molecule loses one electron to form a positive ion","a molecule gains a neutron","a molecule loses a proton only","a molecule becomes a radical anion","Electron impact ionisation can remove an electron to form M+."],
["Thin-layer chromatography separates substances based on","different affinities for stationary and mobile phases","different nuclear masses only","different melting points only","different electrical charges only","Components move different distances due to differing interactions with both phases."],
["The Rf value is calculated as","distance travelled by substance divided by distance travelled by solvent front","distance travelled by solvent divided by distance travelled by substance","mass divided by volume","peak area divided by retention time","Rf is the ratio of spot distance to solvent-front distance."],
["A pure substance in chromatography usually produces","one spot under a suitable solvent system","no spot","exactly three spots","a continuous smear in every case","A single component generally gives one spot if the method resolves it."]
]]
] as const;
for(const row of [
 ["A primary amine contains","a nitrogen atom bonded to one carbon group and two hydrogen atoms","a carbonyl group bonded to oxygen","a nitrogen atom bonded to three carbon groups only","a carboxyl group","A primary amine has the general structure RNH₂."],
 ["Amines behave as bases because","the nitrogen lone pair can accept a proton","the nitrogen atom releases a proton easily","they contain a carbonyl group","they are always negatively charged","The lone pair on nitrogen can accept H+ to form an ammonium ion."],
 ["An amide contains","a carbonyl group bonded to nitrogen","a hydroxyl group bonded to carbon","a carbon-carbon double bond","a carboxylate ion only","Amides contain the -CONH- functional group or a related substituted form."],
 ["An acyl chloride reacts with water to form","a carboxylic acid and hydrogen chloride","an alcohol and oxygen","an alkane and chlorine","an aldehyde and hydrogen","Hydrolysis of an acyl chloride produces a carboxylic acid and HCl."],
 ["An acyl chloride reacts with an alcohol to form","an ester and hydrogen chloride","a ketone and water","an alkene and hydrogen","an amine and oxygen","Alcohols undergo nucleophilic addition-elimination with acyl chlorides to form esters."],
 ["An acyl chloride reacts with ammonia to form","an amide and hydrogen chloride","an ester and water","a carboxylic acid and oxygen","an alkane and nitrogen","Ammonia acts as a nucleophile and produces an amide."],
 ["The product of reducing a nitrile is","a primary amine","a carboxylic acid","an ester","an alkene","Reduction of a nitrile converts the C≡N group into a primary amine."],
 ["A primary alcohol can be dehydrated to form","an alkene","a carboxylic acid","an amide","an aldehyde only","Elimination of water from an alcohol can produce a carbon-carbon double bond."],
 ["Amino acids can act as both acids and bases because they contain","an amino group and a carboxyl group","two carbonyl groups","only a hydroxyl group","a halogen and an alkene","Amino acids contain acidic carboxyl and basic amino functional groups."],
 ["A zwitterion has","both a positive and a negative formal charge but an overall neutral charge","only a positive charge","only a negative charge","no charged groups","Proton transfer within an amino acid can form NH₃⁺ and COO⁻ groups."]
])add("Organic chemistry","amines-amides-and-acyl-chemistry",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`WJEC-1410QS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Chemistry",examBoard:"WJEC",specificationCode:"1410QS",specificationVersion:"WJEC A-level Chemistry 1410QS",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply WJEC A-level chemistry to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`WJEC 1410QS: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTION_COUNT=WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS.length;
