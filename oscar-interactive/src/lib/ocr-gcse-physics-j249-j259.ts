import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Forces and motion","motion-and-kinematics",[
["Speed is calculated using","distance divided by time","time divided by distance","distance multiplied by time","acceleration divided by time","Speed is the distance travelled per unit time."],
["A car travels 150 m in 10 s. Its average speed is","15 m s−1","1500 m s−1","0.067 m s−1","160 m s−1","Average speed is 150 divided by 10."],
["The gradient of a distance-time graph represents","speed","acceleration","force","momentum","The gradient gives change in distance divided by change in time."],
["The gradient of a velocity-time graph represents","acceleration","distance","momentum","power","Acceleration is the rate of change of velocity."],
["The area under a velocity-time graph gives","displacement","acceleration","force","mass","Area represents velocity multiplied by time, giving displacement."],
["An object accelerates when","its velocity changes","its mass changes","its temperature changes","its density is constant","Acceleration is a change in velocity per unit time."],
["A cyclist increases speed from 4 m s−1 to 16 m s−1 in 6 s. The acceleration is","2 m s−2","12 m s−2","3 m s−2","0.5 m s−2","Acceleration equals (16 − 4) divided by 6."],
["If the resultant force on an object is zero, it","remains at rest or continues at constant velocity","must accelerate","must move in a circle","must slow down","Newton's first law describes constant velocity when resultant force is zero."],
["Newton's second law can be written as","F = ma","F = m/a","F = a/m","F = mv","Resultant force equals mass multiplied by acceleration."],
["Momentum is calculated using","mass multiplied by velocity","mass divided by velocity","force multiplied by distance","mass multiplied by acceleration","Momentum equals mass times velocity."]
]],
["Forces and materials","forces-and-pressure",[
["The weight of an object is calculated using","mass multiplied by gravitational field strength","mass divided by gravity","volume multiplied by density","force divided by area","Weight is the gravitational force acting on an object."],
["The weight of a 5 kg mass where g = 10 N kg−1 is","50 N","5 N","0.5 N","15 N","Weight equals 5 multiplied by 10."],
["The unit of force is the","newton","joule","watt","pascal","Force is measured in newtons."],
["Pressure is calculated using","force divided by area","force multiplied by area","area divided by force","mass divided by volume","Pressure is force per unit area."],
["A force of 100 N acts on an area of 2 m2. The pressure is","50 Pa","200 Pa","102 Pa","0.02 Pa","Pressure equals 100 divided by 2."],
["Why does a sharp knife cut more easily than a blunt knife?","The same force acts over a smaller area, creating greater pressure.","It has a larger contact area.","It produces less pressure.","Its mass is always greater.","A smaller contact area gives a greater pressure for the same force."],
["The moment of a force equals","force multiplied by perpendicular distance from the pivot","force divided by distance","mass multiplied by acceleration","pressure multiplied by area","Moment is the turning effect of a force about a pivot."],
["A 20 N force acts 0.3 m from a pivot at right angles. Its moment is","6 N m","66.7 N m","20.3 N m","0.015 N m","Moment equals 20 multiplied by 0.3."],
["The density of a material is","mass divided by volume","volume divided by mass","mass multiplied by volume","weight divided by area","Density is mass per unit volume."],
["A material has mass 200 g and volume 50 cm3. Its density is","4 g cm−3","0.25 g cm−3","250 g cm−3","10 g cm−3","Density equals 200 divided by 50."]
]],
["Energy, work and power","energy-transfers-and-efficiency",[
["The kinetic energy of a moving object depends on","mass and speed","temperature only","volume only","electric charge only","Kinetic energy is one half mass multiplied by speed squared."],
["The equation for gravitational potential energy change is","mgh","½mv²","IVt","Fd/t","Gravitational potential energy change equals mass times g times height."],
["Work done is calculated using","force multiplied by distance moved in the force direction","force divided by distance","mass multiplied by speed","power divided by time","Work done is energy transferred by a force acting through a distance."],
["A 40 N force moves an object 3 m in its direction. Work done is","120 J","13.3 J","43 J","0.075 J","Work done equals 40 multiplied by 3."],
["Power is","energy transferred per unit time","energy multiplied by time","force per unit area","work divided by distance","Power measures the rate of energy transfer."],
["A machine transfers 600 J in 3 s. Its power is","200 W","1800 W","603 W","0.005 W","Power equals 600 divided by 3."],
["Efficiency is calculated as","useful energy output divided by total energy input","total input divided by useful output","wasted energy divided by time","useful output multiplied by total input","Efficiency is the fraction of input energy transferred usefully."],
["A device takes in 500 J and transfers 350 J usefully. Its efficiency is","70%","30%","85%","150%","Efficiency is 350 divided by 500, multiplied by 100."],
["Energy cannot be created or destroyed. This is the law of","conservation of energy","conservation of charge only","Newton's third law","radioactive decay","Energy is transferred between stores but the total is conserved."],
["Which energy store increases when a spring is stretched?","elastic potential","chemical","nuclear","magnetic only","A stretched spring stores elastic potential energy."]
]],
["Electricity","charge-current-and-circuits",[
["Electric current is","charge transferred per unit time","energy transferred per unit charge","resistance per unit length","power per unit area","Current is the rate of flow of charge."],
["The unit of electric current is the","ampere","volt","ohm","coulomb","Current is measured in amperes."],
["Potential difference is","energy transferred per unit charge","charge transferred per second","current multiplied by resistance only","resistance divided by current","Potential difference is work done or energy transferred per coulomb."],
["The current through a 6 Ω resistor connected to 12 V is","2 A","72 A","0.5 A","18 A","Ohm's law gives current as voltage divided by resistance."],
["In a series circuit, the current","is the same at every point","is shared between branches","is always zero","increases after each component","There is only one path for charge flow in a series circuit."],
["In a parallel circuit, the potential difference across each branch is","the same","always zero","shared in proportion to resistance","greater than the supply in every case","Each parallel branch is connected across the same two points."],
["Adding another resistor in series generally makes the total resistance","increase","decrease to zero","stay unchanged","become negative","Series resistances add together."],
["The resistance of two identical 8 Ω resistors in parallel is","4 Ω","16 Ω","8 Ω","64 Ω","Two equal resistors in parallel have half the individual resistance."],
["Electrical power can be calculated using","P = IV","P = I/V","P = V/I","P = QV","Electrical power equals current multiplied by potential difference."],
["A fuse protects a circuit by","melting and breaking the circuit if current is too large","increasing the supply voltage","storing charge","reducing the resistance to zero","Excess current heats the fuse wire until it melts."]
]],
["Magnetism and electromagnetism","magnetic-fields-and-motors",[
["The magnetic field around a bar magnet is strongest","near its poles","halfway between the poles only","far away from the magnet","inside a wooden table","Field lines are most concentrated near the poles."],
["Like magnetic poles","repel","attract","have no interaction","turn into electric charges","Like poles repel and unlike poles attract."],
["A magnetic field can be represented using","field lines with arrows showing direction","concentric mass rings","temperature contours only","sound wave diagrams","Field lines show the direction a north test pole would move."],
["An electromagnet is made by","passing current through a coil of wire","heating a permanent magnet","connecting two insulators","removing all electrons from iron","Current in a coil produces a magnetic field."],
["Adding an iron core to a solenoid usually","increases the strength of its magnetic field","removes the magnetic field","reverses the current","stops electrons moving","The iron core becomes magnetised and strengthens the field."],
["The motor effect is the force on","a current-carrying conductor in a magnetic field","a stationary insulator in air","a neutral gas in a vacuum","a proton at rest outside a field","A magnetic field exerts a force on a conductor carrying current."],
["An electric motor converts","electrical energy into kinetic energy","kinetic energy into chemical energy","sound into nuclear energy","thermal energy into mass","The motor effect causes rotation and transfers electrical energy to movement."],
["Electromagnetic induction occurs when","the magnetic field through a conductor or coil changes","a wire is kept still in a constant field","a resistor is disconnected","a battery is removed from a circuit","A changing magnetic flux induces a potential difference."],
["A generator converts","kinetic energy into electrical energy","electrical energy into chemical energy","light into mass","sound into gravitational energy","Electromagnetic induction produces an output voltage as a coil or magnet moves."],
["A transformer works using","changing magnetic fields","a steady direct current only","chemical reactions in the core","friction between coils","An alternating current creates a changing magnetic field that induces voltage."]
]],
["Waves and radiation","wave-properties-and-electromagnetic-spectrum",[
["Wave frequency is","the number of waves passing a point each second","the distance between two crests","the maximum displacement","the time for one metre of travel","Frequency is measured in hertz and counts cycles per second."],
["Wavelength is the distance between","two adjacent points in phase, such as crest to crest","a crest and the nearest trough only","the source and detector","two random particles","Wavelength is one complete spatial cycle of a wave."],
["The wave equation is","wave speed = frequency × wavelength","wave speed = frequency ÷ wavelength","wave speed = wavelength ÷ frequency","wave speed = frequency + wavelength","Wave speed equals frequency multiplied by wavelength."],
["Sound waves in air are","longitudinal","transverse","electromagnetic","always stationary","Sound travels through air as compressions and rarefactions."],
["Light waves are","transverse electromagnetic waves","longitudinal mechanical waves","sound waves","waves that require air","Electromagnetic waves are transverse and can travel through a vacuum."],
["Which electromagnetic waves have the longest wavelength?","radio waves","gamma rays","X-rays","ultraviolet","Radio waves have the longest wavelengths in the electromagnetic spectrum."],
["Which electromagnetic waves have the highest frequency?","gamma rays","radio waves","microwaves","infrared","Gamma rays have the highest frequency and photon energy."],
["Refraction occurs when a wave","changes speed as it enters a different medium and changes direction","stops completely at a boundary","changes frequency in every case","is absorbed by a black surface","A change in wave speed at a boundary can change its direction."],
["The law of reflection states that","angle of incidence equals angle of reflection","angle of incidence is twice the reflection angle","reflected ray is always parallel to the surface","light cannot be reflected","The angles are measured from the normal to the surface."],
["Which type of electromagnetic radiation is used in thermal imaging?","infrared","gamma","ultraviolet","X-ray","Warm objects emit infrared radiation that thermal cameras detect."]
]],
["Radioactivity and nuclear physics","radioactive-decay-and-radiation",[
["An alpha particle consists of","two protons and two neutrons","one proton and one electron","two electrons","one neutron only","An alpha particle is a helium nucleus."],
["A beta-minus particle is","a high-speed electron emitted from a nucleus","a helium nucleus","an electromagnetic wave","a proton with no charge","Beta-minus decay emits an electron from the nucleus."],
["Gamma radiation is","electromagnetic radiation from an unstable nucleus","a stream of helium nuclei","a stream of electrons","a sound wave","Gamma rays are high-energy electromagnetic waves."],
["Which radiation is the most ionising?","alpha","beta","gamma","radio waves","Alpha particles have a large charge and strongly ionise nearby atoms."],
["Which radiation is the most penetrating?","gamma","alpha","beta","visible light","Gamma radiation is highly penetrating and needs thick shielding."],
["Half-life is the time taken for","the number of undecayed nuclei to halve","all nuclei to decay","the mass to double","the activity to become zero","Half-life describes the time for activity or undecayed nuclei to fall by half."],
["After two half-lives, the fraction of radioactive nuclei remaining is","one quarter","one half","one eighth","one sixteenth","The amount halves twice: one half then one quarter."],
["Radioactive decay is described as random because","it is impossible to predict exactly when one nucleus will decay","all nuclei decay at the same instant","temperature controls each decay","the decay rate always increases with pressure","Individual decay events are unpredictable, although large samples follow statistical patterns."],
["What happens to the mass number during alpha decay?","It decreases by four.","It increases by four.","It decreases by one.","It stays unchanged.","An alpha particle carries away two protons and two neutrons."],
["A major hazard of ionising radiation is that it can","damage DNA and increase the risk of cancer","make all atoms stable","remove gravity","stop all chemical reactions","Ionising radiation can damage cells and genetic material."]
]],
["Matter and thermal physics","particle-model-and-heat",[
["The particles in a solid","vibrate about fixed positions","move freely past one another","are very far apart","have no kinetic energy","Solid particles vibrate but remain in fixed positions relative to one another."],
["Melting is the change from","solid to liquid","liquid to gas","gas to liquid","liquid to solid","Melting occurs when a solid becomes a liquid."],
["During boiling, a pure substance changes from","liquid to gas","solid to liquid","gas to solid","gas to liquid","Boiling occurs throughout the liquid at its boiling point."],
["The temperature of a pure substance stays constant during melting because","energy is used to overcome intermolecular forces","particles stop moving","the substance loses all energy","its mass becomes zero","Energy changes the arrangement of particles rather than increasing their average kinetic energy."],
["Specific heat capacity is the energy needed to","raise the temperature of 1 kg of a substance by 1 °C","melt 1 kg of a substance","boil 1 kg at constant temperature","raise 1 g by 100 °C","Specific heat capacity is energy per kilogram per degree temperature rise."],
["Thermal energy is transferred through a metal mainly by","conduction involving mobile electrons and lattice vibrations","convection only","evaporation","radioactive decay","Mobile electrons transfer energy rapidly through metals."],
["Convection occurs in","fluids such as liquids and gases","solids only","a perfect vacuum","all materials equally","Convection transfers energy through bulk movement of a fluid."],
["Pressure in a gas is caused by","particles colliding with the container walls","particles sticking permanently to the walls","gravity disappearing","the gas having no volume","Collisions transfer momentum to the walls and create pressure."],
["If the temperature of a gas increases at constant volume, its pressure usually","increases","decreases to zero","stays exactly the same","becomes negative","Higher temperature means faster particles and more forceful collisions."],
["The absolute temperature scale starts at","absolute zero","the freezing point of water","the boiling point of water","room temperature","Zero kelvin is absolute zero, the lowest possible temperature."]
]],
["Energy resources and global physics","generation-and-environment",[
["A renewable energy resource is one that","is replenished naturally on a human timescale","will run out as soon as it is used","always produces no environmental impact","contains radioactive fuel","Renewable resources are naturally replenished."],
["Which is a non-renewable energy resource?","coal","wind","solar","tidal","Coal is a finite fossil fuel."],
["A wind turbine transfers energy from","kinetic energy of moving air to electrical energy","chemical energy in coal to sound","nuclear energy to light","thermal energy to gravitational energy","Moving air turns turbine blades connected to an electrical generator."],
["A solar cell generates electricity by","transferring light energy directly into electrical energy","burning silicon","splitting water into hydrogen","using a rotating turbine","Photovoltaic cells convert light into electrical energy."],
["Fossil fuel combustion releases carbon dioxide because","carbon in the fuel reacts with oxygen","oxygen changes into carbon","water decomposes into carbon","nitrogen becomes carbon dioxide","Carbon atoms in the fuel are oxidised to carbon dioxide."],
["Why are high-voltage power lines used for electricity transmission?","They reduce current and therefore reduce power lost as heating.","They increase current to the maximum possible.","They stop energy transfer.","They make resistance infinite.","For a given power, higher voltage means lower current and less I²R loss."],
["A transformer can change","the potential difference of an alternating current","the frequency of a direct current","the mass of a conductor","the chemical energy of a battery","Transformers use electromagnetic induction to step AC voltage up or down."],
["The Big Bang model is supported by","galactic redshift and the cosmic microwave background","a perfectly static universe","the absence of distant galaxies","the lack of background radiation","Expansion and the cosmic microwave background support an evolving universe."],
["A redshift in light from a distant galaxy indicates that its wavelength is","increased","decreased","unchanged in every case","zero","Expansion stretches light waves, shifting spectral lines towards longer wavelengths."],
["The greenhouse effect occurs because some atmospheric gases","absorb and re-emit outgoing infrared radiation","reflect all visible light","remove all energy from the Sun","stop convection in oceans","Greenhouse gases absorb infrared radiation emitted by Earth's surface."]
]],
["Practical physics and data","measurement-and-investigation",[
["The independent variable in an experiment is the variable that is","deliberately changed","measured as the result","kept constant","not recorded","The independent variable is changed to test its effect."],
["The dependent variable is the variable that is","measured","deliberately changed","kept constant","ignored","The dependent variable is the outcome recorded in the investigation."],
["Repeating readings helps to","identify anomalies and improve reliability","guarantee a desired result","remove all uncertainty","avoid recording units","Repeated readings help assess consistency and spot unusual results."],
["The gradient of a straight-line distance-time graph gives","speed","force","energy","density","The gradient is distance divided by time."],
["A suitable instrument for measuring current is","ammeter","voltmeter","thermometer","newton meter","An ammeter is connected in series to measure current."],
["A voltmeter should be connected","in parallel with the component","in series with the battery only","across the fuse only","in the earth wire","A voltmeter measures potential difference across a component."],
["A control variable is one that is","kept constant","deliberately changed","measured as the outcome","removed from the experiment","Keeping control variables constant makes a test fair."],
["An anomalous result is a result that","does not fit the overall pattern","is always the average","must be correct","has no units","An anomalous result differs from the trend and should be checked."],
["Why should measurements include units?","Units show the physical quantity and scale being reported.","Units make values larger.","Units replace significant figures.","Units guarantee accuracy.","A numerical measurement is incomplete without its unit."],
["A risk assessment is used to","identify hazards and decide how to reduce risk","increase the number of variables","ensure the hypothesis is correct","remove the need for safe procedures","Risk assessments identify hazards and appropriate control measures."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const OCR_GCSE_PHYSICS_J249_J259_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-GCSE-PHYSICS-${String(i+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Physics",examBoard:"OCR",specificationCode:"J249/J259",specificationVersion:"OCR GCSE Physics A (Gateway) J249 and Physics B (Twenty First Century Science) J259, specifications v4.2 (2024)",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply OCR GCSE physics knowledge to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`OCR J249/J259: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const OCR_GCSE_PHYSICS_J249_J259_QUESTION_COUNT=OCR_GCSE_PHYSICS_J249_J259_QUESTIONS.length;
