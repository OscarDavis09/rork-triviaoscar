import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const atomic=[
 ["an isotope","atoms of the same element with the same number of protons but different numbers of neutrons","atoms with different numbers of protons but the same number of electrons","atoms with identical mass and proton numbers","ions that have gained or lost the same number of electrons"],
 ["the atomic number","the number of protons in the nucleus","the total number of protons and neutrons","the number of electron shells","the number of neutrons in an atom"],
 ["a neutral atom of sodium","has 11 protons and 11 electrons","has 11 protons and 12 electrons","has 12 protons and 11 electrons","has 23 protons and 11 electrons"],
 ["an element in Group 1","has one electron in its outer shell","has seven electrons in its outer shell","has a full outer shell","has two outer electron shells in every case"],
 ["a noble gas","has a full outer electron shell and is very unreactive","has one outer electron and reacts vigorously","forms positive ions in every reaction","is always a liquid at room temperature"],
 ["the periodic table","is arranged in order of increasing atomic number","is arranged by increasing density only","places all non-metals in Group 1","orders elements by melting point"],
 ["an atom becomes a positive ion","when it loses one or more electrons","when it gains one or more electrons","when its number of protons decreases","when it gains neutrons"],
 ["an atom becomes a negative ion","when it gains one or more electrons","when it loses electrons","when its nucleus gains protons","when it loses neutrons"],
 ["the nucleus of an atom","contains protons and neutrons and has a positive overall charge","contains electrons and has a negative charge","contains only neutrons and has no mass","contains the atom's outer electron shells"],
 ["elements in the same group","have the same number of electrons in their outer shell","have the same number of neutrons","have identical chemical properties in every respect","have the same atomic number"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=atomic[i];add("Atomic structure and the periodic table","atomic-structure-and-electron-configuration","AQA 8462 Topic 1: atomic structure and the periodic table","Describe atomic structure, ions, isotopes and periodic patterns.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const bonding=[
 ["sodium chloride","ionic bonding formed by electron transfer, producing oppositely charged ions","simple molecular covalent bonding with shared electron pairs","metallic bonding between positive ions and delocalised electrons","weak intermolecular forces between separate atoms"],
 ["water","covalent bonds formed by sharing electron pairs within each molecule","ionic bonds between hydrogen and oxygen ions","metallic bonds between water molecules","only weak forces within each molecule"],
 ["copper","metallic bonding involving positive ions and delocalised electrons","a giant ionic lattice of copper and chloride ions","simple molecular covalent bonding","hydrogen bonding between copper molecules"],
 ["diamond","each carbon atom forms four strong covalent bonds in a giant structure","each carbon atom forms one ionic bond","carbon atoms form separate small molecules","weak forces hold layers of carbon together"],
 ["graphite","each carbon atom bonds to three others and has a delocalised electron","each carbon atom bonds to four others with no mobile electrons","it is made from separate carbon molecules","it contains alternating positive and negative ions"],
 ["a simple molecular substance","usually has low melting and boiling points because intermolecular forces are relatively weak","always has a very high melting point because covalent bonds are broken","conducts electricity because it has free ions","is always soluble in water"],
 ["an ionic compound when molten","can conduct electricity because its ions are free to move","cannot conduct because ions are fixed in a lattice","conducts only because it contains delocalised electrons","conducts by electrons moving through molecules"],
 ["a metal","can conduct electricity because it contains delocalised electrons","conducts because its atoms are free to move through the solid","is held together by covalent molecules","cannot be shaped because it is brittle"],
 ["a polymer","contains long molecules made from repeating units","contains only single atoms joined in an ionic lattice","is always a metal","is a pure element with one atom per molecule"],
 ["a nanoparticle","has a very high surface-area-to-volume ratio compared with the same material in bulk","is always larger than a grain of sand","has no surface atoms","cannot have different properties from bulk material"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=bonding[i];add("Bonding, structure and the properties of matter","bonding-and-material-properties","AQA 8462 Topic 2: bonding, structure and the properties of matter","Explain how bonding and structure determine material properties.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const masses=[
 ["H₂O","hydrogen",18,2],["CO₂","carbon",44,12],["MgO","magnesium",40,24],["NaCl","sodium",58.5,23],["CaCO₃","calcium",100,40],
 ["CH₄","carbon",16,12],["NH₃","nitrogen",17,14],["CaO","calcium",56,40],["Al₂O₃","aluminium",102,54],["H₂SO₄","hydrogen",98,2],
] as const;
for(let i=0;i<10;i++){const [formula,element,mr,elementMass]=masses[i];const percent=elementMass/mr*100;const value=Number(percent.toFixed(1));add("Quantitative chemistry","relative-formula-mass-and-composition","AQA 8462 Topic 3: quantitative chemistry","Calculate percentage by mass using relative formula mass.",
 `A compound has formula ${formula} and relative formula mass ${mr}. What percentage of its mass is contributed by ${element}?`,
 `${value}%`,[`${Number((value/2).toFixed(1))}%`,`${Number((100-value).toFixed(1))}%`,`${Number((value*2).toFixed(1))}%`],
 `Percentage by mass = mass of ${element} in one formula unit ÷ relative formula mass × 100 = ${elementMass} ÷ ${mr} × 100 = ${value}%.`);}

const changes=[
 ["magnesium and dilute hydrochloric acid","magnesium chloride and hydrogen","magnesium oxide and oxygen","magnesium hydroxide and chlorine","no reaction because magnesium is below hydrogen"],
 ["copper oxide and sulfuric acid","copper sulfate and water","copper chloride and hydrogen","copper and oxygen","sodium sulfate and water"],
 ["hydrochloric acid and sodium hydroxide","sodium chloride and water","sodium oxide and hydrogen","chlorine and oxygen","sodium carbonate and water"],
 ["calcium carbonate and nitric acid","calcium nitrate, water and carbon dioxide","calcium nitride and hydrogen","calcium oxide and oxygen","calcium hydroxide and chlorine"],
 ["electrolysis of molten lead bromide","lead forms at the cathode and bromine at the anode","bromine forms at the cathode and lead at the anode","hydrogen and oxygen form at the electrodes","lead forms at both electrodes"],
 ["electrolysis of aqueous copper sulfate using inert electrodes","copper forms at the cathode and oxygen at the anode","oxygen forms at the cathode and copper at the anode","hydrogen forms at both electrodes","sulfate ions form copper at the cathode"],
 ["a metal more reactive than carbon","may need to be extracted by electrolysis of its molten compound","can always be extracted by heating its oxide with carbon","is found only as a pure element","is extracted by filtration from its ore"],
 ["a displacement reaction","a more reactive metal displaces a less reactive metal from its compound","a less reactive metal displaces a more reactive metal","all metals displace sodium from sodium chloride","no electrons are transferred"],
 ["oxidation in terms of electrons","is loss of electrons","is gain of electrons","is loss of protons","is gain of neutrons"],
 ["reduction in terms of oxygen","is removal of oxygen from a substance","is addition of oxygen to a substance","is the loss of hydrogen only","is the movement of ions through water"],
] as const;
for(let i=0;i<10;i++){const [context,correct,d1,d2,d3]=changes[i];add("Chemical changes","acids-reactivity-and-electrolysis","AQA 8462 Topic 4: chemical changes","Predict products and explain acids, reactivity and electrolysis.",
 `Which outcome is expected for ${context}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const energy=[
 ["an exothermic reaction","transfers energy to the surroundings, so the surroundings warm up","takes in energy from the surroundings, so they cool down","has zero energy change","always requires light to start"],
 ["an endothermic reaction","takes in energy from the surroundings, so the surroundings cool down","transfers energy to the surroundings","always has a negative enthalpy change","cannot occur in a laboratory"],
 ["breaking chemical bonds","requires an energy input","releases energy","always lowers the temperature of the reaction mixture","creates new atoms"],
 ["making chemical bonds","releases energy","requires energy input","does not involve energy transfer","always produces light"],
 ["an energy level diagram for an exothermic reaction","shows products at a lower energy than reactants","shows products at a higher energy than reactants","has no activation energy","shows no energy transfer"],
 ["activation energy","is the minimum energy particles need to react when they collide","is the total energy stored in all products","is the energy released when bonds form only","is the same as the temperature"],
 ["a reaction profile","shows the relative energy of reactants and products during a reaction","shows the mass of each atom","shows the speed of particles only","shows the pH of a solution"],
 ["a thermal decomposition reaction","requires energy to break down a compound using heat","always releases energy to the surroundings","is a type of neutralisation","cannot produce more than one product"],
 ["a reaction mixture that gets colder","is likely undergoing an endothermic reaction","must be undergoing an exothermic reaction","has no energy transfer","must be at equilibrium"],
 ["a hand warmer based on crystallisation","releases energy as the solution crystallises","absorbs energy as the solution freezes","produces energy from nothing","works only by burning fuel"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=energy[i];add("Energy changes","exothermic-endothermic-and-reaction-profiles","AQA 8462 Topic 5: energy changes","Interpret energy transfers, reaction profiles and bond-energy changes.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const rates=[
 ["increasing temperature","gives particles more kinetic energy, so more collisions have energy above the activation energy","makes particles larger so they collide less","removes the activation energy","reduces the frequency of collisions in every reaction"],
 ["increasing concentration","increases the number of particles per unit volume, so collisions occur more frequently","decreases the number of particles per unit volume","makes the activation energy zero","always reduces reaction rate"],
 ["using smaller pieces of a solid reactant","increases surface area, allowing more frequent collisions","decreases the surface area available","changes the identity of the reactant","reduces the number of collisions to zero"],
 ["adding a catalyst","provides an alternative pathway with lower activation energy","increases the activation energy","is used up to make the products","changes the equilibrium constant at a fixed temperature"],
 ["a reversible reaction at dynamic equilibrium","forward and reverse reactions occur at equal rates in a closed system","both reactions stop completely","the amounts of reactants and products must be equal","the system must be open"],
 ["increasing pressure in a gaseous equilibrium where the two sides contain different numbers of gas molecules","favours the side with fewer gas molecules","always favours the right-hand side","favours the side with more gas molecules","has no effect on gaseous equilibria"],
 ["increasing reactant concentration","causes the equilibrium position to shift to use up some of the added reactant","causes the reaction to stop","always shifts equilibrium towards the reactants","destroys the catalyst"],
 ["a catalyst in a reversible reaction","speeds up the forward and reverse reactions equally and does not change the equilibrium position","changes the equilibrium position towards products","is used up as the reaction proceeds","stops the reverse reaction"],
 ["measuring rate by gas volume","can use the change in gas volume divided by time","uses only the final volume and ignores time","measures the mass of the catalyst","does not require repeated readings"],
 ["the completion of an irreversible reaction","when one or more reactants have been used up","when forward and reverse reactions occur at equal rates","when the catalyst has dissolved","when all particles stop moving"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=rates[i];add("Rate and extent of chemical change","collision-theory-and-equilibrium","AQA 8462 Topic 6: rate and extent of chemical change","Explain rates of reaction, catalysts and dynamic equilibrium.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const organic=[
 ["crude oil","is a finite mixture of hydrocarbons formed from the remains of ancient organisms","is a pure element found in the atmosphere","is a renewable fuel made by photosynthesis each day","contains only one type of molecule"],
 ["fractional distillation","separates crude oil into fractions with different boiling-point ranges","separates crude oil by filtering particles by size","converts every hydrocarbon into carbon dioxide","separates metals from their ores"],
 ["an alkane","is a saturated hydrocarbon containing only carbon-carbon single bonds","contains a carbon-carbon double bond","is an alcohol with an -OH group","contains oxygen in every molecule"],
 ["an alkene","contains a carbon-carbon double bond and can decolourise bromine water","contains only carbon-carbon single bonds","is saturated","cannot undergo addition reactions"],
 ["cracking","breaks long-chain hydrocarbons into shorter alkanes and alkenes","joins short-chain hydrocarbons into crude oil","separates hydrocarbons by filtration","converts all hydrocarbons into water"],
 ["complete combustion of a hydrocarbon","produces carbon dioxide and water when sufficient oxygen is available","produces only carbon monoxide and soot","produces nitrogen and hydrogen","does not release energy"],
 ["incomplete combustion","can produce carbon monoxide and carbon particles when oxygen is limited","always produces only carbon dioxide and water","occurs only in excess oxygen","cannot release energy"],
 ["addition polymerisation","joins many alkene monomers by opening their carbon-carbon double bonds","joins alcohols by removing water","breaks polymers into carbon dioxide","forms only ionic lattices"],
 ["ethanol fermentation","uses yeast to convert glucose into ethanol and carbon dioxide without oxygen","uses oxygen to convert ethanol into water","converts proteins into glucose","is a type of fractional distillation"],
 ["a carboxylic acid","contains the -COOH functional group","contains only a carbon-carbon double bond","contains the -OH group attached to an alkane chain only","contains a metal ion"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=organic[i];add("Organic chemistry","hydrocarbons-and-organic-reactions","AQA 8462 Topic 7: organic chemistry","Describe hydrocarbons, fuels, functional groups and organic reactions.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const analysis=[
 ["hydrogen gas","a lit splint produces a squeaky pop","a glowing splint relights","limewater turns milky","damp red litmus turns blue"],
 ["oxygen gas","a glowing splint relights","a lit splint produces a squeaky pop","limewater turns milky","damp blue litmus turns red"],
 ["carbon dioxide","turns limewater cloudy","relights a glowing splint","produces a squeaky pop with a lit splint","turns damp red litmus blue"],
 ["chloride ions","give a white precipitate with silver nitrate after acidifying with dilute nitric acid","give a white precipitate with barium chloride","turn limewater cloudy","give a lilac flame"],
 ["sulfate ions","give a white precipitate with barium chloride after acidifying","give a white precipitate with silver nitrate only","produce a squeaky pop","turn damp red litmus blue"],
 ["carbonate ions","react with dilute acid to release carbon dioxide","give a lilac flame","produce oxygen when heated in water","give a black precipitate with silver nitrate"],
 ["sodium ions in a flame test","produce a yellow flame","produce a lilac flame","produce a crimson flame","produce a blue-green flame"],
 ["potassium ions in a flame test","produce a lilac flame","produce a yellow flame","produce a crimson flame","produce a brick-red flame"],
 ["paper chromatography","separates soluble substances because they travel different distances in a solvent","separates insoluble solids by filtration","separates liquids by their boiling points","changes each dye into a new element"],
 ["a pure substance in chromatography","produces one spot when analysed using a suitable solvent and method","always produces at least four spots","cannot move with the solvent","has a different Rf value in every experiment regardless of conditions"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=analysis[i];add("Chemical analysis","gas-tests-ion-tests-and-chromatography","AQA 8462 Topic 8: chemical analysis","Identify gases and ions and interpret chromatographic evidence.",
 `Which test result or statement is correct for ${term}?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const atmosphere=[
 ["the early atmosphere","may have contained large amounts of carbon dioxide and water vapour, with little or no oxygen","was identical to today's atmosphere","contained 21% oxygen from the beginning","contained no volcanic gases"],
 ["photosynthetic algae","increased oxygen levels by carrying out photosynthesis","removed all nitrogen from the atmosphere","produced carbon dioxide by photosynthesis","stopped the formation of oceans"],
 ["greenhouse gases","absorb and re-emit infrared radiation, helping warm the Earth's surface","reflect all visible light into space","absorb only ultraviolet radiation","prevent any energy leaving Earth"],
 ["carbon dioxide","is released by combustion of fossil fuels and respiration","is removed only by burning fuels","is not a greenhouse gas","is produced only by plants at night"],
 ["sulfur dioxide","can cause acid rain and respiratory problems","is a greenhouse gas with no environmental effects","is produced by photosynthesis","increases the pH of rainwater"],
 ["nitrogen oxides","can contribute to acid rain and photochemical smog","are produced only by plants","remove all carbon dioxide from the atmosphere","are harmless at all concentrations"],
 ["climate change","can be influenced by increased greenhouse gas concentrations from human activity","is caused only by changes in Earth's distance from the Sun","has no link to atmospheric composition","means daily weather never varies"],
 ["the carbon cycle","includes photosynthesis, respiration, decomposition and combustion","includes only evaporation and condensation","does not involve living organisms","stops when plants die"],
 ["particulates from combustion","can damage lungs and contribute to air pollution","are always harmless because they are solids","remove greenhouse gases from the atmosphere","are needed for photosynthesis"],
 ["water vapour in the atmosphere","is a greenhouse gas and part of the water cycle","is not involved in weather","is produced only by combustion","cannot condense into clouds"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=atmosphere[i];add("Chemistry of the atmosphere","atmosphere-climate-and-pollution","AQA 8462 Topic 9: chemistry of the atmosphere","Explain atmospheric change, greenhouse gases and pollutants.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const resources=[
 ["potable water","is water that is safe to drink and has sufficiently low levels of dissolved salts and microbes","is chemically pure water with no dissolved substances","is seawater after simple filtration","is water that contains no oxygen"],
 ["desalination","removes dissolved salts from seawater, for example by distillation or reverse osmosis","removes only suspended sand using a filter","adds more salt to river water","is the same as chlorination"],
 ["life-cycle assessment","considers environmental impacts from obtaining raw materials through use and disposal","measures only the price of a product","considers only the energy used in a factory","ignores transport and disposal"],
 ["recycling metals","can reduce the need to extract ores and conserve finite resources","always uses more energy than extracting new metal","creates new elements from waste","removes the need to sort materials"],
 ["a ceramic material","is often hard and heat resistant but may be brittle","is always flexible and conducts electricity well","is made only from pure carbon","is a liquid at room temperature"],
 ["an alloy","is a mixture of a metal with other elements and can be harder than the pure metal","is a pure metal with no other elements","is a mixture of two gases","is always softer than the pure metal"],
 ["a finite resource","is used faster than it is naturally replaced on a human timescale","is replenished immediately after use","cannot be recycled","is always a metal"],
 ["bioleaching","uses bacteria to extract metals from low-grade ores","uses high temperatures to melt all ores","separates plastic from paper","produces potable water from seawater"],
 ["phytomining","uses plants to absorb metal compounds from soil, then the plants are harvested and processed","uses animals to digest metal ores","uses a magnet to separate every metal","converts metals into greenhouse gases"],
 ["a closed-loop recycling process","returns material to use in a new product, reducing waste and raw-material demand","sends all material to landfill","burns all waste without energy recovery","uses a material once and then discards it"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=resources[i];add("Using resources","resources-water-and-sustainability","AQA 8462 Topic 10: using resources","Evaluate resource use, water treatment, recycling and life-cycle impacts.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`AQA-8462-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Chemistry",examBoard:"AQA",specificationCode:"8462",specificationVersion:"AQA GCSE Chemistry 8462",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const AQA_GCSE_CHEMISTRY_8462_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const AQA_GCSE_CHEMISTRY_8462_QUESTION_COUNT=AQA_GCSE_CHEMISTRY_8462_QUESTIONS.length;
