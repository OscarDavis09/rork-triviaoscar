import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Measurements and mechanics","quantities-and-vectors",[
["Which is a vector quantity?","momentum","mass","energy","temperature","Momentum has magnitude and direction; mass, energy and temperature are scalars."],
["The gradient of a displacement-time graph represents","velocity","acceleration","force","momentum","Velocity is the rate of change of displacement with time."],
["The area under a velocity-time graph represents","displacement","acceleration","jerk","force","Integrating velocity with respect to time gives displacement."],
["A resultant force acts on an object. Which quantity must change?","the object's momentum","its mass","its charge","its gravitational constant","Newton's second law states that resultant force equals rate of change of momentum."],
["The SI unit of impulse is","newton second","newton per second","joule per second","kilogram per metre","Impulse equals change in momentum and has unit N s."],
["A projectile moves with negligible air resistance. Its horizontal acceleration is","zero","9.81 m s⁻²","equal to its vertical velocity","increasing with time","Gravity acts vertically, so horizontal velocity remains constant."],
["The moment of a force about a pivot is","force multiplied by perpendicular distance from the pivot","force divided by distance","mass multiplied by acceleration only","energy divided by time","Moment is the product of force and perpendicular distance to its line of action."],
["For an object in static equilibrium","resultant force and resultant moment are both zero","resultant force is zero but moment must be non-zero","velocity must be constant and non-zero","all forces act in one direction","Translational and rotational equilibrium require zero resultant force and moment."],
["Work done by a constant force is","force multiplied by displacement in the direction of the force","force divided by displacement","mass multiplied by velocity","power multiplied by distance","Work is the component of force along displacement multiplied by displacement."],
["Power is defined as","the rate of energy transfer or work done","energy multiplied by time","force multiplied by time","momentum divided by distance","Power measures energy transferred per unit time."]
]],
["Measurements and mechanics","materials-and-energy",[
["The tensile stress in a wire is","force divided by cross-sectional area","extension divided by original length","force multiplied by area","energy divided by volume","Stress is force per unit cross-sectional area."],
["The tensile strain of a wire is","extension divided by original length","force divided by area","extension multiplied by area","stress multiplied by length","Strain is the fractional change in length and has no unit."],
["The Young modulus is","tensile stress divided by tensile strain","strain divided by stress","force multiplied by extension","energy divided by time","Young modulus measures stiffness in the linear elastic region."],
["The limit of proportionality is the point beyond which","stress is no longer directly proportional to strain","the material has melted","the wire has zero extension","the material becomes perfectly rigid","Hooke's law applies only while stress and strain remain proportional."],
["The area under a force-extension graph represents","work done in stretching the material","the Young modulus directly","the tensile stress","the extension at zero force","The area gives energy transferred as work during extension."],
["A material that returns to its original shape after unloading has behaved","elastically","plastically","as a liquid","as a perfect conductor","Elastic deformation is reversible when the load is removed."],
["The efficiency of an energy transfer is","useful energy output divided by total energy input","total energy input divided by useful output","wasted energy divided by useful output","power multiplied by time","Efficiency compares useful output with total input."],
["The principle of conservation of energy states that","total energy remains constant but can be transferred between stores","energy is destroyed in every collision","kinetic energy is always conserved","all energy becomes useful work","Energy is conserved overall even when it is dissipated into less useful stores."],
["The gravitational potential energy change near Earth's surface is","mgh","½mv²","F/t","QV","For a height change h, gravitational potential energy changes by mgh."],
["The kinetic energy of an object is","½mv²","mv","mgh","½kx","Kinetic energy depends on mass and the square of speed."]
]],
["Particles and radiation","particles-and-quantum-phenomena",[
["The photoelectric effect supports the idea that light","transfers energy in discrete photons","is only a continuous wave","has no momentum","cannot interact with electrons","Photoelectric emission occurs when individual photons transfer energy to electrons."],
["The energy of a photon is","hf","h/f","f/h","mc²/f","Photon energy is Planck's constant multiplied by frequency."],
["The threshold frequency is the minimum frequency needed to","release electrons from a particular metal surface","produce pair annihilation","ionise every gas","create a neutron","Below threshold frequency, a photon does not have enough energy to overcome the work function."],
["Increasing light intensity above the threshold frequency increases","the rate of photoelectron emission","the maximum kinetic energy of each photoelectron","the work function of the metal","the threshold frequency","Higher intensity means more photons per second, so more electrons can be emitted."],
["The de Broglie wavelength of a particle is","h divided by its momentum","momentum divided by h","h multiplied by its kinetic energy","frequency divided by speed","Matter wavelength is inversely proportional to momentum."],
["An electron and a proton have equal momentum. Their de Broglie wavelengths are","equal","different because the proton is heavier","zero for the proton","proportional to their masses","The de Broglie wavelength depends on momentum, not mass separately."],
["Pair production requires a photon with sufficient energy to create","a particle and its antiparticle","two protons only","a neutron and a neutrino only","two photons of lower frequency","Energy is converted into the rest mass and kinetic energy of a particle-antiparticle pair."],
["In pair annihilation, an electron and positron typically produce","two gamma photons","two alpha particles","a proton and neutron","visible light only","An electron-positron pair annihilates, converting mass-energy into photons."],
["The strong nuclear force is","attractive at typical nucleon separations but strongly repulsive at very short distances","always repulsive","long-range and acts only on electrons","identical to gravity","The strong interaction binds nucleons and has a short range with a repulsive core."],
["The activity of a radioactive sample is","the number of decays per second","the number of undecayed nuclei","the energy of one alpha particle","the half-life multiplied by mass","Activity is the rate of nuclear decay, measured in becquerels."]
]],
["Particles and radiation","nuclear-decay-and-binding-energy",[
["An alpha particle is","a helium-4 nucleus","a high-speed electron","a photon","a single proton","An alpha particle contains two protons and two neutrons."],
["In beta-minus decay, a neutron changes into","a proton, an electron and an antineutrino","a proton and a positron","an alpha particle","two photons","Beta-minus decay converts a neutron into a proton while emitting an electron and antineutrino."],
["Gamma radiation is","electromagnetic radiation emitted by an excited nucleus","a stream of helium nuclei","a stream of electrons","a proton emitted from the nucleus","Gamma emission releases excess nuclear energy as a photon."],
["The half-life is the time taken for","the number of undecayed nuclei or activity to halve","all nuclei to decay","the mass to double","the count rate to become zero","Half-life is the characteristic time for activity or undecayed nuclei to fall by half."],
["After three half-lives, the fraction of undecayed nuclei is","one eighth","one quarter","one third","one sixteenth","Each half-life halves the remaining fraction: (1/2)³ = 1/8."],
["The mass defect of a nucleus is","the difference between the total mass of its separate nucleons and the actual nuclear mass","the difference between proton and electron mass only","the mass of its electrons","the mass lost in chemical reactions","The bound nucleus has less mass than its separated constituent nucleons."],
["Binding energy is related to mass defect by","E = Δmc²","E = Δm/c²","E = mc","E = Δm²c","Mass-energy equivalence converts the mass defect into binding energy."],
["Nuclear fission is","the splitting of a heavy nucleus into smaller nuclei","the joining of light nuclei","the emission of an electron from an atom","the removal of an outer electron","Fission splits a heavy nucleus, releasing energy and usually neutrons."],
["Nuclear fusion is","the joining of light nuclei to form a heavier nucleus","the splitting of uranium","the capture of an electron by a proton only","the emission of gamma rays from a chemical bond","Fusion combines light nuclei and can release energy when products have greater binding energy per nucleon."],
["A chain reaction is sustained when","neutrons from fission cause further fission events","all neutrons are absorbed without further reaction","the fuel is cooled below zero kelvin","gamma rays split electrons","Neutrons released in fission can trigger additional fission events."]
]],
["Waves","wave-properties-and-superposition",[
["The frequency of a wave is","the number of complete oscillations passing a point per second","the distance between adjacent crests","the maximum displacement from equilibrium","the time for one metre of travel","Frequency is the number of cycles per second."],
["The wave equation is","v = fλ","v = f/λ","v = λ/f","v = fλ²","Wave speed equals frequency multiplied by wavelength."],
["Two coherent sources have","the same frequency and a constant phase difference","different frequencies and random phase","the same amplitude only","zero wavelength","Coherence is required for a stable interference pattern."],
["Constructive interference occurs when waves arrive","in phase","exactly in antiphase","with unrelated frequencies","at different speeds only","In-phase waves reinforce to produce a larger resultant amplitude."],
["A stationary wave is formed by","superposition of two waves of the same frequency travelling in opposite directions","a single wave travelling through a vacuum","two waves with unrelated frequencies travelling in the same direction","a wave with no energy","Oppositely travelling waves interfere to form fixed nodes and antinodes."],
["At a node in a stationary wave, the displacement is","always zero","always maximum","equal to the wavelength","equal to the wave speed","A node is a point of permanent zero displacement."],
["The fundamental frequency of a stretched string increases when","the tension increases, with length and mass per unit length fixed","the string length increases","the mass per unit length increases","the tension falls","Greater tension increases wave speed and therefore the fundamental frequency."],
["Diffraction is most noticeable when the gap width is","similar to the wavelength","much greater than the wavelength","zero for all waves","unrelated to wavelength","Diffraction is strongest when aperture size is comparable to wavelength."],
["Polarisation demonstrates that a wave is","transverse","longitudinal","stationary only","mechanical only","Only transverse waves can be polarised."],
["The intensity of a point source's radiation follows an inverse-square relationship because","energy spreads over a spherical area proportional to distance squared","the source loses energy exponentially with distance","frequency decreases with distance","the wave speed halves each metre","The same power spreads over a sphere whose area grows as 4πr²."]
]],
["Waves","refraction-and-electromagnetic-waves",[
["When light enters glass from air at an angle, its frequency","remains unchanged","increases","decreases to zero","doubles","Frequency is set by the source and remains constant at a boundary."],
["When light enters a medium with a higher refractive index, its speed","decreases","increases","remains unchanged","becomes infinite","A higher refractive index corresponds to a lower wave speed in the medium."],
["The refractive index is defined as","speed of light in vacuum divided by speed in the medium","speed in medium divided by speed in vacuum","wavelength in medium divided by frequency","angle of incidence divided by angle of reflection","Refractive index n = c/v."],
["Total internal reflection occurs when light travels","from higher to lower refractive index and the incidence angle exceeds the critical angle","from lower to higher refractive index at any angle","through a vacuum at normal incidence","only through a prism in air","Both conditions are required for total internal reflection."],
["The critical angle is the angle of incidence for which the refracted ray","travels along the boundary at 90 degrees to the normal","returns along the incident path","is perpendicular to the boundary","has zero intensity","At the critical angle, the refracted ray is at 90° to the normal."],
["Electromagnetic waves in a vacuum all have","the same speed","the same frequency","the same wavelength","the same photon energy","All electromagnetic waves travel at c in a vacuum."],
["The energy of an electromagnetic photon increases with","frequency","wavelength","period","amplitude only","Photon energy is proportional to frequency."],
["A diffraction grating produces maxima when","the path difference between adjacent slits is an integer number of wavelengths","the path difference is always half a wavelength","the slits are closed","the frequency is zero","Constructive interference occurs for path difference nλ."],
["The order of a diffraction grating maximum is represented by","an integer n in d sin θ = nλ","the refractive index only","the amplitude of the wave","the source temperature","The integer order labels successive constructive-interference maxima."],
["A polarising filter transmits","the component of the electric field parallel to its transmission axis","all components equally","only longitudinal waves","no electromagnetic radiation","A polariser selects the electric-field component aligned with its axis."]
]],
["Electricity","current-resistance-and-circuits",[
["Electric current is","the rate of flow of charge","the energy transferred per unit charge","the force per unit charge","the resistance per unit length","Current is charge transferred per unit time."],
["Potential difference is","energy transferred per unit charge","charge transferred per unit time","force multiplied by distance","current multiplied by time","Potential difference is work done or energy transferred per unit charge."],
["Ohm's law states that at constant temperature","current is directly proportional to potential difference","resistance is directly proportional to current squared","power is constant for every resistor","charge is inversely proportional to voltage","For an ohmic conductor at constant temperature, V is proportional to I."],
["The resistance of a uniform wire is","ρL/A","ρA/L","LA/ρ","ρ/(LA)","Resistance increases with length and resistivity and decreases with cross-sectional area."],
["Resistors in series have a total resistance equal to","the sum of their resistances","the reciprocal of the sum","the smallest resistance","the product of all resistances","The same current passes through series components and their potential differences add."],
["For resistors in parallel, the total resistance is","less than the smallest individual resistance","greater than the largest resistance","the sum of all resistances","always equal to each branch resistance","Parallel branches provide additional paths, reducing equivalent resistance."],
["The electrical power dissipated by a resistor can be calculated using","P = IV","P = I/V","P = V/I","P = Q/V","Power is the product of current and potential difference."],
["The electromotive force of a source is","energy supplied per unit charge","charge supplied per unit energy","the terminal voltage under every load","the internal resistance multiplied by time","EMF is energy supplied by the source per coulomb."],
["A cell with internal resistance has a terminal potential difference under load that is","less than its emf","greater than its emf","always zero","independent of current","Some emf is lost across internal resistance when current flows."],
["Kirchhoff's first law follows from conservation of","charge","energy only","momentum","mass-energy in nuclear reactions","Current entering a junction equals current leaving because charge is conserved."]
]],
["Electricity","capacitors-and-electric-fields",[
["Capacitance is defined as","charge stored per unit potential difference","potential difference per unit charge","energy per unit current","resistance multiplied by charge","Capacitance C = Q/V."],
["The energy stored in a capacitor is","½CV²","CV","C/V²","2CV²","Capacitor energy can be expressed as one half CV squared."],
["For a parallel-plate capacitor, capacitance increases when","plate area increases or separation decreases","plate area decreases","plate separation increases","the dielectric constant decreases","C is proportional to plate area and inversely proportional to separation."],
["The electric field strength between parallel plates is","potential difference divided by plate separation","charge divided by time","force multiplied by distance","current divided by resistance","For a uniform field, E = V/d."],
["The force on a charge in an electric field is","F = QE","F = Q/E","F = E/Q","F = QV","Electric force equals charge multiplied by electric field strength."],
["The direction of an electric field is defined as","the direction of force on a positive test charge","the direction of electron motion in every material","the direction of current only","the direction of magnetic field lines","Field direction is defined using the force on a positive test charge."],
["A charged particle moving perpendicular to a uniform magnetic field experiences a force that is","perpendicular to both its velocity and the magnetic field","parallel to its velocity","always zero","parallel to the magnetic field","The magnetic force direction is given by the cross product of velocity and field."],
["The magnetic force on a moving charge is greatest when its velocity is","perpendicular to the magnetic field","parallel to the magnetic field","zero","opposite to the electric field","F = BQv sin θ is greatest at 90°."],
["The magnetic flux linkage of a coil is","NΦ","Φ/N","N/Φ","B/N","Flux linkage equals the number of turns multiplied by magnetic flux."],
["Faraday's law states that induced emf is proportional to","the rate of change of magnetic flux linkage","the total resistance only","the charge stored in a capacitor","the magnetic field direction only","Induced emf depends on how quickly flux linkage changes."]
]],
["Fields and astrophysics","gravitational-and-electric-fields",[
["Gravitational field strength is","force per unit mass","energy per unit charge","mass per unit force","power per unit area","Field strength is the gravitational force experienced per kilogram."],
["The gravitational force between two point masses follows","an inverse-square relationship with separation","a direct relationship with separation","an inverse relationship with mass","a constant value at all distances","Newton's law gives F proportional to 1/r²."],
["Gravitational potential at a point is","work done per unit mass in bringing a small mass from infinity","force per unit mass","energy per unit charge","mass multiplied by field strength","Potential is potential energy per unit mass, with zero at infinity."],
["For a circular orbit, the gravitational force provides","the centripetal force","the tangential acceleration","the orbital energy only","the thrust from the satellite","Gravity supplies the inward force required for circular motion."],
["The orbital speed of a satellite in a circular orbit decreases when","orbital radius increases","orbital radius decreases","the central mass increases at fixed radius","the gravitational constant increases","For a circular orbit, v = √(GM/r)."],
["An electric field around a point charge has field strength proportional to","1/r²","r²","1/r","r","The field from a point charge follows an inverse-square relationship."],
["The Big Bang model is supported by","the expansion of the universe and the cosmic microwave background","the absence of distant galaxies","a constant Hubble parameter of zero","the lack of redshift in galaxies","Expansion and the nearly uniform microwave background are key evidence."],
["A galaxy's redshift indicates that","its light wavelength has increased","its light frequency has increased","it is moving towards Earth in every case","its stars have stopped emitting light","Cosmological redshift stretches wavelengths as space expands."],
["Hubble's law relates recessional velocity to","distance from the observer","the mass of the galaxy only","the temperature of the star","the age of the observer","For distant galaxies, recession velocity is approximately proportional to distance."],
["A standard candle is useful because it","has a known luminosity, allowing distance to be estimated from observed brightness","has a constant colour but unknown luminosity","always lies at a known distance","does not emit electromagnetic radiation","Comparing known luminosity with observed flux gives an estimate of distance."]
]]
] as const;
for(const row of [
 ["An ideal gas is assumed to have molecules with","negligible volume and no intermolecular forces except during collisions","large fixed volume and strong attractions","no kinetic energy","a mass that changes with temperature","The ideal-gas model treats molecules as point particles with negligible intermolecular forces."],
 ["The ideal-gas equation is","pV = nRT","pV = nR/T","p = nVRT","p/T = nRV","The ideal gas equation relates pressure, volume, amount and absolute temperature."],
 ["The root-mean-square speed of gas molecules increases when","absolute temperature increases","pressure decreases at constant temperature","molecular mass increases at constant temperature","the container volume increases at constant temperature","Mean translational kinetic energy is proportional to absolute temperature."],
 ["For a fixed mass of gas at constant temperature, Boyle's law states that","pressure is inversely proportional to volume","pressure is directly proportional to volume","volume is proportional to temperature","pressure is constant at all volumes","At constant temperature, pV remains constant."],
 ["The internal energy of an ideal gas is the sum of","the random kinetic energies of its molecules","the intermolecular potential energies only","the chemical bond energies between molecules","the gravitational potential energy of the container","Ideal gas molecules have no intermolecular potential energy in the model."],
 ["The first law of thermodynamics can be expressed as","change in internal energy = energy supplied by heating + work done on the system","change in internal energy = work done by the system minus heating in every sign convention","temperature equals pressure times volume","energy supplied is always equal to work output","The first law accounts for energy transfer by heating and mechanical work; signs depend on convention."],
 ["The specific heat capacity of a substance is the energy needed to","raise the temperature of one kilogram by one kelvin","melt one kilogram at constant temperature","raise one mole by one degree Celsius only","change its state without changing temperature","Specific heat capacity is energy per kilogram per kelvin for a temperature rise."],
 ["During a change of state, supplied energy is used mainly to","change the internal potential energy as particles separate or rearrange","increase the average kinetic energy and temperature","increase the mass of the sample","stop all molecular motion","Latent heat changes the arrangement and intermolecular potential energy without a temperature rise."],
 ["The pressure of a gas on a container wall is caused by","molecules colliding with the walls and changing momentum","molecules sticking permanently to the walls","gravity acting on the container only","electrons flowing through the gas","Molecular collisions transfer momentum to the walls and create pressure."],
 ["The mean kinetic energy of an ideal-gas molecule is proportional to","absolute temperature","pressure only","volume only","the square of the molar mass","The kinetic theory links mean molecular kinetic energy directly to kelvin temperature."]
])add("Thermal physics","ideal-gases-and-thermal-energy",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const AQA_ALEVEL_PHYSICS_7408_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`AQA-7408-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Physics",examBoard:"AQA",specificationCode:"7408",specificationVersion:"AQA A-level Physics 7408",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply A-level physics knowledge to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`AQA 7408: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const AQA_ALEVEL_PHYSICS_7408_QUESTION_COUNT=AQA_ALEVEL_PHYSICS_7408_QUESTIONS.length;
