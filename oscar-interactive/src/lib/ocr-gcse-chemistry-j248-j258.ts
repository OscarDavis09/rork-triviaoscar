import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Particles and atomic structure","particle-model-and-atoms",[
["Which state of matter has a fixed volume but no fixed shape?","liquid","solid","gas","plasma only","A liquid keeps a fixed volume but takes the shape of its container."],
["Why can a gas be compressed easily?","There is a lot of space between its particles.","Its particles cannot move.","Its particles are larger than solid particles.","Its particles are joined by strong bonds.","Gas particles are far apart, so the volume can be reduced."],
["What happens to particles when a substance is heated?","Their average kinetic energy increases.","Their mass increases.","They stop moving.","Their nuclei split.","Heating increases the average kinetic energy of particles."],
["What is the relative charge of a proton?","+1","0","−1","+2","A proton has a relative charge of +1."],
["Which subatomic particle has almost no relative mass?","electron","proton","neutron","alpha particle","An electron has a much smaller mass than a proton or neutron."],
["The atomic number of an element is the number of","protons in its nucleus","neutrons in its nucleus","protons and neutrons","electrons plus neutrons","Atomic number is defined by the number of protons."],
["Isotopes of an element have","the same number of protons but different numbers of neutrons","different numbers of protons","the same mass number in every case","different chemical symbols","Isotopes are atoms of the same element with different neutron numbers."],
["An atom has 11 protons and 12 neutrons. Its mass number is","23","11","12","1","Mass number is the total number of protons and neutrons."],
["Why is an atom electrically neutral?","It has equal numbers of protons and electrons.","It has no charged particles.","It has more neutrons than protons.","Its electrons have positive charge.","Equal positive and negative charges balance."],
["What happens to electrons when a sodium atom forms a sodium ion?","It loses one electron.","It gains one electron.","It loses one proton.","It gains one neutron.","Sodium forms Na+ by losing its outer electron."]
]],
["Periodic table and trends","elements-and-periodicity",[
["Elements in the same group of the periodic table have the same number of","electrons in their outer shell","occupied electron shells","neutrons","protons","For main-group elements, group number relates to outer-shell electron number."],
["Elements in the same period have the same number of","occupied electron shells","outer-shell electrons","neutrons","isotopes","Period number corresponds to the number of occupied electron shells."],
["Why are noble gases generally unreactive?","They have a full outer electron shell.","They have no electrons.","They are all metals.","They readily lose all their electrons.","A full outer shell gives a stable electron arrangement."],
["What happens to reactivity down Group 1?","It increases.","It decreases.","It stays exactly the same.","It becomes zero.","The outer electron is farther from the nucleus and is lost more easily down the group."],
["What happens to the reactivity of Group 7 elements down the group?","It decreases.","It increases.","It remains constant.","They become metals.","Atoms lower down the group attract an extra electron less strongly."],
["Which gas is produced when an alkali metal reacts with water?","hydrogen","oxygen","carbon dioxide","nitrogen","Group 1 metals react with water to produce hydrogen and an alkaline solution."],
["What is the trend in boiling points down Group 0?","They generally increase.","They generally decrease.","They are all identical.","They are all zero.","Larger noble-gas atoms have stronger London dispersion forces."],
["Which statement describes a transition metal?","It often forms coloured compounds and can act as a catalyst.","It always has one outer electron.","It is a noble gas.","It reacts violently with cold water in every case.","Transition metals commonly form coloured compounds and have catalytic properties."],
["Why did Mendeleev leave gaps in his periodic table?","He predicted undiscovered elements would fit the gaps.","He did not know any metals.","He arranged elements by density only.","He believed elements could not be discovered.","Mendeleev used patterns in properties to predict missing elements."],
["What is the symbol for potassium?","K","P","Pt","Po","Potassium has the chemical symbol K."]
]],
["Bonding and materials","ionic-covalent-metallic-bonding",[
["Ionic bonding involves","electrostatic attraction between oppositely charged ions","sharing pairs of electrons between atoms","attraction between neutral molecules only","electrons moving freely through a metal","Ionic compounds contain oppositely charged ions held by electrostatic attraction."],
["A sodium atom forms Na+ by","losing one electron","gaining one electron","losing one proton","gaining one neutron","A sodium atom loses its single outer-shell electron."],
["A chloride ion has a charge of","−1","+1","−2","0","A chlorine atom gains one electron to form Cl−."],
["Covalent bonding involves","a shared pair of electrons","transfer of protons","sharing neutrons","attraction between metal ions and delocalised electrons only","Covalent bonds form when atoms share pairs of electrons."],
["Why do simple molecular substances often have low boiling points?","There are weak intermolecular forces between molecules.","Covalent bonds inside molecules are weak.","They contain no electrons.","They are all ionic.","Boiling usually overcomes intermolecular forces, not covalent bonds within molecules."],
["Why does graphite conduct electricity?","It has delocalised electrons that can move through its layers.","It contains mobile positive ions.","All its covalent bonds are broken.","It is made of metal atoms.","Each carbon atom contributes an electron that is delocalised within the layers."],
["Why is diamond very hard?","Each carbon atom is covalently bonded to four others in a giant structure.","It contains layers that slide easily.","It has weak intermolecular forces.","It contains mobile ions.","A strong three-dimensional covalent network makes diamond hard."],
["Metallic bonding is the attraction between","positive metal ions and delocalised electrons","negative ions and shared proton pairs","neutral atoms and water molecules","molecules held by hydrogen bonds","Metallic structures contain positive ions in a sea of delocalised electrons."],
["Why can metals conduct electricity?","Delocalised electrons can move through the structure.","Their atoms move from one end to the other.","Their protons flow through the lattice.","They contain dissolved salts.","Mobile delocalised electrons carry charge through metals."],
["Why are many ionic compounds brittle?","Shifting layers can bring like charges together, causing repulsion.","Their ions are not charged.","They contain freely moving electrons.","Their bonds are weak covalent bonds.","When ionic layers shift, like charges can align and repel strongly."]
]],
["Chemical reactions and equations","conservation-and-reaction-types",[
["What does a balanced chemical equation show?","The same number of each type of atom on both sides.","The same number of molecules on both sides in every case.","That all reactants have equal masses.","That energy is not transferred.","Atoms are conserved in chemical reactions, so each element balances."],
["What is the formula of water?","H2O","HO2","H2O2","OH","Water contains two hydrogen atoms for each oxygen atom."],
["What is the formula of carbon dioxide?","CO2","CO","C2O","C2O2","One carbon atom combines with two oxygen atoms in carbon dioxide."],
["In a chemical reaction, atoms are","rearranged to form new substances","created from energy","destroyed completely","changed into different elements by ordinary chemical bonds","Chemical reactions rearrange atoms; they do not create or destroy them."],
["Which reaction is an example of oxidation?","magnesium reacting with oxygen to form magnesium oxide","ice melting","salt dissolving in water","water evaporating","Magnesium gains oxygen, so it is oxidised."],
["An acid reacting with a metal usually produces","a salt and hydrogen","a salt and oxygen","water and carbon dioxide","an alkali and nitrogen","Acids react with many metals to form a salt and hydrogen gas."],
["An acid reacting with a carbonate produces","a salt, water and carbon dioxide","a salt and hydrogen only","water and oxygen","an alkali and ammonia","Acid-carbonate reactions release carbon dioxide."],
["What is neutralisation?","An acid reacts with a base to form a salt and water.","A metal reacts with oxygen.","A salt dissolves in water.","A catalyst increases reaction rate.","Neutralisation removes acidic and basic properties by forming water and a salt."],
["What is the pH of a neutral solution at room temperature?","7","0","1","14","At room temperature, a neutral solution has pH 7."],
["Which ion is responsible for acidic solutions?","hydrogen ions, H+","hydroxide ions, OH−","chloride ions, Cl−","sodium ions, Na+","Acids release hydrogen ions in aqueous solution."]
]],
["Acids, salts and electrolysis","salts-and-electrochemical-processes",[
["Which acid forms sulfate salts?","sulfuric acid","hydrochloric acid","nitric acid","ethanoic acid","Sulfuric acid forms sulfate salts."],
["Which acid forms nitrate salts?","nitric acid","sulfuric acid","hydrochloric acid","carbonic acid","Nitric acid forms nitrate salts."],
["Which acid forms chloride salts?","hydrochloric acid","nitric acid","sulfuric acid","ethanoic acid","Hydrochloric acid forms chloride salts."],
["What is electrolysis?","The decomposition of an ionic substance using electricity.","The separation of liquids by boiling point.","The breaking of covalent bonds by filtration.","The production of electricity from combustion only.","Electrolysis uses electrical energy to drive a chemical change."],
["During electrolysis, positive ions move towards the","cathode","anode","power supply switch","salt bridge only","Positive ions are attracted to the negative cathode."],
["During electrolysis, negative ions move towards the","anode","cathode","positive terminal of the voltmeter","electrolyte surface only","Negative ions are attracted to the positive anode."],
["At the cathode, positive metal ions are usually","reduced by gaining electrons","oxidised by losing electrons","converted into neutrons","unchanged in every electrolysis","Reduction involves gain of electrons at the cathode."],
["Why must an electrolyte contain mobile ions?","The ions carry charge through the liquid or molten substance.","The ions prevent current flowing.","The ions form a metal wire.","The ions remove the electrodes.","Mobile ions allow electrical charge to pass through an electrolyte."],
["What is produced at the cathode when molten lead bromide is electrolysed?","lead","bromine","hydrogen","oxygen","Lead ions gain electrons to form lead metal."],
["What is the purpose of electroplating?","To coat an object with a thin layer of another metal.","To turn a metal into a gas.","To remove all electrons from an object.","To separate isotopes.","Electroplating deposits a metal coating using electrolysis."]
]],
["Rates, energetics and equilibrium","reaction-rates-and-energy",[
["Increasing temperature usually increases reaction rate because","particles have more kinetic energy and more successful collisions occur","particles become larger","the activation energy always becomes zero","the reactants disappear","A greater proportion of particles have energy at least equal to the activation energy."],
["A catalyst increases reaction rate by","providing an alternative pathway with lower activation energy","increasing the mass of reactants","being used up to form products","raising the temperature automatically","Catalysts lower activation energy and are not used up overall."],
["Increasing concentration usually increases reaction rate because","there are more reactant particles per unit volume","particles stop colliding","activation energy increases","the reaction becomes endothermic","A higher concentration increases collision frequency."],
["Powdered calcium carbonate reacts faster than the same mass of large chips because it has","a greater surface area","a lower density in every case","a higher melting point","fewer exposed particles","A larger surface area allows more frequent collisions with the acid."],
["An exothermic reaction","transfers energy to the surroundings","takes in energy from the surroundings","has no energy change","always requires light","Exothermic reactions release energy to the surroundings."],
["An endothermic reaction","takes in energy from the surroundings","releases energy to the surroundings","cannot occur at room temperature","always produces a flame","Endothermic reactions absorb energy from their surroundings."],
["Activation energy is","the minimum energy particles need for a successful reaction","the total energy stored in products","the energy released by every collision","the temperature at which a reaction stops","Only collisions with enough energy to overcome the activation barrier can react."],
["Dynamic equilibrium is reached in a closed system when","forward and reverse reaction rates are equal","both reactions stop","all reactants are used up","the temperature must be zero","At dynamic equilibrium both reactions continue at equal rates."],
["Increasing pressure favours the side of a gaseous equilibrium with","fewer gas molecules","more gas molecules","more solid particles","more catalyst","Higher pressure shifts equilibrium towards the side with fewer gas molecules."],
["A reversible reaction is represented by","⇌","→ only","=","+ only","The double arrow indicates that the reaction can proceed in both directions."]
]],
["Metals and extraction","reactivity-and-metal-extraction",[
["A more reactive metal can displace","a less reactive metal from its compound","a more reactive metal from its compound","any non-metal from water","all noble gases from air","A more reactive metal can reduce the ions of a less reactive metal."],
["Why is aluminium extracted by electrolysis rather than carbon reduction?","Aluminium is more reactive than carbon.","Aluminium is less reactive than gold.","Aluminium is a noble gas.","Aluminium has no ions.","Carbon cannot reduce aluminium oxide because aluminium is more reactive than carbon."],
["What is the main purpose of adding cryolite during aluminium extraction?","It lowers the melting point of the electrolyte.","It increases the melting point of aluminium.","It removes all carbon dioxide.","It acts as the source of aluminium ions.","Cryolite reduces the operating temperature and energy demand."],
["Rusting of iron requires","oxygen and water","nitrogen and carbon dioxide only","hydrogen and chlorine","salt but no oxygen or water","Iron rusts when both oxygen and water are present."],
["Which method protects iron by coating it with zinc?","galvanising","distillation","electrolysis of water","crystallisation","Zinc coating acts as a barrier and provides sacrificial protection."],
["Why is recycling metals often beneficial?","It reduces the need for mining and energy-intensive extraction.","It always makes metals stronger.","It creates unlimited raw materials.","It removes the need to sort waste.","Recycling can conserve finite ores and reduce energy use and emissions."],
["A metal below carbon in the reactivity series can often be extracted by","reduction with carbon","electrolysis of its molten oxide only","simple filtration","fractional distillation","Carbon can remove oxygen from oxides of less reactive metals."],
["What is an ore?","A rock containing enough metal compound for extraction to be worthwhile.","A pure metal found in every rock.","A synthetic polymer.","A gas mixture used in electrolysis.","Ores contain metal compounds at concentrations that make extraction economic."],
["Why is corrosion a problem for structures?","It weakens materials and can cause failure.","It increases the strength of every metal.","It prevents all chemical reactions.","It converts iron into aluminium.","Corrosion damages metals and can reduce structural integrity."],
["Sacrificial protection works because","a more reactive metal corrodes in preference to iron","iron becomes more reactive than zinc","oxygen is permanently removed from air","the metal coating stops all electron transfer","The more reactive metal oxidises first and protects the iron."]
]],
["Organic chemistry and fuels","hydrocarbons-and-polymers",[
["A hydrocarbon contains only","carbon and hydrogen","carbon and oxygen","hydrogen and nitrogen","carbon and chlorine","Hydrocarbons are compounds made only from carbon and hydrogen."],
["Which formula represents methane?","CH4","C2H6","C2H4","CO2","Methane contains one carbon atom bonded to four hydrogen atoms."],
["A saturated hydrocarbon contains","only single carbon-carbon bonds","at least one carbon-carbon double bond","a triple bond in every molecule","oxygen atoms in its chain","Alkanes are saturated because they contain only carbon-carbon single bonds."],
["What is the general formula of alkanes?","CnH2n+2","CnH2n","CnH2n−2","CnHn","Acyclic alkanes have the general formula CnH2n+2."],
["Complete combustion of a hydrocarbon produces","carbon dioxide and water","carbon monoxide and hydrogen only","carbon and oxygen","methane and nitrogen","With sufficient oxygen, carbon and hydrogen are fully oxidised to carbon dioxide and water."],
["Incomplete combustion can produce","carbon monoxide","only carbon dioxide","pure oxygen","sodium chloride","Limited oxygen can lead to carbon monoxide, which is toxic."],
["Crude oil is separated into fractions by","fractional distillation","filtration","electrolysis","chromatography only","Fractions separate because hydrocarbons have different boiling points."],
["Cracking breaks long-chain hydrocarbons into","shorter alkanes and alkenes","only water and carbon dioxide","metals and salts","amino acids","Cracking produces smaller, more useful hydrocarbons, including alkenes."],
["An alkene contains","at least one carbon-carbon double bond","only carbon-carbon single bonds","an ionic bond","a metal lattice","The carbon-carbon double bond is the defining feature of alkenes."],
["Addition polymerisation involves","joining many alkene monomers by opening their double bonds","joining amino acids by peptide bonds","breaking polymers into monomers using oxygen","forming ionic crystals","Alkene double bonds open and link monomers into a polymer chain."]
]],
["Earth systems, analysis and practical skills","environment-and-investigation",[
["Which gas is a major contributor to the enhanced greenhouse effect?","carbon dioxide","argon","helium","neon","Carbon dioxide absorbs outgoing infrared radiation and contributes to warming."],
["Which process removes carbon dioxide from the atmosphere?","photosynthesis","combustion","respiration","deforestation","Photosynthesis uses carbon dioxide to make organic molecules."],
["Potable water is water that","is safe to drink","is pure water with no dissolved substances","contains no dissolved gases","is always distilled","Potable water is sufficiently safe for human consumption."],
["Which method can separate an insoluble solid from a liquid?","filtration","fractional distillation","chromatography","electrolysis","Filtration traps insoluble solid particles while liquid passes through."],
["What does chromatography help to separate?","soluble substances in a mixture","large metal objects","insoluble rocks from water only","isotopes by mass","Different substances travel at different rates through the stationary phase."],
["A pure substance has","a fixed melting point","a range of melting points","no boiling point","a different chemical formula in every sample","A pure substance changes state at a characteristic temperature at a given pressure."],
["In a chemical test, hydrogen gas is identified by","a squeaky pop with a lit splint","turning limewater milky","relighting a glowing splint","bleaching damp litmus paper","Hydrogen burns with a characteristic squeaky pop."],
["Carbon dioxide is identified because it","turns limewater cloudy","relights a glowing splint","makes a squeaky pop","turns blue cobalt chloride paper pink","Carbon dioxide reacts with limewater to form insoluble calcium carbonate."],
["Why should a practical investigation repeat measurements?","To improve reliability and identify anomalous results.","To guarantee the expected result.","To change the independent variable each time.","To remove the need for controls.","Repeats help assess consistency and reveal unusual measurements."],
["A fair test changes","one independent variable while controlling other relevant factors","all variables at once","only the measured result","no variables","Changing one factor at a time helps identify its effect."]
]],
["Quantitative chemistry","formulae-and-amounts",[
["Relative formula mass is calculated by","adding the relative atomic masses of all atoms in the formula","multiplying the atomic numbers","subtracting the number of neutrons","dividing the formula by its charge","Relative formula mass is the sum of the relative atomic masses in a formula unit."],
["The relative formula mass of CO2 is","44","28","32","12","Carbon contributes 12 and two oxygen atoms contribute 32, giving 44."],
["The number of moles in a sample is calculated using","mass divided by relative formula mass","mass multiplied by relative formula mass","volume divided by mass","relative formula mass divided by concentration","Amount in moles equals mass divided by molar mass."],
["What is the mass of 2 moles of water if Mr = 18?","36 g","9 g","18 g","20 g","Mass equals amount in moles multiplied by molar mass."],
["The empirical formula shows","the simplest whole-number ratio of atoms","the actual number of atoms in one molecule","the structure of every bond","the mass of one mole","Empirical formula gives the simplest whole-number atom ratio."],
["A solution contains 5 g of solute in 0.5 dm3. Its concentration is","10 g dm−3","2.5 g dm−3","0.1 g dm−3","5.5 g dm−3","Concentration is mass divided by volume: 5 ÷ 0.5 = 10."],
["How many dm3 are in 250 cm3?","0.25 dm3","2.5 dm3","25 dm3","2500 dm3","Divide cubic centimetres by 1000 to convert to cubic decimetres."],
["Percentage yield is calculated by","actual yield divided by theoretical yield, multiplied by 100","theoretical yield divided by actual yield","actual yield plus theoretical yield","mass of reactants divided by time","Percentage yield compares the actual product with the theoretical maximum."],
["Atom economy measures","the proportion of reactant atoms incorporated into the desired product","the speed of a reaction","the percentage of product lost during filtration","the mass of a catalyst","Atom economy compares desired-product Mr with the total Mr of products."],
["Why must a chemical equation be balanced?","To obey conservation of atoms and mass.","To make the products heavier.","To ensure all reactions release heat.","To make the coefficients equal.","A balanced equation has the same number of each atom on both sides."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-GCSE-CHEMISTRY-${String(i+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Chemistry",examBoard:"OCR",specificationCode:"J248/J258",specificationVersion:"OCR GCSE Chemistry A (Gateway) J248 and Chemistry B (Twenty First Century Science) J258, specifications v3.6 (2024)",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply OCR GCSE chemistry knowledge to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`OCR J248/J258: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const OCR_GCSE_CHEMISTRY_J248_J258_QUESTION_COUNT=OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS.length;
