import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const energy=[
 ["a moving car","kinetic energy","chemical energy","nuclear energy","elastic potential energy","A moving object has a kinetic energy store because of its motion."],
 ["a stretched spring","elastic potential energy","gravitational potential energy","thermal energy only","magnetic energy","A stretched or compressed spring stores elastic potential energy."],
 ["a hot cup of tea","thermal energy","kinetic energy only","chemical energy","nuclear energy","A hot object has energy in its thermal store."],
 ["a battery before use","chemical energy","sound energy","elastic potential energy","gravitational potential energy","A battery stores energy chemically and can transfer it electrically in a circuit."],
 ["a raised book","gravitational potential energy","kinetic energy","magnetic energy","nuclear energy","An object raised in a gravitational field gains gravitational potential energy."],
 ["a lamp connected to a cell","energy is transferred electrically from the cell to the lamp","energy is created inside the lamp","the cell transfers energy by conduction only","energy is destroyed as light is emitted","Energy is transferred electrically through the circuit and dissipated by the lamp."],
 ["an efficient motor","transfers a greater proportion of input energy usefully","creates energy from nothing","has no energy dissipated to the surroundings","uses more energy than it receives","Efficiency is the ratio of useful energy output to total energy input."],
 ["power","is the rate of energy transfer or work done","is the total energy stored in an object","is force multiplied by time","is mass divided by volume","Power measures how quickly energy is transferred or work is done."],
 ["work done by a force","is force multiplied by distance moved in the direction of the force","is mass multiplied by acceleration","is power divided by time","is energy divided by mass","Work done = force × distance moved in the direction of the force."],
 ["a thermal insulator","reduces the rate of energy transfer by heating","increases energy transfer by conduction","creates thermal energy","stops all energy transfer permanently","Insulation reduces the rate of energy transfer, but does not make it exactly zero."],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3,why]=energy[i];add("Energy","energy-stores-transfers-and-efficiency","AQA 8463 Topic 1: energy","Identify energy stores and explain energy transfer, work and power.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],why);}

const electricity=[
 ["electric current","the rate of flow of electric charge","the energy transferred per unit charge","the opposition to current","the power transferred per second","Current is charge flow per unit time: I = Q ÷ t."],
 ["potential difference","the energy transferred per unit charge","the number of electrons in a wire","the rate of flow of charge","the resistance multiplied by time","Potential difference is the energy transferred per coulomb of charge."],
 ["resistance","is the ratio of potential difference to current","is current divided by time","is charge multiplied by potential difference","is energy divided by mass","Ohm's law gives resistance as potential difference divided by current."],
 ["a 12 V supply across a 4 Ω resistor","3 A","48 A","0.33 A","8 A","Current = potential difference ÷ resistance = 12 ÷ 4 = 3 A."],
 ["a current of 2 A flowing for 15 s","30 C","7.5 C","17 C","0.13 C","Charge = current × time = 2 × 15 = 30 C."],
 ["two identical resistors in series","the total resistance is the sum of the individual resistances","the total resistance is less than either resistor","the current is divided between branches","the potential difference across each is always zero","In series, resistances add and the same current flows through each component."],
 ["components in parallel","have the same potential difference across each branch","have the same current in every branch","must have equal resistance","cannot be switched independently","Each branch in a parallel circuit has the same potential difference as the supply."],
 ["a fuse","melts and breaks the circuit if the current becomes too large","increases current during a fault","stores charge for later use","reduces resistance to zero","A fuse protects a circuit by melting when excessive current heats it."],
 ["a thermistor","usually has lower resistance as its temperature increases","has constant resistance at all temperatures","has resistance that increases only when light intensity rises","produces current without a potential difference","An NTC thermistor's resistance decreases as temperature increases."],
 ["a diode","allows current to flow mainly in one direction","allows equal current in both directions under all conditions","stores electrical charge like a capacitor","converts alternating current to sound","A diode conducts in its forward direction and has high resistance in reverse bias."],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3,why]=electricity[i];add("Electricity","current-potential-difference-and-circuits","AQA 8463 Topic 2: electricity","Apply circuit equations and explain current, potential difference and resistance.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],why);}

const particle=[
 ["a solid","has particles close together that vibrate about fixed positions","has particles far apart moving randomly","has no particle motion at any temperature","has particles that flow past each other"],
 ["a gas","has particles far apart moving rapidly and randomly","has particles fixed in a regular lattice","has a fixed shape and volume","has particles that cannot collide"],
 ["increasing the temperature of a gas","increases the average kinetic energy of its particles","decreases the average kinetic energy of its particles","reduces the number of particles","makes the particles larger"],
 ["density","is mass divided by volume","is volume divided by mass","is force divided by area","is energy divided by time"],
 ["specific heat capacity","is the energy needed to raise the temperature of 1 kg by 1°C","is the energy needed to change state at constant temperature","is the temperature at which a liquid boils","is the power transferred by a heater"],
 ["specific latent heat","is the energy needed to change the state of 1 kg without changing its temperature","is the energy needed to raise 1 kg by 1°C","is the energy transferred per second","is the force per unit area"],
 ["gas pressure in a sealed container","is caused by gas particles colliding with the container walls","is caused by particles remaining stationary","is independent of particle speed","is caused only by gravity"],
 ["increasing the temperature of a gas at constant volume","increases pressure because particles collide with the walls more frequently and harder","decreases pressure because particles slow down","has no effect on pressure","reduces the number of particles"],
 ["melting","is a change from solid to liquid","is a change from liquid to gas","is a change from gas to liquid","is a chemical reaction that always creates a new substance"],
 ["evaporation","can occur at the surface of a liquid below its boiling point","occurs only at the boiling point throughout the liquid","is the same as freezing","always requires the liquid to reach 100°C"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=particle[i];add("Particle model of matter","states-density-and-internal-energy","AQA 8463 Topic 3: particle model of matter","Explain particle arrangements, density, internal energy and changes of state.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const atomic=[
 ["alpha radiation","is a helium nucleus containing two protons and two neutrons","is an electron emitted from the nucleus","is an electromagnetic wave","is a neutron with no charge"],
 ["beta-minus radiation","is a fast-moving electron emitted from the nucleus","is a helium nucleus","is a gamma photon","is a proton emitted from the electron shell"],
 ["gamma radiation","is electromagnetic radiation emitted by an unstable nucleus","is a stream of helium nuclei","is a stream of electrons","is a sound wave"],
 ["half-life","is the time taken for the number of undecayed nuclei or activity to halve","is the time taken for every nucleus to decay","is the time taken for activity to become zero","is the time taken for mass to double"],
 ["background radiation","comes from natural and human-made sources and must be considered in measurements","is produced only by the radioactive source in an experiment","is always zero outdoors","is identical to the half-life"],
 ["the range of alpha radiation","is strongly ionising but has a short range and is stopped by paper","is weakly ionising and passes through thick lead","has the greatest range in air","is stopped only by concrete walls"],
 ["the penetrating power of gamma radiation","is highly penetrating and is reduced by thick lead or concrete","is stopped by paper","has a charge of +2","has the shortest range in air"],
 ["nuclear fission","is the splitting of a large unstable nucleus into smaller nuclei, releasing energy","is the joining of two small nuclei","is the loss of electrons from an atom","is the chemical burning of a fuel"],
 ["nuclear fusion","is the joining of small nuclei to form a larger nucleus, releasing energy","is the splitting of a large nucleus","is the transfer of electrons between atoms","is the decay of an unstable isotope into alpha particles only"],
 ["a radioactive decay event","is random and cannot be predicted for an individual nucleus","can be predicted exactly for each nucleus","is caused only by changes in temperature","always changes the number of electrons but not the nucleus"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=atomic[i];add("Atomic structure","radioactivity-and-nuclear-energy","AQA 8463 Topic 4: atomic structure","Describe nuclear radiation, radioactive decay, fission and fusion.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const forces=[
 ["speed","is distance travelled divided by time taken","is change in velocity divided by time","is force divided by mass","is displacement multiplied by time"],
 ["acceleration","is change in velocity divided by time taken","is distance divided by time","is mass multiplied by velocity","is force multiplied by distance"],
 ["a 2 kg trolley accelerating at 4 m/s²","has a resultant force of 8 N","has a resultant force of 2 N","has a resultant force of 6 N","has a resultant force of 16 N"],
 ["a falling object at terminal velocity","has weight balanced by air resistance, so resultant force is zero","has no weight","has no air resistance","continues accelerating at 9.8 m/s²"],
 ["momentum","is mass multiplied by velocity","is mass divided by velocity","is force multiplied by distance","is energy divided by time"],
 ["a seat belt","increases the time taken for momentum to change, reducing average force","decreases the collision time to reduce force","increases the passenger's mass","removes the passenger's momentum instantly"],
 ["work done","is force multiplied by distance moved in the direction of the force","is force multiplied by time","is mass divided by acceleration","is current multiplied by resistance"],
 ["a spring within its limit of proportionality","extends in direct proportion to the force applied","extends by the same amount for every force","has no restoring force","cannot store elastic potential energy"],
 ["a resultant force of zero","means an object remains at rest or continues at constant velocity","means an object must be stationary","means an object must accelerate","means all forces act in the same direction"],
 ["a vector quantity","has both magnitude and direction","has magnitude only","has direction but no magnitude","is always measured in kilograms"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=forces[i];add("Forces","motion-newtons-laws-and-momentum","AQA 8463 Topic 5: forces","Apply motion equations, Newton's laws, momentum and force-extension relationships.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const waves=[
 ["a transverse wave","has oscillations perpendicular to the direction of energy transfer","has oscillations parallel to energy transfer","cannot transfer energy","requires particles to move with the wave"],
 ["a longitudinal wave","has oscillations parallel to the direction of energy transfer","has oscillations perpendicular to energy transfer","cannot travel through solids","has no compressions or rarefactions"],
 ["wave speed","equals frequency multiplied by wavelength","equals frequency divided by wavelength","equals wavelength divided by time squared","equals amplitude multiplied by time"],
 ["a 5 Hz wave with wavelength 2 m","travels at 10 m/s","travels at 2.5 m/s","travels at 7 m/s","travels at 0.4 m/s"],
 ["reflection","is when a wave bounces off a surface","is when a wave changes speed entering a new medium","is when a wave is absorbed completely","is when a wave changes frequency because of a source moving"],
 ["refraction","occurs when a wave changes speed as it enters a different medium","occurs only when a wave is absorbed","is the same as diffraction","requires a mirror"],
 ["ultrasound","is a sound wave with frequency above 20 kHz","is an electromagnetic wave with a frequency below visible light","is a transverse wave in a vacuum","cannot be reflected"],
 ["infrared radiation","is emitted by warm objects and can be detected by thermal imaging","is used only for X-ray imaging","has the highest frequency in the electromagnetic spectrum","is a type of sound wave"],
 ["gamma rays","have the highest frequency and shortest wavelength in the electromagnetic spectrum","have the lowest frequency and longest wavelength","are longitudinal mechanical waves","cannot travel through a vacuum"],
 ["the electromagnetic spectrum","contains transverse waves that all travel at the same speed in a vacuum","contains only longitudinal waves","requires air to transmit energy","has one fixed frequency for all waves"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=waves[i];add("Waves","wave-properties-and-electromagnetic-spectrum","AQA 8463 Topic 6: waves","Explain wave properties, wave equations and electromagnetic radiation.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const magnetism=[
 ["a current-carrying wire","produces a magnetic field around the wire","destroys nearby magnetic fields","produces only an electric field","has no effect unless it is superconducting"],
 ["a solenoid","produces a magnetic field similar to a bar magnet","has no north or south pole","cannot attract iron","works only when made from a permanent magnet"],
 ["the motor effect","is the force on a current-carrying conductor in a magnetic field","is the production of sound by a magnet","is the attraction between two uncharged plastic rods","is the conversion of heat into light"],
 ["electromagnetic induction","occurs when a changing magnetic field induces a potential difference","occurs only when a magnet is stationary near a coil","requires a battery to be connected to the coil","cannot occur in a generator"],
 ["a transformer","uses electromagnetic induction to change an alternating potential difference","works only with direct current","changes frequency but cannot change voltage","creates energy from nothing"],
 ["a step-up transformer","has more turns on the secondary coil than the primary coil","has fewer turns on the secondary coil","has no primary coil","always reduces potential difference"],
 ["the magnetic field around a bar magnet","is strongest near its poles","is strongest halfway between its poles","has no direction","is identical to an electric field"],
 ["a generator","uses electromagnetic induction to transfer kinetic energy into electrical energy","uses a battery to create energy from nothing","converts electrical energy into chemical energy only","works without a changing magnetic field"],
 ["the direction of the motor effect force","can be found using Fleming's left-hand rule","is found using the right-hand rule for generators","is always parallel to the current","is independent of magnetic field direction"],
 ["a magnetic material","can be magnetised by aligning magnetic domains","contains no domains","cannot be attracted by a magnet","always repels a permanent magnet"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=magnetism[i];add("Magnetism and electromagnetism","magnetic-fields-motors-and-induction","AQA 8463 Topic 7: magnetism and electromagnetism","Explain magnetic fields, the motor effect, generators and transformers.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const space=[
 ["a planet","orbits a star and does not produce energy by nuclear fusion","produces its own light by nuclear fusion","is always larger than its star","has no gravitational attraction"],
 ["a star","releases energy through nuclear fusion in its core","shines only by reflecting light from planets","is made entirely of liquid rock","has no mass"],
 ["a Sun-like star","can expand into a red giant and later become a white dwarf","always becomes a black hole directly","never changes during its lifetime","becomes a neutron star after every supernova"],
 ["a massive star","may end in a supernova and leave a neutron star or black hole","always becomes a white dwarf without a supernova","cannot fuse elements","has no main sequence stage"],
 ["red-shift","is an increase in observed wavelength when a light source moves away","is a decrease in wavelength when a source moves away","occurs only in sound waves","means the source has stopped emitting light"],
 ["the expanding Universe","is supported by observations that distant galaxies are generally red-shifted","means all galaxies are moving towards Earth","is disproved by the cosmic microwave background","shows that gravity does not exist"],
 ["a satellite in circular orbit","is continually accelerating because its velocity direction changes","has zero resultant force because its speed is constant","moves without gravity acting on it","has no kinetic energy"],
 ["gravitational field strength","is force per unit mass","is mass per unit volume","is energy transferred per unit charge","is distance travelled per unit time"],
 ["the Big Bang model","describes the Universe expanding from an extremely hot, dense early state","describes a star exploding inside a static Universe","states that the Universe is not changing","explains the formation of Earth only"],
 ["the Solar System","contains the Sun and objects held in orbit by its gravitational attraction","contains only planets and no smaller objects","has no dwarf planets or asteroids","is located outside the Milky Way"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=space[i];add("Space physics","solar-system-stars-and-expanding-universe","AQA 8463 Topic 8: space physics","Explain the Solar System, stellar evolution and evidence for an expanding Universe.",
 `Which statement about ${term} is correct?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const practical=[
 ["measuring specific heat capacity","measure the energy supplied and temperature change for a known mass of material","measure only the colour of the material","change the mass and power at the same time","use no temperature measurements"],
 ["investigating resistance of a wire","change the wire length while keeping material, thickness and temperature controlled","change length, thickness and temperature together","measure the mass of the wire only","use an open circuit"],
 ["determining density of an irregular solid","measure its mass and use water displacement to find its volume","measure its length only","calculate volume from its colour","heat it until it melts"],
 ["investigating acceleration","measure distance and time or use light gates to determine motion","measure only the object's mass","change the force and mass without recording either","use a thermometer to measure speed"],
 ["investigating waves in a ripple tank","measure wavelength and frequency to calculate wave speed","measure the mass of the water only","change frequency and depth without recording them","measure the temperature of the lamp"],
 ["a fair test","changes one independent variable while controlling other relevant variables","changes every variable simultaneously","uses no repeats","does not measure a dependent variable"],
 ["repeating readings","helps identify anomalies and calculate a more reliable mean","guarantees that all errors disappear","makes control variables unnecessary","means only the largest result is kept"],
 ["anomalous data","does not fit the pattern of the other results and should be investigated","is always the mean","must be changed to fit the expected result","is the same as systematic error"],
 ["a line graph","is suitable for showing a relationship between two continuous variables","is only for unordered categories","cannot show a trend","always proves causation"],
 ["a control variable","is a factor kept the same so the effect of the independent variable can be isolated","is the variable deliberately changed","is the result measured","is a variable that cannot affect the outcome"],
] as const;
for(let i=0;i<10;i++){const [term,correct,d1,d2,d3]=practical[i];const topics=["Energy","Electricity","Particle model of matter","Forces","Waves","Energy","Electricity","Forces","Waves","Atomic structure"];const refs=["Topic 1: energy","Topic 2: electricity","Topic 3: particle model of matter","Topic 5: forces","Topic 6: waves","AQA Physics: working scientifically","AQA Physics: working scientifically","AQA Physics: working scientifically","AQA Physics: working scientifically","AQA Physics: working scientifically"];add(topics[i],"required-practicals-and-working-scientifically",`AQA 8463 ${refs[i]}`,"Apply practical methods, variables, data handling and evaluation.",
 `In a physics investigation involving ${term}, which approach is most appropriate?`,correct,[d1,d2,d3],`${correct.charAt(0).toUpperCase()+correct.slice(1)}.`);}

const calculations=[
 ["a 2 kg object raised 5 m (take g = 10 N/kg)","has 100 J of gravitational potential energy","has 10 J of gravitational potential energy","has 25 J of gravitational potential energy","has 50 J of gravitational potential energy","GPE = mass × gravitational field strength × height = 2 × 10 × 5 = 100 J.","Energy"],
 ["a 4 kg object moving at 3 m/s","has 18 J of kinetic energy","has 12 J of kinetic energy","has 36 J of kinetic energy","has 6 J of kinetic energy","Kinetic energy = ½mv² = 0.5 × 4 × 3² = 18 J.","Energy"],
 ["a device transfers 600 J in 20 s","has a power of 30 W","has a power of 120 W","has a power of 12 W","has a power of 0.03 W","Power = energy transferred ÷ time = 600 ÷ 20 = 30 W.","Energy"],
 ["a machine transfers 200 J usefully from 500 J supplied","has an efficiency of 40%","has an efficiency of 60%","has an efficiency of 250%","has an efficiency of 2.5%","Efficiency = useful output ÷ total input × 100 = 200 ÷ 500 × 100 = 40%.","Energy"],
 ["a sample has mass 150 g and volume 50 cm³","has a density of 3 g/cm³","has a density of 7.5 g/cm³","has a density of 0.33 g/cm³","has a density of 200 g/cm³","Density = mass ÷ volume = 150 ÷ 50 = 3 g/cm³.","Particle model of matter"],
 ["a 12 V supply drives a current of 3 A","has a resistance of 4 Ω","has a resistance of 36 Ω","has a resistance of 9 Ω","has a resistance of 0.25 Ω","Resistance = potential difference ÷ current = 12 ÷ 3 = 4 Ω.","Electricity"],
 ["a current of 0.5 A flows for 20 s","transfers 10 C of charge","transfers 40 C of charge","transfers 0.025 C of charge","transfers 20.5 C of charge","Charge = current × time = 0.5 × 20 = 10 C.","Electricity"],
 ["a wave has frequency 5 Hz and wavelength 2 m","travels at 10 m/s","travels at 2.5 m/s","travels at 7 m/s","travels at 0.4 m/s","Wave speed = frequency × wavelength = 5 × 2 = 10 m/s.","Waves"],
 ["a 3 kg object moves at 4 m/s","has momentum of 12 kg m/s","has momentum of 7 kg m/s","has momentum of 1.33 kg m/s","has momentum of 36 kg m/s","Momentum = mass × velocity = 3 × 4 = 12 kg m/s.","Forces"],
 ["a resultant force of 30 N acts on a 5 kg object","produces an acceleration of 6 m/s²","produces an acceleration of 150 m/s²","produces an acceleration of 25 m/s²","produces an acceleration of 0.17 m/s²","Newton's second law: acceleration = force ÷ mass = 30 ÷ 5 = 6 m/s².","Forces"],
] as const;
for(let i=0;i<10;i++){const [context,correct,d1,d2,d3,why,topic]=calculations[i];add(topic,"equation-use-and-quantitative-skills",`AQA 8463 Topic: ${topic.toLowerCase()}`,"Select and apply the correct physics equation with consistent units.",
 `A student considers ${context}. Which result is correct?`,correct,[d1,d2,d3],why);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`AQA-8463-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Physics",examBoard:"AQA",specificationCode:"8463",specificationVersion:"AQA GCSE Physics 8463",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const AQA_GCSE_PHYSICS_8463_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const AQA_GCSE_PHYSICS_8463_QUESTION_COUNT=AQA_GCSE_PHYSICS_8463_QUESTIONS.length;
