import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
type Item=Omit<OriginalMockQuestion,"id"|"title">;
function buildPaper(tier:"Foundation"|"Higher",paperNumber:1|2,items:Item[]):OriginalMockBlueprint{
 const total=items.reduce((sum,item)=>sum+item.marks,0);
 if(items.length!==10||total!==100)throw new Error("Pearson Edexcel GCSE Chemistry paper must contain ten questions and 100 marks");
 const tierCode=tier==="Foundation"?"F":"H";
 const topics=paperNumber===1
 ?["Topic 1 · Key concepts in chemistry","Topic 2 · States of matter and mixtures","Topic 3 · Chemical changes","Topic 4 · Extracting metals and equilibria","Topic 5 · Separate chemistry 1"]
 :["Topic 1 · Key concepts in chemistry","Topic 6 · Groups in the periodic table","Topic 7 · Rates of reaction and energy changes","Topic 8 · Fuels and Earth science","Topic 9 · Separate chemistry 2"];
 return {
  id:"pearson-edexcel-gcse-chemistry-1ch0-"+paperNumber+tierCode.toLowerCase(),
  title:"Chemistry · Paper "+paperNumber+" · "+tier+" Tier",
  qualification:"GCSE",board:"Pearson Edexcel",subject:"Chemistry",
  specificationCode:"1CH0/"+paperNumber+tierCode,
  specificationReferenceUrl:"https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-chemistry-spec.pdf",
  paperNumber,tier,durationMinutes:105,maximumMarks:100,calculatorAllowed:true,
  topics,questionTypes:["Multiple-choice","Short answer","Chemical calculations","Core practical methods and data","Extended open-response questions"],
  questions:items.map((item,index)=>({...item,id:"edx-chemistry-"+tier.toLowerCase()+"-p"+paperNumber+"-q"+String(index+1).padStart(2,"0"),title:"Question "+(index+1)})),
 };
}
const m=(topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number):Item=>({topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance:"Award one mark for the correct option."});
const s=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"short",marks,prompt,guidance});
const c=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"calculation",marks,prompt,guidance});
const l=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"long",marks,prompt,guidance});

const f1:Item[]=[
m("Topic 1 · Key concepts in chemistry","What is the atomic number of an element?",["Number of neutrons","Number of protons","Number of shells","Number of isotopes"],1),
s("Topic 1 · Key concepts in chemistry",9,"Describe the structure of an atom and explain how atoms of the same element can have different mass numbers.","A small central nucleus contains protons and neutrons; electrons occupy shells/energy levels. Isotopes have the same proton number but different neutron numbers, so mass numbers differ."),
c("Topic 1 · Key concepts in chemistry",8,"Calculate the relative formula mass (Mr) of calcium hydroxide, Ca(OH)₂. Relative atomic masses: Ca=40, O=16, H=1.","40 + 2(16+1) = 74."),
l("Topic 1 · Key concepts in chemistry",10,"Explain how ionic bonding forms between a Group 1 metal and a Group 7 non-metal. Include electron transfer and the forces involved.","Metal loses one electron to form a positive ion; non-metal gains one to form a negative ion; ions achieve full outer shells; strong electrostatic attraction between oppositely charged ions in a giant ionic lattice."),
s("Topic 3 · Chemical changes",10,"Describe how to prepare a pure, dry sample of a soluble salt from an acid and an insoluble base.","Warm acid; add excess base until no more reacts; filter off excess solid; gently evaporate filtrate to concentrate; cool to crystallise; filter and dry crystals."),
l("Topic 3 · Chemical changes",10,"Explain the difference between electrolysis of molten ionic compounds and electrolysis of aqueous ionic solutions.","Molten compounds contain mobile ions only; positive ions move to cathode and gain electrons, negative ions move to anode and lose electrons. Aqueous solutions also contain H⁺/OH⁻; products depend on reactivity/concentration."),
c("Topic 4 · Extracting metals and equilibria",12,"A student reacts 2.4 g of magnesium with excess hydrochloric acid. Calculate the amount, in moles, of magnesium used. Ar(Mg)=24.","Moles = mass ÷ Mr = 2.4÷24=0.10 mol."),
s("Topic 2 · States of matter and mixtures",12,"Describe how paper chromatography can be used to separate a mixture of dyes and explain how an Rf value is calculated.","Draw pencil baseline; spot sample; place in solvent below baseline; solvent rises and separates dyes; mark solvent front. Rf = distance moved by dye ÷ distance moved by solvent front."),
l("Topic 4 · Extracting metals and equilibria",14,"Explain why aluminium is extracted by electrolysis rather than reduction with carbon, and describe one environmental or economic consequence.","Aluminium is more reactive than carbon, so carbon cannot reduce aluminium oxide; electrolysis requires large electrical energy and molten cryolite lowers melting point. Discuss electricity cost/emissions and recycling."),
l("Topic 4 · Extracting metals and equilibria",14,"A reversible reaction is exothermic in the forward direction. Explain how temperature, pressure and a catalyst affect the position of equilibrium and reaction rate.","Increasing temperature favours endothermic reverse reaction; pressure favours side with fewer gas molecules; catalyst increases rate of forward and reverse reactions equally and does not change equilibrium position. Apply to equilibrium."),
];

const f2:Item[]=[
m("Topic 6 · Groups in the periodic table","Which property is typical of Group 1 metals?",["They form 2+ ions","They become less reactive down the group","They react with water to form alkaline solutions","They are unreactive gases"],2),
s("Topic 6 · Groups in the periodic table",9,"Describe the trend in reactivity down Group 1 and explain why it occurs.","Reactivity increases down group; outer electron is further from nucleus and more shielded; attraction weaker; electron lost more easily."),
c("Topic 7 · Rates of reaction and energy changes",8,"A reaction produces 60 cm³ of gas in 30 seconds. Calculate the mean rate of gas production in cm³/s.","60÷30=2 cm³/s."),
l("Topic 8 · Fuels and Earth science",10,"Explain how fractional distillation separates crude oil into useful fractions.","Crude oil heated/vaporised; vapours enter fractionating column with temperature gradient; hydrocarbons condense at different heights according to boiling points; fractions collected and used."),
s("Topic 6 · Groups in the periodic table",10,"Explain the trend in reactivity down Group 7 and describe the displacement reaction when chlorine is added to potassium bromide solution.","Reactivity decreases down group because outer shell further/shielded and attraction for gained electron weaker. Chlorine displaces bromine; bromide ions oxidised to bromine; chlorine reduced to chloride."),
l("Topic 7 · Rates of reaction and energy changes",10,"Explain how increasing temperature changes the rate of a chemical reaction using collision theory.","Particles have greater kinetic energy; move faster; collide more often; larger proportion have energy equal to or above activation energy; more successful collisions per second."),
c("Topic 7 · Rates of reaction and energy changes",12,"A reaction starts with 100 g of reactants. After 40 seconds, 28 g of product has formed. Calculate the mean rate of product formation in g/s.","28÷40=0.70 g/s."),
s("Topic 9 · Separate chemistry 2",12,"Describe how drinking water is made potable from fresh water and explain why potable water is not necessarily pure water.","Screen/filter to remove solids; sedimentation; sterilisation by chlorine/UV/ozone. Potable means safe to drink, may contain dissolved substances; pure water contains only water molecules."),
l("Topic 8 · Fuels and Earth science",14,"Explain how the composition of Earth's atmosphere has changed over time and describe the evidence and processes involved.","Early atmosphere from volcanic activity; carbon dioxide reduced by photosynthesis and oceans/carbonate formation; oxygen increased due to photosynthesis; current atmosphere mostly nitrogen and oxygen. Include evidence/uncertainty."),
l("Topic 7 · Rates of reaction and energy changes",14,"Evaluate methods a manufacturer could use to reduce the environmental impact of burning fossil fuels while maintaining energy supply.","Consider efficiency, carbon capture, renewables, nuclear, fuel switching, demand reduction, reliability, cost, emissions and land/resource impacts; reach a balanced conclusion."),
];

const h1:Item[]=[
m("Topic 1 · Key concepts in chemistry","Which statement about isotopes is correct?",["They have different proton numbers","They have the same number of neutrons","They have the same proton number but different neutron numbers","They have different electron shells only"],2),
s("Topic 1 · Key concepts in chemistry",9,"Explain how mass spectrometry can be used to determine the relative atomic mass of an element.","Atoms are ionised; ions accelerated and separated by mass-to-charge ratio; detector measures abundance; weighted mean of isotopic masses using relative abundances gives Ar."),
c("Topic 1 · Key concepts in chemistry",8,"Calculate the percentage by mass of oxygen in magnesium oxide, MgO. Ar(Mg)=24, Ar(O)=16.","Mr=40; percentage oxygen=16/40×100=40%."),
l("Topic 3 · Chemical changes",10,"Explain how the electrolysis of aqueous copper(II) sulfate works using inert electrodes. Include the products at each electrode and the half-equations.","Cu²⁺ gains electrons at cathode: Cu²⁺+2e⁻→Cu. OH⁻/water oxidised at anode: 4OH⁻→O₂+2H₂O+4e⁻. Copper deposited, oxygen released; sulfate remains."),
s("Topic 1 · Key concepts in chemistry",10,"Explain how covalent bonding forms and why simple molecular substances often have low boiling points.","Atoms share pairs of electrons to achieve stable outer shells; strong covalent bonds within molecules but weak intermolecular forces between molecules; little energy needed to overcome intermolecular forces."),
l("Topic 4 · Extracting metals and equilibria",10,"Explain how the reactivity series predicts displacement reactions and the extraction method used for metals.","More reactive metals displace less reactive metals from compounds; metals below carbon can be reduced by carbon; metals above carbon require electrolysis; link to cost/energy."),
c("Topic 1 · Key concepts in chemistry",12,"Calculate the mass of 0.25 mol of sodium carbonate, Na₂CO₃. Ar(Na)=23, C=12, O=16.","Mr=2×23+12+3×16=106; mass=n×Mr=0.25×106=26.5 g."),
s("Topic 3 · Chemical changes",12,"Describe how to carry out a titration to determine the concentration of an acid using a standard alkali.","Use pipette for fixed alkali volume; add indicator; titrate acid from burette to endpoint; repeat to obtain concordant titres; use mean titre and balanced equation to calculate concentration."),
l("Topic 4 · Extracting metals and equilibria",14,"For the Haber process, explain how changing temperature and pressure affects equilibrium yield and rate, and why industrial conditions are a compromise.","N₂+3H₂⇌2NH₃ exothermic. Lower temperature favours ammonia but slows rate; higher pressure favours fewer gas moles/right and increases rate but costs more; catalyst increases rate without shifting equilibrium. Explain compromise and recycling unreacted gases."),
l("Topic 5 · Separate chemistry 1",14,"Evaluate the use of life-cycle assessment when comparing two materials for a product, such as aluminium and plastic packaging.","Consider raw material extraction, manufacture, transport, use, disposal/recycling, energy/water/emissions and uncertainty in weighting impacts. Explain why full life cycle matters and reach a justified conclusion."),
];

const h2:Item[]=[
m("Topic 6 · Groups in the periodic table","Which halogen is displaced when chlorine is bubbled through potassium iodide solution?",["Fluorine","Chlorine","Bromine","Iodine"],3),
s("Topic 6 · Groups in the periodic table",9,"Explain why the halogens become less reactive down Group 7 using atomic structure.","Atoms gain an electron in reactions; down group, outer shell further from nucleus and more shielding; attraction for incoming electron weaker; electron gained less readily."),
c("Topic 7 · Rates of reaction and energy changes",8,"A reaction mixture loses 18 g of mass in 3 minutes as a gas escapes. Calculate the mean rate of mass loss in g/s.","3 minutes=180 s; rate=18÷180=0.10 g/s."),
l("Topic 7 · Rates of reaction and energy changes",10,"Explain how a catalyst increases reaction rate in terms of activation energy and reaction pathways.","Catalyst provides an alternative pathway with lower activation energy; a greater fraction of particles have sufficient energy; more successful collisions per second; catalyst unchanged overall."),
s("Topic 8 · Fuels and Earth science",10,"Explain how cracking converts long-chain hydrocarbons into more useful products and why it is economically useful.","Vaporise long-chain hydrocarbons and pass over hot catalyst/steam; thermal decomposition forms shorter alkanes and alkenes; products more useful as fuels and chemical feedstocks; meets demand."),
l("Topic 9 · Separate chemistry 2",10,"Explain how nitrogen oxides and sulfur dioxide contribute to air pollution and describe ways to reduce their emissions.","Nitrogen oxides from high-temperature engines; sulfur dioxide from sulfur impurities in fuels; acid rain/respiratory impacts; catalytic converters, low-sulfur fuels and flue-gas desulfurisation reduce emissions."),
c("Topic 7 · Rates of reaction and energy changes",12,"A 50 cm³ sample of acid reacts with excess magnesium. The gas volume rises from 0 to 96 cm³ in 80 seconds. Calculate the mean rate of gas production.","96÷80=1.2 cm³/s."),
s("Topic 6 · Groups in the periodic table",12,"Describe the reactions of lithium, sodium and potassium with water and explain the trend in vigour.","All form metal hydroxide and hydrogen; fizzing and movement; vigour increases down group as outer electron is lost more easily due to distance and shielding."),
l("Topic 7 · Rates of reaction and energy changes",14,"A student investigates how concentration affects the rate of reaction between hydrochloric acid and calcium carbonate. Evaluate the method and suggest improvements to obtain reliable data.","Measure gas volume or mass loss over time; vary concentration only; control mass/surface area of carbonate, acid volume, temperature; repeat; use initial gradient; identify gas-tight apparatus and timing limitations."),
l("Topic 9 · Separate chemistry 2",14,"Evaluate strategies for reducing the environmental impact of extracting and using finite metal resources.","Discuss recycling, reuse, design for disassembly, lower-grade ores, bioleaching/phytomining, energy use, land disturbance, cost, product quality and supply security. Reach a balanced conclusion."),
];
export const PEARSON_EDX_GCSE_CHEMISTRY_FULL_MOCKS:OriginalMockBlueprint[]=[
buildPaper("Foundation",1,f1),buildPaper("Foundation",2,f2),
buildPaper("Higher",1,h1),buildPaper("Higher",2,h2),
];
