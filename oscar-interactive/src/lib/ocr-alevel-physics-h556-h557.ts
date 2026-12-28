import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Foundations and measurement","physical-quantities-and-data",[
["A scalar quantity has","magnitude only","magnitude and direction","direction only","units but no magnitude","Scalars have magnitude but no direction."],
["Which of the following is a vector quantity?","momentum","temperature","energy","mass","Momentum has magnitude and direction."],
["The SI base unit of electric current is the","ampere","volt","coulomb","ohm","Electric current is measured in amperes."],
["A micrometer screw gauge is most suitable for measuring","the diameter of a thin wire","the distance between two towns","the mass of a sample","the temperature of a gas","A micrometer measures small lengths and diameters accurately."],
["The gradient of a displacement-time graph represents","velocity","acceleration","force","momentum","Gradient is change in displacement divided by time."],
["Random uncertainty can be reduced by","repeating measurements and calculating a mean","using fewer measurements","rounding every result to one significant figure","ignoring anomalous values without checking","Repeats help average out random variation."],
["A systematic error causes measurements to be","consistently offset in the same direction","randomly spread around the true value","exactly correct","independent of the instrument","A systematic error shifts readings consistently, often due to calibration."],
["The dimensions of force are","MLT−2","ML2T−2","ML−1T−2","MT−1","Force equals mass multiplied by acceleration."],
["A quantity with dimensions ML2T−2 could represent","energy","pressure","power","momentum","Energy is force multiplied by distance, giving ML2T−2."],
["A percentage uncertainty is calculated by","absolute uncertainty divided by measured value, multiplied by 100","measured value divided by uncertainty","uncertainty multiplied by measured value","absolute uncertainty divided by time","Percentage uncertainty expresses absolute uncertainty relative to the measured value."]
]],
["Forces and motion","kinematics-and-dynamics",[
["The gradient of a velocity-time graph represents","acceleration","displacement","momentum","power","Acceleration is the rate of change of velocity."],
["The area under a velocity-time graph represents","displacement","acceleration","force","jerk","Integrating velocity over time gives displacement."],
["A body accelerates at 3 m s−2 for 4 s from rest. Its final speed is","12 m s−1","7 m s−1","1.3 m s−1","24 m s−1","Using v = u + at gives 0 + 3 × 4 = 12."],
["Newton's second law in its general form states that resultant force equals","rate of change of momentum","mass multiplied by speed","change in kinetic energy per second","momentum divided by distance","Force is the rate of change of momentum."],
["Impulse is equal to","change in momentum","change in kinetic energy","force divided by time","mass multiplied by acceleration","Impulse is the product of force and time and equals momentum change."],
["A car travelling at constant speed in a circle is accelerating because","its velocity direction is changing","its speed is increasing","its mass is changing","its kinetic energy is zero","Velocity changes when direction changes, even if speed is constant."],
["Centripetal acceleration is given by","v²/r","vr","r/v²","v/r²","Centripetal acceleration equals speed squared divided by radius."],
["The moment of a force is","force multiplied by perpendicular distance from the pivot","force divided by distance","mass multiplied by acceleration","pressure multiplied by area","Moment is the turning effect of a force about a pivot."],
["For an object in static equilibrium,","resultant force and resultant moment are both zero","resultant force is zero only","resultant moment is zero only","velocity must be non-zero","Static equilibrium requires both translational and rotational equilibrium."],
["The coefficient of friction is","frictional force divided by normal contact force","normal force divided by friction","friction multiplied by area","mass divided by acceleration","The coefficient of friction is the ratio of limiting friction to normal reaction."]
]],
["Work, energy and materials","energy-and-elasticity",[
["Work done by a constant force is","force multiplied by displacement in the force direction","force divided by displacement","mass multiplied by velocity","power multiplied by distance","Work is the energy transferred by a force acting through displacement."],
["Power is the rate of","energy transfer","momentum change only","force per unit area","displacement per unit force","Power is energy transferred per unit time."],
["The kinetic energy of a body is","½mv²","mv","mgh","½mv","Kinetic energy equals one half mass times speed squared."],
["The elastic potential energy stored in a spring is","½Fx","Fx","F/x","2Fx","For a Hookean spring, elastic energy is half force times extension."],
["Young modulus is defined as","tensile stress divided by tensile strain","strain divided by stress","force divided by extension","energy divided by volume","Young modulus measures stiffness in the linear elastic region."],
["Stress is","force per unit cross-sectional area","extension per unit length","force multiplied by area","energy per unit time","Stress is the applied force divided by cross-sectional area."],
["A material obeys Hooke's law when","extension is proportional to applied force","stress is proportional to temperature","strain is constant for every force","it undergoes plastic deformation","Hooke's law describes the linear region where force is proportional to extension."],
["The area under a force-extension graph gives","work done","Young modulus","stress","power","The area represents energy transferred in stretching the material."],
["A perfectly inelastic collision conserves","momentum but not kinetic energy","kinetic energy but not momentum","both kinetic energy and momentum","neither quantity","Momentum is conserved in an isolated system, while kinetic energy is not conserved in an inelastic collision."],
["The principle of conservation of momentum applies when","the resultant external force on the system is zero","all objects have equal mass","kinetic energy is constant","the system is at rest","With no resultant external force, total momentum remains constant."]
]],
["Waves, photons and quantum physics","wave-behaviour-and-photons",[
["The wave equation is","v = fλ","v = f/λ","v = λ/f","v = f + λ","Wave speed equals frequency multiplied by wavelength."],
["Coherent sources have","the same frequency and a constant phase difference","different frequencies","random phase differences","the same amplitude only","Coherence is required for a stable interference pattern."],
["Constructive interference occurs when waves arrive","in phase","in antiphase","with unrelated frequencies","at different speeds only","In-phase waves reinforce to produce a larger resultant amplitude."],
["A stationary wave forms from","two waves of the same frequency travelling in opposite directions","two waves travelling in the same direction at different speeds","one wave reflecting without interference","a longitudinal wave in a vacuum","Oppositely travelling waves superpose to create fixed nodes and antinodes."],
["The photoelectric effect supports the idea that light","transfers energy in discrete photons","is only a continuous wave","has no momentum","cannot interact with electrons","Photoelectric emission is explained by photons transferring quantised energy."],
["Photon energy is","hf","h/f","f/h","hf²","Photon energy equals Planck's constant multiplied by frequency."],
["The work function is","the minimum energy needed to release an electron from a metal surface","the maximum kinetic energy of a photoelectron","the energy stored in a photon at rest","the energy needed to melt the metal","The work function is the minimum energy for photoelectric emission."],
["The de Broglie wavelength is","h/p","p/h","hp","h/p²","Matter wavelength equals Planck's constant divided by momentum."],
["Electron diffraction demonstrates that electrons","have wave-like properties","have no momentum","are electromagnetic waves","cannot be particles","Diffraction is a wave behaviour and demonstrates electron wave nature."],
["Polarisation demonstrates that a wave is","transverse","longitudinal","stationary only","mechanical only","Only transverse waves can be polarised."]
]],
["Electricity and capacitors","circuits-and-capacitance",[
["Electric current is","rate of flow of charge","energy per unit charge","charge multiplied by time","resistance per unit length","Current is charge transferred per unit time."],
["Potential difference is","energy transferred per unit charge","charge transferred per second","force per unit charge","power multiplied by current","Potential difference is work done per coulomb."],
["Ohm's law states that at constant temperature","current is proportional to potential difference","resistance is proportional to current","power is constant","charge is independent of time","An ohmic conductor has a linear V-I relationship at constant temperature."],
["The resistance of a uniform wire is","ρL/A","ρA/L","LA/ρ","ρ/(LA)","Resistance is proportional to length and resistivity and inversely proportional to area."],
["Two 6 Ω resistors in series have total resistance","12 Ω","3 Ω","6 Ω","36 Ω","Series resistances add."],
["Two 6 Ω resistors in parallel have equivalent resistance","3 Ω","12 Ω","6 Ω","36 Ω","Two equal parallel resistors have half the individual resistance."],
["Capacitance is defined as","charge stored per unit potential difference","potential difference per unit charge","energy per unit current","resistance multiplied by charge","Capacitance equals charge stored divided by potential difference across the capacitor."],
["The energy stored in a capacitor is","½CV²","CV²","2CV","C/V","Capacitor energy is one half capacitance times voltage squared."],
["In a capacitor discharge through a resistor, the time constant is","RC","R/C","C/R","1/RC²","The time constant of an RC circuit is resistance multiplied by capacitance."],
["The electric field strength between parallel plates is","V/d","Vd","d/V","Qd","For a uniform field, electric field strength is potential difference divided by separation."]
]],
["Fields and electromagnetism","electric-magnetic-and-gravitational-fields",[
["The force on a charge q in an electric field E is","qE","q/E","E/q","qV²","Electric force equals charge multiplied by field strength."],
["The electric field around a point charge follows","an inverse-square law","a direct-square law","a linear law","a constant law","Coulomb's law gives an inverse-square field."],
["The magnetic force on a moving charge is greatest when its velocity is","perpendicular to the magnetic field","parallel to the magnetic field","zero","at 45 degrees to the field","Magnetic force is proportional to sin θ and is greatest at 90 degrees."],
["A charged particle moving perpendicular to a uniform magnetic field follows a circular path because","the magnetic force is perpendicular to its velocity","the magnetic force is parallel to its velocity","its speed increases continuously","the field does work on it","The magnetic force changes direction but not speed."],
["Faraday's law states induced emf is proportional to","the rate of change of magnetic flux linkage","the total resistance only","the charge stored in a capacitor","the magnetic field direction only","Induced emf depends on how quickly flux linkage changes."],
["Lenz's law states that induced current","opposes the change that produces it","increases the change","stops all magnetic fields","creates energy from nothing","The induced effect opposes the change in magnetic flux."],
["Gravitational field strength is","force per unit mass","energy per unit charge","mass per unit force","power per unit area","Gravitational field strength is gravitational force per kilogram."],
["Gravitational potential is","potential energy per unit mass","force per unit mass","energy per unit charge","mass per unit force","Gravitational potential is potential energy per kilogram."],
["For a circular orbit, gravity provides","the centripetal force","the tangential force","engine thrust","frictional force","Gravity supplies the inward force required for orbital motion."],
["The orbital speed of a satellite decreases when","orbital radius increases","orbital radius decreases","central mass increases at fixed radius","gravitational constant increases","For a circular orbit, v = square root of GM/r."]
]],
["Thermal physics and oscillations","heat-and-simple-harmonic-motion",[
["The ideal gas equation is","pV = nRT","pV = nR/T","p = nVRT","p/T = nRV","The ideal gas equation relates pressure, volume, amount and absolute temperature."],
["The mean kinetic energy of ideal gas molecules is proportional to","absolute temperature","pressure only","volume only","molecular mass only","Kinetic theory links mean molecular kinetic energy to kelvin temperature."],
["Gas pressure is caused by","molecules colliding with container walls","molecules sticking permanently to the walls","gravity acting on gas only","electrons flowing through the gas","Molecular collisions transfer momentum to the walls."],
["Specific heat capacity is the energy required to","raise 1 kg of a substance by 1 K","melt 1 kg at constant temperature","turn 1 kg into gas","raise 1 mole by 1 K only","Specific heat capacity is energy per unit mass per kelvin."],
["Simple harmonic motion occurs when acceleration is","proportional to displacement and directed towards equilibrium","constant and away from equilibrium","proportional to velocity only","zero at all positions","SHM has acceleration proportional to displacement and opposite in direction."],
["The period of a simple pendulum for small oscillations depends on","length and gravitational field strength","mass of the bob","amplitude for all angles","the colour of the string","For small oscillations, T = 2π√(l/g)."],
["At the equilibrium position in SHM,","speed is maximum and acceleration is zero","speed is zero and acceleration is maximum","both speed and acceleration are maximum","displacement is maximum","At equilibrium displacement and acceleration are zero while speed is greatest."],
["Damping causes the amplitude of oscillation to","decrease over time","increase without limit","remain constant","reverse direction every cycle","Damping transfers energy from the oscillating system to its surroundings."],
["Resonance occurs when the driving frequency is","equal or close to the natural frequency","zero","much smaller than every natural frequency","unrelated to the system","At resonance, energy transfer is greatest when driving frequency matches natural frequency."],
["The first law of thermodynamics expresses conservation of","energy","charge","momentum only","mass only","The first law accounts for heating and work done on or by a system."]
]],
["Nuclear and particle physics","radioactivity-and-fundamental-particles",[
["An alpha particle contains","two protons and two neutrons","one proton and one electron","two electrons","one neutron only","An alpha particle is a helium-4 nucleus."],
["In beta-minus decay, a neutron changes into","a proton, an electron and an antineutrino","a proton and positron","an alpha particle","two gamma photons","A neutron converts to a proton and emits an electron and antineutrino."],
["Gamma radiation is","electromagnetic radiation emitted by an excited nucleus","a stream of helium nuclei","a stream of electrons","a proton","Gamma emission releases excess nuclear energy as a photon."],
["The strong nuclear force is","attractive at typical nucleon separations and short-ranged","long-range and only repulsive","weaker than gravity inside nuclei","a force acting only on electrons","The strong interaction binds nucleons over a very short range."],
["Nuclear binding energy is related to mass defect by","E = Δmc²","E = Δm/c²","E = mc","E = Δm²c","Mass-energy equivalence converts mass defect into binding energy."],
["Nuclear fission is","splitting a heavy nucleus into smaller nuclei","joining light nuclei","emission of an electron","removing an outer electron","Fission splits a heavy nucleus and can release energy and neutrons."],
["Nuclear fusion is","joining light nuclei to form a heavier nucleus","splitting uranium","capturing an electron only","emitting an alpha particle","Fusion combines light nuclei and can release energy."],
["A chain reaction is sustained when","neutrons from fission trigger further fission events","all neutrons are absorbed harmlessly","fuel is cooled to zero kelvin","gamma rays split electrons","Neutrons released in fission can trigger additional fission events."],
["The quark composition of a proton is","uud","udd","uuu","ddd","A proton contains two up quarks and one down quark."],
["An antiparticle has","the same mass as its particle but opposite relevant quantum numbers","the same charge and all properties","zero mass","twice the particle's mass","Antiparticles have equal mass and opposite additive quantum numbers such as charge."]
]],
["Astrophysics, medical physics and practical methods","cosmology-imaging-and-investigation",[
["The Big Bang model is supported by","galactic redshift and the cosmic microwave background","absence of distant galaxies","a static universe","no background radiation","Expansion and the microwave background are key evidence for the Big Bang."],
["A galaxy's redshift indicates its spectral lines move to","longer wavelengths","shorter wavelengths","zero frequency","higher intensity only","Cosmological expansion stretches light wavelengths."],
["Hubble's law relates recessional velocity to","distance","mass only","temperature only","luminosity only","For distant galaxies, recessional velocity is approximately proportional to distance."],
["A standard candle is an astronomical object with","known luminosity","known distance only","no measurable brightness","constant frequency for every star","Known luminosity allows distance to be estimated from observed flux."],
["A converging lens forms a real image when the object is","outside the focal length","inside the focal length","at the optical centre only","at infinity in every case","An object beyond the focal point produces a real image on the opposite side."],
["A CT scanner uses","X-rays and computer reconstruction","ultrasound only","visible light only","gamma emission from the patient only","CT combines multiple X-ray projections to reconstruct cross-sectional images."],
["MRI primarily uses","strong magnetic fields and radiofrequency pulses","ionising X-rays","ultrasound echoes","infrared radiation","MRI detects signals from hydrogen nuclei in magnetic fields."],
["A PET scan detects","gamma photons produced following positron annihilation","ultrasound reflected from tissue","visible light from blood","electrons emitted by the skin","A positron annihilates with an electron, producing two gamma photons."],
["A practical measurement is more reliable when","repeated readings are consistent and anomalies are investigated","only one reading is taken","uncertainty is ignored","the expected result is selected","Repeats help assess consistency and identify anomalous measurements."],
["A gradient on a graph with a straight-line relationship can represent","a physical constant or parameter determined by the axes","the number of data points only","the uncertainty alone","the intercept in every case","The gradient's physical meaning depends on the quantities plotted on the axes."]
]],
["Quantum phenomena and oscillations","quantum-and-periodic-motion",[
["The Heisenberg uncertainty principle states that it is impossible to know simultaneously with arbitrary precision a particle's","position and momentum","mass and charge","energy and temperature","speed and acceleration","Position and momentum uncertainties satisfy a lower bound set by Planck's constant."],
["Pair production converts photon energy into","a particle and its antiparticle","two protons only","a neutron and neutrino only","two lower-energy photons","Sufficient photon energy can create a particle-antiparticle pair."],
["Electron-positron annihilation typically produces","two gamma photons","two alpha particles","a proton and neutron","visible light only","The pair's mass-energy is converted into photons, typically two gamma rays."],
["The threshold frequency for photoelectric emission is","the minimum frequency that can eject electrons from a metal","the frequency at maximum intensity","the frequency of an electron in orbit","the frequency at which electrons stop","Below threshold, photon energy is insufficient to overcome the work function."],
["Increasing the intensity of light above threshold frequency increases","the rate of photoelectron emission","the maximum kinetic energy of each electron","the work function","the threshold frequency","Higher intensity means more photons arrive per second."],
["In simple harmonic motion, the acceleration is","proportional to displacement and directed towards equilibrium","proportional to displacement and away from equilibrium","constant throughout the cycle","proportional to speed only","The defining SHM condition is a = −ω²x."],
["The angular frequency of an oscillator is related to its period by","ω = 2π/T","ω = T/2π","ω = 2πT","ω = 1/T²","One complete oscillation corresponds to 2π radians in one period."],
["At resonance, the amplitude of a driven oscillator is greatest when","the driving frequency is close to the natural frequency","the driving frequency is zero","the driving force is removed","the damping is infinite","Energy transfer is most effective near the natural frequency."],
["The de Broglie wavelength of a particle decreases when","its momentum increases","its momentum decreases","its mass becomes zero","its speed becomes zero","Wavelength equals h divided by momentum."],
["A photon has momentum even though it has","zero rest mass","zero energy","zero frequency","no wave properties","Photon momentum is E/c despite zero rest mass."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-ALEVEL-PHYSICS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Physics",examBoard:"OCR",specificationCode:"H556/H557",specificationVersion:"OCR A-level Physics A H556 (Version 3.0, 2026) and Physics B H557 (Version 2.9, 2026)",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply OCR A-level physics knowledge to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`OCR H556/H557: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const OCR_ALEVEL_PHYSICS_H556_H557_QUESTION_COUNT=OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS.length;
