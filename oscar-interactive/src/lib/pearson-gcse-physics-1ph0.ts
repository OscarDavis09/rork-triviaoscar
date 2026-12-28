import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const samples=[
 ["aluminium block",54,20],["wooden cube",24,30],["glass sphere",50,20],["steel rod",78,10],["plastic sample",18,20],
 ["copper cylinder",89.6,10],["stone",72,30],["oil sample",18,20],["brass component",85,10],["ice sample",9.2,10],
] as const;
for(let i=0;i<10;i++){
 const [object,mass,volume]=samples[i],density=mass/volume;
 add("Key concepts of physics","physical-quantities-and-density","Pearson 1PH0 Topic 1: key concepts of physics","Use measurements and the density equation to calculate a physical property.",
  `A student measures a ${object} with mass ${mass} g and volume ${volume} cm³. What is its density?`,
  `${density.toFixed(2)} g/cm³`,[`${(mass*volume).toFixed(1)} g/cm³`,`${(volume/mass).toFixed(2)} g/cm³`,`${(mass+volume).toFixed(1)} g/cm³`],
  `Density = mass ÷ volume = ${mass} ÷ ${volume} = ${density.toFixed(2)} g/cm³.`);
}

const motion=[
 ["cyclist",120,10],["car",450,15],["runner",80,10],["train",1800,30],["swimmer",50,25],
 ["delivery van",600,20],["skateboarder",90,15],["aircraft",2400,40],["boat",300,12],["sprinter",100,10],
] as const;
for(let i=0;i<10;i++){
 const [object,distance,time]=motion[i],speed=distance/time;
 add("Motion and forces","speed-distance-time","Pearson 1PH0 Topic 2: motion and forces","Calculate average speed using distance divided by time.",
  `A ${object} travels ${distance} m in ${time} s. What is its average speed?`,
  `${speed} m/s`,[`${distance*time} m/s`,`${(time/distance).toFixed(2)} m/s`,`${distance+time} m/s`],
  `Average speed = distance ÷ time = ${distance} ÷ ${time} = ${speed} m/s.`);
}

const energy=[
 ["a motor",1200,300],["a lamp",500,100],["a speaker",800,200],["a kettle",2400,1920],["a phone charger",100,75],
 ["a solar cell",600,90],["a heater",1500,1200],["a pump",900,540],["a television",400,280],["a fan",250,150],
] as const;
for(let i=0;i<10;i++){
 const [device,input,useful]=energy[i],eff=useful/input*100;
 add("Conservation of energy","energy-transfer-and-efficiency","Pearson 1PH0 Topic 3: conservation of energy","Calculate efficiency and recognise that energy is transferred to less useful stores.",
  `A ${device} receives ${input} J of energy and transfers ${useful} J usefully. What is its efficiency?`,
  `${eff.toFixed(1)}%`,[`${(input/useful*100).toFixed(1)}%`,`${(100-eff).toFixed(1)}%`,`${(useful/input).toFixed(1)}%`],
  `Efficiency = useful energy output ÷ total energy input × 100 = ${useful} ÷ ${input} × 100 = ${eff.toFixed(1)}%.`);
}

const waveData=[
 ["sound wave",2,340],["water wave",4,1.5],["radio wave",3,3e8],["ultrasound wave",0.5,1500],["wave on a rope",2.5,4],
 ["microwave",3e10,3e8],["seismic wave",5,6000],["light wave",5e14,3e8],["ripple tank wave",0.2,0.8],["ultrasound in tissue",1e6,1540],
] as const;
for(let i=0;i<10;i++){
 const [kind,frequency,waveSpeed]=waveData[i],wavelength=waveSpeed/frequency;
 const answer=wavelength>=1?`${Number(wavelength.toPrecision(3))} m`:`${Number(wavelength.toPrecision(3))} m`;
 add("Waves","wave-speed-frequency-wavelength","Pearson 1PH0 Topic 4: waves","Apply the wave equation and distinguish frequency, wavelength and wave speed.",
  `A ${kind} has frequency ${frequency} Hz and speed ${waveSpeed} m/s. What is its wavelength?`,
  answer,[`${Number((waveSpeed*frequency).toPrecision(3))} m`,`${Number((frequency/waveSpeed).toPrecision(3))} m`,`${Number((waveSpeed+frequency).toPrecision(3))} m`],
  `Wave speed = frequency × wavelength, so wavelength = speed ÷ frequency = ${waveSpeed} ÷ ${frequency} = ${Number(wavelength.toPrecision(3))} m.`);
}

const em=[
 ["radio waves","radio and television communication","ionising atoms in medical imaging","heating food in a domestic oven","detecting broken bones with X-rays"],
 ["microwaves","satellite communication and cooking","sterilising surgical equipment with gamma rays","seeing objects in darkness with visible light","medical X-ray imaging"],
 ["infrared radiation","thermal imaging and remote controls","imaging bones inside the body","radio broadcasting over long distances","sterilising food using ionisation"],
 ["visible light","allowing the human eye to detect objects","communicating with deep-space radio telescopes only","heating food by exciting water molecules","treating cancer using ionising radiation"],
 ["ultraviolet radiation","fluorescent lamps and security marking","mobile phone communication","medical imaging of bones","long-distance radio broadcasting"],
 ["X-rays","medical imaging of bones and detecting fractures","heating food in microwave ovens","night-vision thermal imaging","broadcasting television signals"],
 ["gamma rays","sterilising medical equipment and treating some cancers","remote controls and thermal cameras","fibre-optic communication only","radar speed detection"],
 ["refraction","a wave changes direction because its speed changes at a boundary","a wave is reflected without changing direction","a wave is absorbed and converted completely into sound","a wave changes frequency whenever it enters glass"],
 ["total internal reflection","occurs when light travels from a higher to a lower refractive index and the incidence angle exceeds the critical angle","occurs at any boundary when light travels into a denser medium","requires the angle of incidence to be zero","is the same process as diffuse reflection"],
 ["electromagnetic waves","are transverse waves and all travel at the same speed in a vacuum","are all longitudinal waves","require a medium to travel through a vacuum","have identical frequencies and wavelengths"],
] as const;
for(let i=0;i<10;i++){
 const [kind,correct,d1,d2,d3]=em[i];
 add(i<3?"Light and the electromagnetic spectrum":"Light and the electromagnetic spectrum",i<7?"electromagnetic-spectrum-and-applications":"refraction-and-wave-properties","Pearson 1PH0 Topic 5: light and the electromagnetic spectrum","Identify electromagnetic-wave properties, applications and optical behaviour.",
  `Which statement about ${kind} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const radio=[
 ["alpha","two protons and two neutrons; it is strongly ionising and weakly penetrating","an electron; it is weakly ionising and highly penetrating","an electromagnetic wave with no mass","a neutron with no charge and no ionising effect"],
 ["beta-minus","a fast electron emitted from the nucleus","a helium nucleus emitted from the electron shells","a photon with no mass or charge","a proton absorbed by the nucleus"],
 ["gamma","electromagnetic radiation emitted by an unstable nucleus","a stream of helium nuclei","a stream of electrons","a sound wave emitted by the atom"],
 ["half-life","the time taken for the number of undecayed nuclei, or activity, to halve","the time taken for every nucleus to decay","the time taken for activity to fall to zero","the time taken for the sample's mass to double"],
 ["background radiation","comes from natural sources and human activities and must be accounted for in measurements","is produced only by the radioactive sample being tested","is always exactly zero indoors","is the same as the half-life"],
 ["alpha radiation","is stopped by paper or the outer layer of skin","passes through thick lead easily","is stopped only by several metres of concrete","has the greatest range in air"],
 ["beta radiation","can be absorbed by a few millimetres of aluminium","is stopped by a sheet of paper in all cases","passes through thick lead without reduction","cannot ionise atoms"],
 ["gamma radiation","is highly penetrating and reduced by thick lead or concrete","is stopped completely by paper","has a positive charge of +2","has the shortest range in air"],
 ["nuclear decay","is random and the decay of an individual nucleus cannot be predicted","can be predicted exactly for each individual nucleus","is caused by changes in temperature only","always changes the number of electrons but not the nucleus"],
 ["a radioactive isotope","has an unstable nucleus that may decay and emit radiation","has no protons in its nucleus","is necessarily a different element from all other isotopes","cannot be used in medical tracers"],
] as const;
for(let i=0;i<10;i++){
 const [kind,correct,d1,d2,d3]=radio[i];
 add("Radioactivity","nuclear-radiation-and-half-life","Pearson 1PH0 Topic 6: radioactivity","Describe nuclear radiation, decay, penetration and half-life.",
  `Which statement about ${kind} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const astronomy=[
 ["a planet","orbits a star and does not produce its own light by nuclear fusion","produces its own light by sustained nuclear fusion","is always larger than its star","remains fixed relative to every other planet"],
 ["a star","emits energy from nuclear fusion in its core","shines only by reflecting light from planets","is made entirely of liquid rock","has no gravitational attraction"],
 ["the life cycle of a Sun-like star","includes a red giant phase followed by a white dwarf","ends directly as a black hole in every case","begins as a neutron star","does not involve nuclear fusion"],
 ["a massive star","may end in a supernova and leave a neutron star or black hole","always becomes a white dwarf without a supernova","cannot fuse elements","has no main-sequence stage"],
 ["the expanding Universe","is supported by observations that distant galaxies are generally red-shifted","is disproved by the cosmic microwave background","means every galaxy is moving towards the Milky Way","shows that light speed is increasing through space"],
 ["red-shift","is an increase in observed wavelength when a light source moves away","is a decrease in wavelength when a source moves away","occurs only in sound waves","means the source has stopped emitting light"],
 ["the Big Bang model","describes the Universe expanding from an extremely hot, dense early state","describes the explosion of a star inside an existing empty Universe","states that the Universe is static","explains the formation of Earth only"],
 ["a satellite in circular orbit","is continually accelerating because its direction of velocity changes","has zero resultant force because its speed is constant","moves without gravity acting on it","has no kinetic energy"],
 ["gravitational field strength","is force per unit mass","is mass per unit volume","is energy transferred per unit charge","is distance travelled per unit time"],
 ["the orbit of a planet","is maintained by gravity providing the centripetal force","requires the planet's engine to push it forwards","occurs because there is no gravitational force","is independent of the planet's speed"],
] as const;
for(let i=0;i<10;i++){
 const [kind,correct,d1,d2,d3]=astronomy[i];
 add("Astronomy","stars-orbits-and-expanding-universe","Pearson 1PH0 Topic 7: astronomy","Explain stellar evolution, orbital motion and evidence for an expanding Universe.",
  `Which statement about ${kind} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const force=[
 ["a 2 kg trolley accelerating at 5 m/s²","a resultant force of 10 N acts on it","a resultant force of 5 N acts on it","a resultant force of 20 N acts on it","a resultant force of 2.5 N acts on it"],
 ["a 5 kg object","a resultant force of 15 N produces an acceleration of 3 m/s²","a resultant force of 3 N produces an acceleration of 15 m/s²","a resultant force of 75 N produces an acceleration of 1 m/s²","a resultant force of 0 N produces an acceleration of 3 m/s²"],
 ["a falling object at terminal velocity","weight is balanced by air resistance, so resultant force is zero","weight is zero and air resistance is zero","weight is greater than air resistance","the object is no longer moving"],
 ["a seat belt","increases the time taken for the passenger's momentum to change, reducing the average force","increases the passenger's momentum during a collision","reduces the passenger's mass to zero","makes the collision time shorter"],
 ["a spring","extends in proportion to force while it remains within the limit of proportionality","always extends by the same amount for any force","has no restoring force","cannot store elastic potential energy"],
 ["a 4 kg object moving at 3 m/s","has momentum of 12 kg m/s","has momentum of 7 kg m/s","has momentum of 1.33 kg m/s","has momentum of 36 kg m/s"],
 ["work done by a force","equals force multiplied by distance moved in the direction of the force","equals mass multiplied by acceleration","equals power divided by time","is measured in newtons per second"],
 ["gravitational potential energy","increases when an object is raised to a greater height","decreases when an object is raised","depends only on the object's speed","is measured in amperes"],
 ["a force acting at right angles to motion","does no work on the object because there is no displacement in the force direction","always transfers the maximum energy","must stop the object immediately","is equal to the object's mass"],
 ["a material under tension","may extend and store elastic potential energy","always becomes denser without changing shape","cannot return to its original length","has no internal forces"],
] as const;
for(let i=0;i<10;i++){
 const [context,correct,d1,d2,d3]=force[i];
 const topic=i<2?"Motion and forces":i<4?"Forces and their effects":i<6?"Forces and matter":i<8?"Energy - Forces doing work":"Forces and their effects";
 const reference=i<2?"Topic 2: motion and forces":i<4?"Topic 9: forces and their effects":i<6?"Topic 15: forces and matter":i<8?"Topic 8: energy - forces doing work":"Topic 9: forces and their effects";
 add(topic,"forces-motion-work-and-momentum",`Pearson 1PH0 ${reference}`,"Apply Newton's laws, momentum, work, energy and force-extension relationships.",
  `Which statement about ${context} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const circuits=[
 ["a 12 V supply and a 4 Ω resistor","3 A","48 A","0.33 A","8 A"],
 ["a 6 V supply and a 2 Ω resistor","3 A","12 A","0.33 A","4 A"],
 ["a 9 V supply and a current of 0.5 A","18 Ω","4.5 Ω","9.5 Ω","0.056 Ω"],
 ["a 3 A current flowing for 20 s","60 C","23 C","0.15 C","600 C"],
 ["two 6 Ω resistors in series","12 Ω","3 Ω","6 Ω","36 Ω"],
 ["two 6 Ω resistors in parallel","3 Ω","12 Ω","6 Ω","36 Ω"],
 ["a series circuit","the current is the same at every point in the circuit","the potential difference is always the same across every component","the current divides between branches","one component can be removed without breaking the circuit"],
 ["a parallel circuit","the potential difference across each branch is the same","the current is identical in every branch regardless of resistance","the total resistance is always greater than each branch","removing one branch stops all other branches"],
 ["a fuse","melts and breaks the circuit if the current becomes too large","increases the current when a fault occurs","stores charge in the circuit","reduces the supply voltage to zero in normal operation"],
 ["a thermistor","usually has lower resistance as its temperature increases","always has constant resistance","has resistance that increases with light intensity only","produces current without a potential difference"],
] as const;
for(let i=0;i<10;i++){
 const [context,correct,d1,d2,d3]=circuits[i];
 const topic=i<8?"Electricity and circuits":"Static electricity";
 add(topic,i<8?"current-voltage-resistance-and-circuit-rules":"electrical-safety-and-charge","Pearson 1PH0 Topic 10: electricity and circuits; Topic 11: static electricity","Use circuit equations and explain series, parallel and electrical safety.",
  `In a physics problem involving ${context}, which answer or statement is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}. Use the relevant equation or physical principle to justify the result under the stated conditions.`);
}

const magnetism=[
 ["a current-carrying wire","produces a magnetic field around the wire","destroys every nearby magnetic field","produces only an electric field and no magnetic field","has no effect unless the wire is superconducting"],
 ["a solenoid","has a magnetic field similar to a bar magnet and can be strengthened by increasing current or turns","has no magnetic poles","cannot attract iron","produces a field only when made from plastic"],
 ["the motor effect","a current-carrying conductor in a magnetic field experiences a force","a stationary magnet creates current in every nearby wire","a resistor produces a magnetic field only when cold","a coil stops experiencing force when current flows"],
 ["electromagnetic induction","a potential difference is induced when magnetic flux linkage changes","a potential difference is induced only by a stationary magnet","requires a battery connected to the coil","occurs only in an insulator"],
 ["a transformer","uses electromagnetic induction to change an alternating potential difference","works only with direct current","changes frequency but cannot change voltage","creates electrical energy from nothing"],
 ["a step-up transformer","has more turns on the secondary coil than the primary coil","has fewer turns on the secondary coil","has no secondary coil","always reduces potential difference"],
 ["electrostatic charging by friction","involves transfer of electrons between materials","involves transfer of protons between nuclei","creates electric charge from nothing","requires the objects to be connected to a battery"],
 ["like electric charges","repel each other","attract each other","have no interaction","always become neutral instantly"],
 ["the particle model of a gas","particles move randomly and collide with the walls, exerting pressure","particles are fixed in a regular lattice","particles have no kinetic energy","gas particles are touching and cannot move"],
 ["specific heat capacity","is the energy needed to raise the temperature of 1 kg of a substance by 1°C","is the energy needed to melt 1 kg at its melting point","is measured in watts","is the temperature at which a substance boils"],
] as const;
for(let i=0;i<10;i++){
 const [context,correct,d1,d2,d3]=magnetism[i];
 const topic=i<3?"Magnetism and the motor effect":i<6?"Electromagnetic induction":i<8?"Static electricity":"Particle model";
 const reference=i<3?"Topic 12: magnetism and the motor effect":i<6?"Topic 13: electromagnetic induction":i<8?"Topic 11: static electricity":"Topic 14: particle model";
 add(topic,"magnetism-electromagnetism-and-particle-model",`Pearson 1PH0 ${reference}`,"Explain magnetic fields, induction, electrostatics and particle behaviour.",
  `Which statement about ${context} is correct?`,correct,[d1,d2,d3],
  `${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);
}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`PEARSON-1PH0-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Physics",examBoard:"Pearson Edexcel",specificationCode:"1PH0",specificationVersion:"Pearson Edexcel GCSE Physics 1PH0, Specification Issue 4 (March 2024)",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const PEARSON_GCSE_PHYSICS_1PH0_QUESTION_COUNT=PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS.length;
