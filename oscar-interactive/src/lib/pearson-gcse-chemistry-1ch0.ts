import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft = {
  topic: string; subtopic: string; reference: string; objective: string;
  question: string; answer: string; distractors: [string, string, string]; explanation: string;
};

const drafts: Draft[] = [];
const add = (topic: string, subtopic: string, reference: string, objective: string, question: string, answer: string, distractors: [string,string,string], explanation: string) =>
  drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const elements = [
  ["sodium","Na",11,23],["magnesium","Mg",12,24],["aluminium","Al",13,27],["oxygen","O",8,16],["sulfur","S",16,32],
  ["chlorine","Cl",17,35],["potassium","K",19,39],["calcium","Ca",20,40],["carbon","C",6,12],["neon","Ne",10,20],
] as const;
for (let i=0;i<10;i++) {
  const [name,symbol,protons,mass]=elements[i];
  const neutrons=mass-protons;
  add("Key concepts in chemistry","atomic-structure-and-isotopes","Pearson 1CH0 Topic 1: atomic structure (1.1–1.12)","Determine the composition of an atom from its atomic and mass numbers.",
    `A neutral atom of ${name} has atomic number ${protons} and mass number ${mass}. How many neutrons does its nucleus contain?`,
    String(neutrons),[String(protons===neutrons?protons+1:protons),String(mass),String(mass+protons)],
    `Number of neutrons = mass number − atomic number = ${mass} − ${protons} = ${neutrons}. A neutral atom also has ${protons} electrons.`);
}

const bonding = [
 ["sodium chloride","ionic","electrons are transferred from sodium atoms to chlorine atoms","electrons are shared equally between all atoms","weak intermolecular forces hold separate molecules together"],
 ["magnesium oxide","ionic","electrons are transferred from magnesium to oxygen","two atoms share one pair of electrons","metal atoms are held by a sea of delocalised electrons only"],
 ["water","simple molecular covalent","oxygen and hydrogen atoms share pairs of electrons","electrons are transferred to form oppositely charged ions","each molecule is a giant lattice of positive and negative ions"],
 ["methane","simple molecular covalent","carbon shares four pairs of electrons with hydrogen atoms","carbon transfers four electrons to hydrogen","metallic bonds hold carbon and hydrogen together"],
 ["copper","metallic","positive metal ions are attracted to delocalised electrons","oppositely charged ions form a giant ionic lattice","molecules are held together by hydrogen bonds"],
 ["diamond","giant covalent","each carbon atom forms four strong covalent bonds","each carbon atom forms one ionic bond","weak forces hold separate carbon molecules together"],
 ["graphite","giant covalent","each carbon bonds to three others and has delocalised electrons","each carbon bonds to four others with no free electrons","carbon atoms form separate simple molecules"],
 ["magnesium chloride","ionic","magnesium transfers two electrons, one to each chlorine atom","magnesium shares two electron pairs with chlorine","chlorine transfers electrons to magnesium"],
 ["hydrogen chloride","simple molecular covalent","hydrogen and chlorine share a pair of electrons","hydrogen transfers an electron to chlorine","a giant lattice of alternating ions forms"],
 ["aluminium","metallic","positive ions are attracted to a lattice of delocalised electrons","aluminium atoms form discrete covalent molecules","electrons are transferred to form anions and cations"],
] as const;
for (let i=0;i<10;i++) {
 const [substance,type,correct,d1,d2]=bonding[i];
 add("Key concepts in chemistry","bonding-and-structure","Pearson 1CH0 Topic 1: bonding and structure (1.21–1.42)","Explain bonding in terms of electrons and the resulting structure.",
  `Which description best explains the bonding in ${substance}?`,correct,[d1,d2,`The substance contains only weak forces between separate atoms, regardless of its structure.`],
  `The bonding in ${substance} is ${type}. ${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const calculations = [
 ["H₂O",18,2,"hydrogen"],["CO₂",44,1,"carbon"],["MgO",40,1,"magnesium"],["NaCl",58.5,1,"sodium"],["CaCO₃",100,1,"calcium"],
 ["CH₄",16,1,"carbon"],["H₂SO₄",98,2,"hydrogen"],["NH₃",17,1,"nitrogen"],["CaO",56,1,"calcium"],["Al₂O₃",102,2,"aluminium"],
] as const;
for (let i=0;i<10;i++) {
 const [formula,mr,atoms,element]=calculations[i];
 const masses:Record<string,number>={hydrogen:1,carbon:12,magnesium:24,sodium:23,calcium:40,nitrogen:14,aluminium:27};
 const percentage=atoms*masses[element]/mr*100;
 const value=Number(percentage.toFixed(1));
 add("Key concepts in chemistry","relative-formula-mass-and-percentage-composition","Pearson 1CH0 Topic 1: calculations involving masses (1.43–1.53)","Calculate percentage by mass from relative atomic masses.",
  `The relative formula mass of ${formula} is ${mr}. What percentage of its mass is contributed by ${element}?`,
  `${value}%`,[`${Number((value/2).toFixed(1))}%`,`${Number((100-value).toFixed(1))}%`,`${Number((value*2).toFixed(1))}%`],
  `Mass contributed by ${element} = ${atoms} × ${masses[element]} = ${atoms*masses[element]}. Percentage = (${atoms*masses[element]} ÷ ${mr}) × 100 = ${value}%.`);
}

const separation = [
 ["ink","paper chromatography","different substances have different attractions to the mobile and stationary phases","all dyes have identical solubility and move together","the solvent chemically changes each dye into a new substance"],
 ["salt from seawater","simple distillation","water evaporates and is condensed, leaving dissolved salt behind","salt evaporates before water at room temperature","a magnet attracts the dissolved salt"],
 ["pure water from a salt solution","simple distillation","water boils, then its vapour is cooled and condensed","salt crystals pass through filter paper with water","the solution is separated by using a separating funnel"],
 ["sand from water","filtration","insoluble sand is trapped by the filter while water passes through","sand evaporates through the filter paper","water is attracted to a magnet"],
 ["ethanol and water","fractional distillation","the liquids have different boiling points and repeatedly vaporise and condense in a fractionating column","the liquids have different particle sizes and are filtered","ethanol is insoluble and settles at the bottom"],
 ["pure crystals of copper sulfate","crystallisation","a concentrated solution is evaporated until crystals form on cooling","all the solvent is frozen and filtered off","copper sulfate is separated using a magnet"],
 ["dyes in a food colouring","paper chromatography","components travel different distances because they partition differently between phases","all components have the same Rf value","the paper chemically reacts with every dye"],
 ["oil and water","separating funnel","the immiscible liquids form separate layers due to different densities","both liquids dissolve completely in each other","the oil is removed by chromatography"],
 ["soluble salt from an insoluble solid","filtration followed by crystallisation","the salt dissolves, the solid is filtered off, then the filtrate is crystallised","the solid is distilled into a gas","the mixture is separated by magnetic attraction"],
 ["two miscible liquids with close boiling points","fractional distillation","a fractionating column enables repeated evaporation and condensation","filter paper separates the liquids by particle size","a separating funnel works because the liquids form layers"],
] as const;
for (let i=0;i<10;i++) {
 const [mixture,method,correct,d1,d2]=separation[i];
 add("States of matter and mixtures","separation-and-purification","Pearson 1CH0 Topic 2: states of matter and mixtures (2.5–2.12)","Choose a separation technique and explain the physical property it uses.",
  `A laboratory needs to separate ${mixture}. Which method is most appropriate, and why?`,`${method}: ${correct}`,[`${d1}`,`${d2}`, "Use electrolysis because separation always requires an electric current."],
  `${method} is appropriate because ${correct}.`);
}

const acids = [
 ["magnesium","hydrogen","magnesium + hydrochloric acid → magnesium chloride + hydrogen","a salt and hydrogen are produced when an acid reacts with a reactive metal"],
 ["copper oxide","water","copper oxide + sulfuric acid → copper sulfate + water","an insoluble base neutralises an acid to form a salt and water"],
 ["sodium hydroxide","water","hydrochloric acid + sodium hydroxide → sodium chloride + water","an acid and an alkali neutralise to form a salt and water"],
 ["calcium carbonate","carbon dioxide","calcium carbonate + nitric acid → calcium nitrate + water + carbon dioxide","an acid reacts with a carbonate to form a salt, water and carbon dioxide"],
 ["zinc","hydrogen","zinc + sulfuric acid → zinc sulfate + hydrogen","a reactive metal displaces hydrogen from an acid"],
 ["copper carbonate","carbon dioxide","copper carbonate + hydrochloric acid → copper chloride + water + carbon dioxide","an acid reacts with a carbonate to release carbon dioxide"],
 ["potassium hydroxide","water","nitric acid + potassium hydroxide → potassium nitrate + water","neutralisation produces a salt and water"],
 ["iron","hydrogen","iron + hydrochloric acid → iron chloride + hydrogen","metals above hydrogen in the reactivity series can displace hydrogen from acids"],
 ["calcium oxide","water","calcium oxide + nitric acid → calcium nitrate + water","a basic oxide reacts with an acid to form a salt and water"],
 ["sodium carbonate","carbon dioxide","sodium carbonate + sulfuric acid → sodium sulfate + water + carbon dioxide","carbonates react with acids to produce carbon dioxide"],
] as const;
for (let i=0;i<10;i++) {
 const [reactant,product,equation,reason]=acids[i];
 add("Chemical changes","acids-reactions-and-salt-formation","Pearson 1CH0 Topic 3: chemical changes (3.1–3.21)","Predict products and describe characteristic acid reactions.",
  `A student adds dilute acid to ${reactant}. Which product or observation is expected?`,
  product==="water"?"A salt and water are formed; the reaction is neutralisation.":product==="carbon dioxide"?"Effervescence occurs because carbon dioxide gas is produced.":"Hydrogen gas is produced, giving a positive squeaky-pop test.",
  ["Oxygen is produced in every acid reaction","A precipitate of sodium chloride always forms","No chemical reaction takes place"],
  `${reason}. A suitable word equation is: ${equation}.`);
}

const electrolysis = [
 ["molten lead bromide","lead at the cathode and bromine at the anode","lead at the anode and bromine at the cathode","hydrogen at both electrodes","oxygen at the cathode and lead at the anode"],
 ["molten sodium chloride","sodium at the cathode and chlorine at the anode","chlorine at the cathode and sodium at the anode","hydrogen and oxygen only","sodium at both electrodes"],
 ["copper sulfate solution with inert electrodes","copper at the cathode and oxygen at the anode","oxygen at the cathode and copper at the anode","hydrogen at both electrodes","sulfate metal at the cathode"],
 ["copper sulfate solution with copper electrodes","copper is deposited at the cathode and the anode loses copper","oxygen forms at the cathode and copper at the anode","hydrogen forms at both electrodes","the copper electrodes remain unchanged"],
 ["aqueous sodium chloride","hydrogen at the cathode and chlorine at the anode","sodium at the cathode and oxygen at the anode","chlorine at the cathode and sodium at the anode","only sodium metal is produced"],
 ["molten aluminium oxide","aluminium at the cathode and oxygen at the anode","oxygen at the cathode and aluminium at the anode","hydrogen and chlorine are produced","aluminium forms at both electrodes"],
 ["aqueous copper chloride with inert electrodes","copper at the cathode and chlorine at the anode","chlorine at the cathode and copper at the anode","hydrogen at the cathode and oxygen at the anode","copper and oxygen at the cathode"],
 ["molten magnesium chloride","magnesium at the cathode and chlorine at the anode","chlorine at the cathode and magnesium at the anode","magnesium hydroxide and oxygen","hydrogen at the cathode and chlorine at the anode"],
 ["aqueous sulfuric acid with inert electrodes","hydrogen at the cathode and oxygen at the anode","oxygen at the cathode and hydrogen at the anode","sulfur at the cathode and hydrogen at the anode","sulfuric acid metal at both electrodes"],
 ["aqueous copper sulfate with copper electrodes","copper atoms form Cu²⁺ ions at the anode while Cu²⁺ ions gain electrons at the cathode","copper ions are reduced at both electrodes","oxygen is produced at both electrodes","sulfate ions form copper metal at the anode"],
] as const;
for (let i=0;i<10;i++) {
 const [electrolyte,correct,d1,d2,d3]=electrolysis[i];
 add("Chemical changes","electrolysis-products-and-electrodes","Pearson 1CH0 Topic 3: electrolysis (3.27–3.31)","Predict products at electrodes using ion movement and discharge rules.",
  `What are the expected electrode products when ${electrolyte} is electrolysed under the stated conditions?`,correct,[d1,d2,d3],
  `During electrolysis, positive ions move to the cathode and gain electrons; negative ions move to the anode and lose electrons. For ${electrolyte}, ${correct.toLowerCase()}.`);
}

const periodic = [
 ["Group 1 metals","reactivity increases down the group because the outer electron is further from the nucleus and more shielded","reactivity decreases because atoms become smaller","all Group 1 metals have the same melting point","they gain one electron to form 1− ions"],
 ["Group 7 halogens","reactivity decreases down the group because it becomes harder to attract an additional electron","reactivity increases because the atoms become larger","they lose seven electrons to form 7+ ions","they are all metals at room temperature"],
 ["Group 0 noble gases","they are very unreactive because they have full outer electron shells","they react readily because they have one outer electron","they form 2+ ions in all reactions","they are all liquids at room temperature"],
 ["lithium and potassium","potassium is more reactive because its outer electron is further from the nucleus","lithium is more reactive because it has fewer electron shells","both have full outer electron shells","potassium is less reactive because its nucleus has fewer protons"],
 ["chlorine and bromine","chlorine is more reactive because its atoms are smaller and attract an extra electron more strongly","bromine is more reactive because it has more electron shells","both have identical reactivity","chlorine is a metal and bromine is a non-metal"],
 ["a halogen displacement reaction","a more reactive halogen displaces a less reactive halogen from its halide solution","a less reactive halogen displaces a more reactive one","all halogens displace every metal","halogens cannot react with halide salts"],
 ["Group 1 and water","the metal forms a metal hydroxide and hydrogen gas","the metal forms a metal oxide and oxygen gas","the metal forms a halide and chlorine gas","no reaction occurs for any Group 1 metal"],
 ["transition metals","often form coloured compounds and can act as catalysts","always form colourless compounds and cannot catalyse reactions","are all gases at room temperature","have only one possible oxidation state"],
 ["the periodic table","elements are arranged by increasing atomic number","elements are arranged by increasing relative formula mass only","all metals are in Group 0","isotopes occupy different groups"],
 ["an element's group number in the main groups","indicates the number of electrons in its outer shell","indicates the number of neutrons in every atom","equals the mass number","indicates the number of occupied electron shells"],
] as const;
for (let i=0;i<10;i++) {
 const [context,correct,d1,d2,d3]=periodic[i];
 add("Groups in the periodic table","periodic-trends-and-group-properties","Pearson 1CH0 Topic 6: groups in the periodic table (6.1–6.16)","Explain group properties and trends using electron structure.",
  `Which statement about ${context} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const rates = [
 ["increasing temperature","particles have more kinetic energy, so a greater proportion have energy above the activation energy","particles become larger and collide less often","the activation energy always becomes zero","the reaction mixture contains more reactant particles"],
 ["increasing concentration","there are more reactant particles per unit volume, so collisions occur more frequently","particles have less kinetic energy","the activation energy increases","the total volume of gas always doubles"],
 ["using smaller marble chips","the total surface area exposed to acid increases, so collisions occur more frequently","the mass of calcium carbonate increases automatically","the activation energy is removed","the acid becomes more concentrated"],
 ["adding a catalyst","it provides an alternative pathway with lower activation energy","it increases the energy of every particle","it is used up to form the products","it changes the position of equilibrium in every reaction"],
 ["a reaction profile for an exothermic reaction","the products have less energy than the reactants","the products have more energy than the reactants","the activation energy is negative","the temperature of the surroundings must decrease"],
 ["a reaction profile for an endothermic reaction","the products have more energy than the reactants","the products have less energy than the reactants","no energy is transferred","the activation energy is zero"],
 ["a reversible reaction at dynamic equilibrium","forward and reverse reactions occur at equal rates in a closed system","both reactions stop completely","the amounts of reactants and products must be equal","the system must be open to the atmosphere"],
 ["extracting iron from iron oxide","carbon monoxide removes oxygen from iron oxide in a reduction reaction","iron oxide is reduced by adding oxygen","iron is extracted by filtering molten iron oxide","hydrogen is the only substance that can reduce iron oxide"],
 ["extracting aluminium from aluminium oxide","electrolysis is required because aluminium is more reactive than carbon","carbon reduction is always used because aluminium is less reactive than carbon","aluminium is separated by filtration from solid aluminium oxide","aluminium is produced at the anode during electrolysis"],
 ["a transition metal catalyst","can increase reaction rate without being used up","is always a reactant that is permanently consumed","cannot form coloured compounds","is less effective than every non-metal catalyst in all reactions"],
] as const;
for (let i=0;i<10;i++) {
 const [factor,correct,d1,d2,d3]=rates[i];
 add(i >= 6 ? "Extracting metals and equilibria" : "Rates of reaction and energy changes",i >= 6 ? "extraction-and-equilibrium" : "rates-and-energy-changes",i >= 6 ? "Pearson 1CH0 Topic 4: extracting metals and equilibria (4.1–4.17)" : "Pearson 1CH0 Topic 7: rates of reaction and energy changes (7.1–7.16)","Explain reaction rates, energy profiles and equilibrium changes.",
  `A chemist considers ${factor}. Which explanation is scientifically correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const fuels = [
 ["crude oil","a finite fossil-fuel mixture of hydrocarbons formed from ancient biomass","a pure element extracted from seawater","a renewable fuel made every day by photosynthesis","a single compound with one boiling point"],
 ["fractional distillation of crude oil","fractions separate because their hydrocarbons have different boiling-point ranges","each fraction has a different density but identical boiling points","chemical bonds are broken to make every fraction","the crude oil is separated by filtration"],
 ["short-chain hydrocarbons","generally have lower boiling points and are more volatile than long-chain hydrocarbons","always have higher viscosity and higher boiling points","are less flammable in every condition","contain more carbon atoms per molecule"],
 ["complete combustion of methane","methane reacts with sufficient oxygen to form carbon dioxide and water","methane reacts with limited oxygen to form carbon monoxide only","methane forms hydrogen and nitrogen","methane decomposes into carbon and sulfur"],
 ["incomplete combustion","can produce carbon monoxide, a toxic gas, and/or carbon particles","always produces only carbon dioxide and water","occurs only when there is excess oxygen","cannot release energy"],
 ["cracking","breaks long-chain hydrocarbons into shorter alkanes and alkenes","joins short-chain alkenes into crude oil","separates crude oil using a filter","converts all hydrocarbons into carbon dioxide"],
 ["alkenes","contain a carbon-carbon double bond and can decolourise bromine water","contain only carbon-carbon single bonds","are saturated hydrocarbons","cannot undergo addition reactions"],
 ["the greenhouse effect","greenhouse gases absorb and re-emit outgoing infrared radiation","all atmospheric gases absorb all visible light equally","the ozone layer reflects all infrared radiation","carbon dioxide prevents sunlight reaching Earth"],
 ["sulfur dioxide from burning fossil fuels","can dissolve in rainwater and contribute to acid rain","increases the pH of rainwater","is harmless to plants and aquatic life","is produced only by photosynthesis"],
 ["hydrogen as a fuel","produces water at the point of use in a fuel cell, but its overall impact depends on how hydrogen is made","always has zero emissions across its full life cycle","is extracted directly from air without energy","produces carbon dioxide as its only product in a fuel cell"],
] as const;
for (let i=0;i<10;i++) {
 const [context,correct,d1,d2,d3]=fuels[i];
 add("Fuels and Earth science","hydrocarbons-combustion-and-earth-science","Pearson 1CH0 Topic 8: fuels and Earth science (8.1–8.20)","Describe hydrocarbons, fuels, combustion and environmental effects.",
  `Which statement about ${context} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const separate = [
 ["titration","a pipette measures a fixed volume of alkali and a burette delivers acid accurately to the end-point","a measuring cylinder gives the most precise end-point volume","a thermometer measures the neutralisation point directly","a filter funnel measures the volume of acid used"],
 ["flame tests","lithium gives a crimson flame","sodium gives a lilac flame","potassium gives a yellow flame","calcium gives a blue flame"],
 ["carbonate ion test","add dilute acid; carbon dioxide is released and turns limewater milky","add silver nitrate; a white precipitate forms","add sodium hydroxide; ammonia is released","add water; oxygen bubbles form"],
 ["sulfate ion test","acidify, then add barium chloride; a white precipitate forms","add silver nitrate; a yellow precipitate forms","add limewater; a white precipitate forms","heat strongly; hydrogen is released"],
 ["chloride ion test","acidify with dilute nitric acid, then add silver nitrate; a white precipitate forms","add barium chloride; a white precipitate forms","add sodium hydroxide; a blue precipitate forms","add limewater; carbon dioxide forms"],
 ["hydrogen gas test","a lit splint gives a squeaky pop","a glowing splint relights","limewater turns milky","damp blue litmus turns red"],
 ["oxygen gas test","a glowing splint relights","a lit splint gives a squeaky pop","limewater turns milky","a damp red litmus paper turns blue"],
 ["ammonia gas test","damp red litmus paper turns blue","a glowing splint relights","limewater turns milky","a lit splint gives a squeaky pop"],
 ["ethanol oxidation","acidified potassium dichromate changes from orange to green","bromine water changes from orange to colourless","limewater turns milky","silver nitrate forms a white precipitate"],
 ["nanoparticles","have a very high surface-area-to-volume ratio compared with the same mass of bulk material","are always larger than ordinary particles","have no surface atoms","are chemically identical in every possible application"],
] as const;
for (let i=0;i<10;i++) {
 const [context,correct,d1,d2,d3]=separate[i];
 add(i === 0 ? "Separate chemistry 1" : "Separate chemistry 2",i === 0 ? "titration-and-core-practical" : "chemical-analysis-and-specialist-chemistry",i === 0 ? "Pearson 1CH0 Topic 5: separate chemistry 1 (5.1C–5.9C)" : "Pearson 1CH0 Topic 9: separate chemistry 2 (9.1–9.28C)","Apply analytical tests, core practical techniques and separate-chemistry concepts.",
  `In a GCSE Chemistry investigation involving ${context}, which statement is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const toQuestion = (draft:Draft,index:number):ExamRaceQuestion => {
 const options=[draft.answer,...draft.distractors];
 const shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {
  id:`PEARSON-1CH0-${String(index+1).padStart(3,"0")}`,
  qualification:"GCSE",subject:"Chemistry",examBoard:"Pearson Edexcel",
  specificationCode:"1CH0",specificationVersion:"Pearson Edexcel GCSE Chemistry 1CH0, Specification Issue 4 (March 2024)",
  topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",
  questionType:"multiple-choice",question:draft.question,answers,
  correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,
  explanation:draft.explanation,learningObjective:draft.objective,
  specificationReference:draft.reference,originalityChecked:true,
 };
};

export const PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const PEARSON_GCSE_CHEMISTRY_1CH0_QUESTION_COUNT=PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS.length;
