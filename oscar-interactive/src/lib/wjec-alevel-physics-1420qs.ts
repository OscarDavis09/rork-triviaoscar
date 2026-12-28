import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Mechanics","motion-and-forces",[
["The gradient of a displacement-time graph gives","velocity","acceleration","force","momentum","Velocity is the rate of change of displacement with time."],
["The area under a velocity-time graph gives","displacement","acceleration","jerk","force","Integrating velocity over time gives displacement."],
["A car increases speed from 5 m s⁻¹ to 17 m s⁻¹ in 4 s. Its average acceleration is","3 m s⁻²","4 m s⁻²","5.5 m s⁻²","12 m s⁻²","Acceleration is the change in velocity divided by time."],
["The resultant force on a 4 kg object accelerating at 2.5 m s⁻² is","10 N","6.5 N","1.6 N","16 N","Newton's second law gives F = ma."],
["The momentum of a 3 kg object moving at 8 m s⁻¹ is","24 kg m s⁻¹","11 kg m s⁻¹","5 kg m s⁻¹","32 kg m s⁻¹","Momentum is mass multiplied by velocity."],
["Impulse is equal to","change in momentum","change in kinetic energy","force divided by time","mass multiplied by acceleration","Impulse is the change in momentum and equals force-time area."],
["A projectile has no horizontal acceleration when","air resistance is negligible","its vertical velocity is zero","it reaches maximum height","its mass is zero","Gravity acts vertically, leaving horizontal velocity constant."],
["The moment of a 15 N force acting 0.2 m perpendicularly from a pivot is","3 N m","75 N m","15.2 N m","0.013 N m","Moment equals force multiplied by perpendicular distance."],
["A body in static equilibrium must have","zero resultant force and zero resultant moment","zero velocity only","zero weight","equal forces in one direction only","Both translational and rotational equilibrium conditions must be satisfied."],
["The work done by a 20 N force moving an object 4 m in the force direction is","80 J","24 J","5 J","16 J","Work is force multiplied by displacement in the direction of the force."]
]],
["Mechanics","circular-motion-and-gravitation",[
["The centripetal acceleration of an object moving at speed v in radius r is","v²/r","vr","r/v²","v/r²","Centripetal acceleration is directed towards the centre and equals v squared over r."],
["The centripetal force on a mass m is","mv²/r","mvr","mr/v²","mv/r²","Substitute centripetal acceleration into Newton's second law."],
["An object moving in a circle at constant speed is accelerating because","its velocity direction is changing","its speed is increasing","its mass is changing","its kinetic energy is zero","Velocity includes direction, so a change in direction is acceleration."],
["The gravitational force between two point masses varies with separation r as","1/r²","1/r","r","r²","Newton's law of gravitation is an inverse-square law."],
["Gravitational field strength is defined as","force per unit mass","energy per unit charge","mass per unit force","power per unit area","Field strength is the gravitational force experienced per kilogram."],
["The weight of a 2.5 kg object where g = 9.8 m s⁻² is","24.5 N","12.3 N","9.8 N","2.5 N","Weight equals mass multiplied by gravitational field strength."],
["The gravitational potential at infinity is conventionally","zero","maximum positive","maximum negative","equal to g","Potential is defined to be zero at infinite separation."],
["A satellite in a circular orbit is kept in orbit by","gravitational force providing centripetal force","thrust from its engines at all times","air resistance","electrostatic attraction","Gravity supplies the inward force required for orbital motion."],
["The orbital speed of a satellite decreases as","orbital radius increases","orbital radius decreases","central mass increases at fixed radius","gravitational constant increases","For a circular orbit, v = square root of GM/r."],
["The gravitational potential energy of two point masses is negative because","the zero of potential energy is defined at infinite separation and gravity is attractive","gravity is a repulsive force","the masses have negative values","energy is not conserved","Work must be done against gravity to separate the masses to infinity."]
]],
["Waves","wave-properties-and-superposition",[
["The frequency of a wave is","the number of cycles passing a point per second","the distance between adjacent crests","the maximum displacement","the time for one cycle","Frequency is measured in hertz and counts cycles per second."],
["The relationship between wave speed, frequency and wavelength is","v = fλ","v = f/λ","v = λ/f","v = fλ²","Wave speed equals frequency multiplied by wavelength."],
["Two coherent waves have","the same frequency and a constant phase difference","different frequencies and random phase","the same amplitude only","no phase relationship","Coherence is necessary for a stable interference pattern."],
["Constructive interference occurs when waves arrive","in phase","in antiphase","with unrelated frequencies","at different speeds only","In-phase waves reinforce and produce a larger resultant amplitude."],
["A stationary wave forms when","two waves of the same frequency travel in opposite directions and superpose","one wave stops moving","two waves have unrelated frequencies","a wave travels through a vacuum","Opposing waves interfere to form fixed nodes and antinodes."],
["At an antinode of a stationary wave, the amplitude is","maximum","zero","equal to half a wavelength","always changing its position","Antinodes are points of maximum oscillation."],
["Diffraction is most pronounced when an aperture is","similar in width to the wavelength","much wider than the wavelength","infinitely wide","unrelated to wavelength","Diffraction is significant when aperture size is comparable to wavelength."],
["Polarisation is evidence that a wave is","transverse","longitudinal","stationary only","mechanical only","Only transverse waves have oscillations that can be restricted to one plane."],
["The intensity of a point source decreases with distance according to","an inverse-square law","a direct-square law","a linear law","an exponential law in all media","Power spreads over a spherical surface whose area is proportional to r squared."],
["A diffraction grating produces principal maxima when","d sin θ = nλ","d cos θ = nλ","d tan θ = λ/n","d = n sin θ","Constructive interference occurs when the path difference is an integer multiple of wavelength."]
]],
["Waves","refraction-and-electromagnetic-radiation",[
["When light enters glass from air, its frequency","does not change","increases","decreases","becomes zero","Frequency is determined by the source and remains constant across a boundary."],
["The refractive index of a medium is","c/v","v/c","c × v","v²/c","Refractive index is the ratio of vacuum light speed to speed in the medium."],
["When light enters a medium with a higher refractive index, its speed","decreases","increases","stays the same","becomes infinite","A higher refractive index corresponds to a lower light speed."],
["Total internal reflection occurs when light travels","from higher to lower refractive index with incidence angle above the critical angle","from lower to higher refractive index at any angle","through a vacuum only","at normal incidence","Both the direction of travel and critical-angle condition are required."],
["The critical angle is the angle of incidence for which the refracted ray","travels along the boundary","returns along the incident path","is normal to the boundary","has zero wavelength","At the critical angle, the refracted angle is 90 degrees to the normal."],
["All electromagnetic waves in a vacuum have","the same speed","the same wavelength","the same frequency","the same photon energy","All electromagnetic radiation travels at c in a vacuum."],
["Photon energy is given by","E = hf","E = h/f","E = f/h","E = mc/f","Photon energy is Planck's constant multiplied by frequency."],
["A polarising filter transmits","the electric-field component parallel to its transmission axis","all orientations equally","only longitudinal waves","no electromagnetic radiation","A polariser selects the component aligned with its transmission axis."],
["The photoelectric effect supports the idea that light","transfers energy in discrete photons","is only a continuous wave","has no energy","cannot interact with electrons","Photoelectric emission is explained by photons transferring energy to electrons."],
["Increasing intensity above the threshold frequency increases","the number of emitted photoelectrons per second","the maximum kinetic energy of each electron","the metal's work function","the threshold frequency","Greater intensity means more incident photons each second."]
]],
["Electricity","current-circuits-and-resistance",[
["Electric current is","the rate of flow of charge","energy per unit charge","force per unit charge","resistance per metre","Current is charge transferred per unit time."],
["Potential difference is","energy transferred per unit charge","charge transferred per second","force per unit distance","power multiplied by current","Potential difference is work done per coulomb."],
["Ohm's law applies when","current is directly proportional to potential difference at constant temperature","resistance increases with voltage in all cases","power remains constant","charge is independent of time","For an ohmic conductor at constant temperature, V is proportional to I."],
["The resistance of a wire is given by","ρL/A","ρA/L","LA/ρ","ρ/(LA)","Resistance increases with length and resistivity and decreases with cross-sectional area."],
["Two resistors of 4 Ω and 6 Ω in series have total resistance","10 Ω","2 Ω","24 Ω","1.5 Ω","Series resistances add directly."],
["Two 6 Ω resistors connected in parallel have equivalent resistance","3 Ω","12 Ω","6 Ω","36 Ω","For two equal parallel resistors, equivalent resistance is half of one."],
["Electrical power can be calculated using","P = IV","P = I/V","P = V/I","P = Q/V","Power is the rate of energy transfer and equals current multiplied by voltage."],
["A cell has emf 12 V and internal resistance 1 Ω. When current is 2 A, terminal p.d. is","10 V","14 V","12 V","6 V","Terminal p.d. equals emf minus the lost volts Ir."],
["Kirchhoff's first law is based on conservation of","charge","energy","momentum","mass","Current entering a junction equals current leaving because charge is conserved."],
["The emf of a source is","energy supplied per unit charge","charge supplied per unit energy","terminal p.d. at every current","internal resistance divided by current","Emf is energy supplied by the source per coulomb."]
]],
["Electricity","capacitors-and-electric-fields",[
["Capacitance is defined as","charge stored divided by potential difference","potential difference divided by charge","energy divided by current","resistance multiplied by voltage","Capacitance is the charge stored per unit potential difference, C = Q/V."],
["The energy stored in a capacitor is","½CV²","CV²","2CV","C/V","The stored energy is one half capacitance multiplied by voltage squared."],
["The capacitance of parallel plates increases if","plate area increases","plate separation increases","the dielectric constant decreases","plate area decreases","Capacitance is proportional to plate area and inversely proportional to separation."],
["The electric field strength between parallel plates is","V/d","Vd","d/V","Qd","For a uniform field, electric field strength equals potential difference divided by separation."],
["The force on a charge q in an electric field E is","qE","q/E","E/q","qV²","Electric force equals charge multiplied by field strength."],
["The direction of an electric field is defined by","the force on a positive test charge","the motion of an electron in every case","the direction of current","the direction of magnetic field","Field direction is defined as the force direction on a positive test charge."],
["A charged particle moving parallel to a uniform magnetic field experiences","zero magnetic force","maximum magnetic force","a force parallel to its velocity","a force opposite to the field","The magnetic force depends on sin θ and is zero when velocity is parallel to the field."],
["A charged particle moving perpendicular to a magnetic field follows a circular path because","the magnetic force is perpendicular to its velocity","the magnetic force acts along its velocity","the particle's speed continually increases","the field does work on the particle","The perpendicular force changes direction of velocity but not its speed."],
["Faraday's law states that induced emf is proportional to","the rate of change of magnetic flux linkage","the total resistance","the charge on a capacitor","the magnetic field direction only","Induced emf depends on how rapidly flux linkage changes."],
["Lenz's law states that induced current acts to","oppose the change producing it","increase the change producing it","stop all magnetic fields","create energy from nothing","The induced effect opposes the change in magnetic flux that caused it."]
]],
["Particles and nuclear physics","atomic-and-nuclear-structure",[
["An alpha particle consists of","two protons and two neutrons","one proton and one electron","two electrons and two protons","one neutron only","An alpha particle is a helium-4 nucleus."],
["In beta-minus decay, a neutron becomes","a proton, an electron and an antineutrino","a proton and a positron","an alpha particle","two gamma photons","A neutron changes into a proton while emitting an electron and antineutrino."],
["Gamma radiation is","a high-energy electromagnetic photon emitted by a nucleus","a helium nucleus","a fast electron","a proton","Gamma emission releases excess nuclear energy as electromagnetic radiation."],
["The half-life is the time taken for","the number of undecayed nuclei to halve","all nuclei to decay","the mass to double","the activity to become zero","Half-life describes the exponential decrease in undecayed nuclei or activity."],
["After two half-lives, the fraction of radioactive nuclei remaining is","one quarter","one half","one eighth","one sixteenth","Each half-life halves the remaining amount."],
["Nuclear binding energy is related to mass defect by","E = Δmc²","E = Δm/c²","E = mc","E = Δm²c","Mass-energy equivalence converts mass defect into binding energy."],
["Nuclear fission is","the splitting of a heavy nucleus into smaller nuclei","the joining of light nuclei","the emission of an electron from an atom","the loss of an outer electron","Fission splits a heavy nucleus and can release energy and neutrons."],
["Nuclear fusion is","the joining of light nuclei to form a heavier nucleus","the splitting of uranium","the capture of an electron by a proton","the emission of an alpha particle","Fusion combines light nuclei and can release energy."],
["A chain reaction is sustained when","neutrons from one fission event trigger further fissions","all neutrons are absorbed without causing fission","the fuel is cooled to absolute zero","gamma rays split electrons","Neutrons released in fission can cause additional fission events."],
["The strong nuclear force is","attractive at typical nucleon separations and short-ranged","long-range and only repulsive","weaker than gravity inside nuclei","a force acting only on electrons","The strong interaction binds nucleons over a very short range."]
]],
["Fields and astrophysics","fields-and-orbits",[
["Gravitational potential is","potential energy per unit mass","force per unit mass","energy per unit charge","mass per unit force","Gravitational potential is defined as work done per unit mass from infinity."],
["The gravitational field around a point mass is proportional to","1/r²","1/r","r","r²","The field strength follows an inverse-square law."],
["For a circular orbit, the orbital period depends on","orbital radius and central mass","satellite colour","satellite charge only","the satellite's temperature","Kepler's laws relate orbital period to orbital radius and central mass."],
["A geostationary satellite must have an orbital period of","24 hours","12 hours","48 hours","1 hour","It remains above the same point on Earth by matching Earth's rotation period."],
["An electric field around a point charge has magnitude proportional to","1/r²","r²","r","1/r","Coulomb's law gives an inverse-square field."],
["The Big Bang model is supported by","galactic redshift and the cosmic microwave background","the absence of distant galaxies","a static universe","the lack of background radiation","Expansion and the microwave background are central evidence."],
["A galaxy's redshift indicates that its spectral lines have","shifted to longer wavelengths","shifted to shorter wavelengths","disappeared","become more intense only","Expansion stretches light wavelengths, producing cosmological redshift."],
["Hubble's law relates recessional velocity to","distance","mass only","temperature only","luminosity only","For distant galaxies, recession velocity is approximately proportional to distance."],
["A standard candle has","a known luminosity","a known distance only","no measurable brightness","a constant frequency for every star","Known luminosity allows distance to be estimated from observed flux."],
["The cosmic microwave background is","relic radiation from the early hot universe","radiation emitted by the Sun","a radio signal from one galaxy","a type of gamma decay","The CMB is cooled radiation left from the early universe."]
]],
["Thermal physics and materials","thermal-energy-and-gas-laws",[
["The specific heat capacity of a material is the energy needed to","raise the temperature of one kilogram by one kelvin","melt one kilogram at constant temperature","raise one mole by one degree only","break every covalent bond","Specific heat capacity is energy per unit mass per kelvin."],
["The latent heat of fusion is the energy needed to","change one kilogram from solid to liquid without temperature change","raise one kilogram by one kelvin","change a gas directly into a solid","increase pressure at constant volume","Latent heat changes state without changing temperature."],
["The ideal gas equation is","pV = nRT","pV = nR/T","p = nVRT","p/T = nRV","The equation relates pressure, volume, amount of gas and absolute temperature."],
["For a fixed mass of gas at constant temperature, Boyle's law states","pressure is inversely proportional to volume","pressure is directly proportional to volume","volume is proportional to temperature","pressure is constant","The product pV remains constant at constant temperature."],
["The mean kinetic energy of gas molecules is proportional to","absolute temperature","pressure only","volume only","molecular mass only","Kinetic theory relates mean molecular kinetic energy to kelvin temperature."],
["Gas pressure is caused by","molecules colliding with the container walls","molecules sticking to the walls","gravity acting on the gas only","electrons flowing through the gas","Molecular collisions transfer momentum to the walls and create pressure."],
["The internal energy of an ideal gas is","the total random kinetic energy of its molecules","only intermolecular potential energy","the chemical energy of the container","always zero","Ideal gas molecules have negligible intermolecular potential energy."],
["The first law of thermodynamics expresses conservation of","energy","charge","momentum only","mass only","The first law accounts for energy transferred by heating and work."],
["A material obeys Hooke's law when","extension is proportional to applied force","extension is proportional to force squared","stress is constant","strain is zero","Hooke's law applies in the proportional region."],
["Young modulus is defined as","tensile stress divided by tensile strain","strain divided by stress","force multiplied by extension","energy divided by time","Young modulus is a measure of stiffness."]
]]
] as const;
for(const row of [
 ["The specific latent heat of vaporisation is the energy needed to","change one kilogram of liquid into gas without a temperature change","raise one kilogram by one kelvin","melt one kilogram of solid","cool one kilogram by one kelvin","Latent heat of vaporisation changes liquid to gas at constant temperature."],
 ["The equation for thermal energy transferred during a temperature change is","Q = mcΔT","Q = mL","Q = IVt","Q = Pt²","Specific heat capacity relates energy, mass and temperature change."],
 ["A gas is heated at constant volume. Its pressure rises because","molecules have greater average kinetic energy and collide more forcefully","the number of molecules increases","the molecules become larger","the container expands","Higher temperature increases molecular speeds and collision momentum transfer."],
 ["For an ideal gas at constant pressure, volume is proportional to","absolute temperature","pressure","the square of temperature","the reciprocal of temperature","Charles's law states V is proportional to kelvin temperature at constant pressure."],
 ["The average kinetic energy of an ideal-gas molecule is","proportional to absolute temperature","proportional to pressure squared","independent of temperature","proportional to molecular volume","Kinetic theory links mean translational kinetic energy directly to kelvin temperature."],
 ["The internal energy of a system can change through","heating and work done on or by the system","mass alone","charge transfer only","a change in colour","The first law accounts for energy transfer by heating and mechanical work."],
 ["A thermodynamic system is in thermal equilibrium when","there is no net heat flow between it and its surroundings","its temperature is zero kelvin","its pressure is zero","it contains no internal energy","Thermal equilibrium means equal temperatures and no net heat transfer."],
 ["A real gas behaves most like an ideal gas at","high temperature and low pressure","low temperature and high pressure","high pressure and low temperature","all conditions equally","Intermolecular forces and molecular volume matter less at high temperature and low pressure."],
 ["The pressure of an ideal gas is related to molecular motion because","molecules transfer momentum to container walls during collisions","molecules attract the walls continuously","molecules stop moving at constant pressure","gravity is the only cause of pressure","Pressure arises from the rate of momentum transfer to the container walls."],
 ["The coefficient of linear expansion describes","fractional change in length per kelvin temperature change","change in mass per degree","change in pressure per unit volume","energy required to melt a material","The coefficient relates fractional length change to temperature change."]
])add("Thermal physics and materials","thermal-properties-and-gas-laws",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`WJEC-1420QS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Physics",examBoard:"WJEC",specificationCode:"1420QS",specificationVersion:"WJEC A-level Physics 1420QS",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply WJEC A-level physics to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`WJEC 1420QS: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const WJEC_ALEVEL_PHYSICS_1420QS_QUESTION_COUNT=WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS.length;
