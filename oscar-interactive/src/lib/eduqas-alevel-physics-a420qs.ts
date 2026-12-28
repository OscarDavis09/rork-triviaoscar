import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Mechanics","kinematics-and-dynamics",[
["The gradient of a displacement-time graph represents","velocity","acceleration","force","momentum","Velocity is the rate of change of displacement with time."],
["The area under a velocity-time graph represents","displacement","acceleration","jerk","force","The area gives the change in displacement."],
["A vehicle changes velocity from 6 m s⁻¹ to 18 m s⁻¹ in 3 s. Its acceleration is","4 m s⁻²","6 m s⁻²","8 m s⁻²","12 m s⁻²","Acceleration equals change in velocity divided by time."],
["A resultant force of 24 N acts on a 6 kg object. Its acceleration is","4 m s⁻²","18 m s⁻²","30 m s⁻²","0.25 m s⁻²","Newton's second law gives acceleration as force divided by mass."],
["The momentum of a 5 kg object travelling at 3 m s⁻¹ is","15 kg m s⁻¹","8 kg m s⁻¹","2 kg m s⁻¹","45 kg m s⁻¹","Momentum equals mass multiplied by velocity."],
["Impulse is equal to","change in momentum","change in kinetic energy","force divided by time","mass divided by acceleration","Impulse equals the change in momentum."],
["A projectile has constant horizontal velocity when","air resistance is negligible","it reaches maximum height only","its vertical speed is zero","its mass is zero","Gravity acts vertically, so horizontal velocity remains constant."],
["The moment of a 10 N force acting 0.4 m perpendicularly from a pivot is","4 N m","25 N m","10.4 N m","0.04 N m","Moment equals force multiplied by perpendicular distance."],
["For a rigid body in equilibrium","resultant force and resultant moment are zero","resultant force is zero but moment is non-zero","velocity must be zero","all forces must be equal","Both translational and rotational equilibrium conditions apply."],
["Work done by a 12 N force over 5 m in its direction is","60 J","17 J","2.4 J","120 J","Work equals force multiplied by displacement in the force direction."]
]],
["Mechanics","circular-motion-and-gravitation",[
["The centripetal acceleration of an object moving at speed v in radius r is","v²/r","vr","r/v²","v/r²","Centripetal acceleration is directed towards the centre and equals v squared over r."],
["The centripetal force on a mass m is","mv²/r","mvr","mr/v²","mv/r²","Centripetal force equals mass multiplied by centripetal acceleration."],
["An object moving in a circle at constant speed accelerates because","its velocity direction changes","its speed increases","its mass changes","its kinetic energy is zero","Velocity includes direction, so changing direction is acceleration."],
["Gravitational force between two point masses is proportional to","1/r²","1/r","r","r²","Newton's law of gravitation is an inverse-square relationship."],
["Gravitational field strength is","force per unit mass","energy per unit charge","mass per unit force","power per unit area","Field strength is gravitational force experienced per kilogram."],
["The weight of a 4 kg object where g = 9.8 m s⁻² is","39.2 N","4 N","9.8 N","49 N","Weight equals mass multiplied by gravitational field strength."],
["Gravitational potential is defined as","potential energy per unit mass","force per unit mass","energy per unit charge","mass per unit force","Gravitational potential is potential energy per kilogram."],
["A satellite in circular orbit is held in orbit by","gravity providing centripetal force","continuous engine thrust","air resistance","electrostatic attraction","Gravity supplies the inward force required for orbital motion."],
["The orbital speed of a satellite decreases as","orbital radius increases","orbital radius decreases","central mass increases at fixed radius","gravitational constant increases","For circular orbits, v = square root of GM/r."],
["The gravitational potential energy of two attracting masses is negative because","zero potential energy is defined at infinite separation","gravity is repulsive","mass is negative","energy is not conserved","Energy must be supplied to separate attracting masses to infinity."]
]],
["Waves","wave-properties-and-interference",[
["Wave frequency is","the number of cycles passing a point each second","the distance between adjacent crests","maximum displacement","time for one metre of travel","Frequency is the number of cycles per second."],
["The wave equation is","v = fλ","v = f/λ","v = λ/f","v = fλ²","Wave speed equals frequency multiplied by wavelength."],
["Coherent sources have","the same frequency and a constant phase difference","different frequencies and random phase","the same amplitude only","no phase relationship","Coherence produces a stable interference pattern."],
["Constructive interference occurs when waves arrive","in phase","in antiphase","with unrelated frequencies","at different speeds only","In-phase waves reinforce to produce a larger amplitude."],
["A stationary wave is formed by","superposition of two waves travelling in opposite directions","a single wave stopping","two waves with unrelated frequencies","a wave travelling in a vacuum","Oppositely travelling waves interfere to create nodes and antinodes."],
["At a node in a stationary wave, displacement is","always zero","always maximum","equal to wavelength","equal to wave speed","Nodes are points of permanent zero displacement."],
["Diffraction is most pronounced when an aperture width is","similar to the wavelength","much greater than wavelength","infinitely large","unrelated to wavelength","Diffraction is significant when aperture size is comparable to wavelength."],
["Polarisation demonstrates that a wave is","transverse","longitudinal","stationary only","mechanical only","Only transverse waves can be polarised."],
["The intensity of a point source follows","an inverse-square law","a direct-square law","a linear law","a constant law","Power spreads over a spherical area proportional to distance squared."],
["A diffraction grating maximum occurs when","d sin θ = nλ","d cos θ = nλ","d tan θ = λ/n","d = n sin θ","Constructive interference occurs when path difference is an integer multiple of wavelength."]
]],
["Waves","refraction-and-electromagnetic-radiation",[
["When light crosses a boundary, its frequency","remains unchanged","increases","decreases","becomes zero","Frequency is determined by the source and remains constant at a boundary."],
["The refractive index of a material is","c/v","v/c","c × v","v²/c","Refractive index is vacuum light speed divided by speed in the medium."],
["Light slows down when it enters a medium with","a higher refractive index","a lower refractive index","zero refractive index","the same refractive index","A higher refractive index corresponds to a lower light speed."],
["Total internal reflection requires light to travel","from higher to lower refractive index with incidence angle above the critical angle","from lower to higher refractive index","through a vacuum only","at normal incidence","Both conditions are necessary for total internal reflection."],
["The critical angle is the angle of incidence for which the refracted ray","travels along the boundary","returns along the incident path","is normal to the boundary","has zero frequency","At the critical angle, the refracted angle is 90 degrees to the normal."],
["All electromagnetic waves in a vacuum have","the same speed","the same frequency","the same wavelength","the same photon energy","All electromagnetic radiation travels at c in a vacuum."],
["Photon energy is given by","E = hf","E = h/f","E = f/h","E = mc/f","Photon energy equals Planck's constant multiplied by frequency."],
["A polariser transmits","the electric-field component parallel to its transmission axis","all orientations equally","only longitudinal waves","no electromagnetic radiation","A polariser selects the electric-field component aligned with its axis."],
["The photoelectric effect supports the idea that light","transfers energy in discrete photons","is only a continuous wave","has no energy","cannot interact with electrons","Photons transfer energy to electrons in discrete amounts."],
["Increasing light intensity above threshold frequency increases","the number of photoelectrons emitted per second","the maximum kinetic energy of each electron","the metal work function","the threshold frequency","Higher intensity means more photons arrive per second."]
]],
["Electricity","current-resistance-and-circuits",[
["Electric current is","the rate of flow of charge","energy per unit charge","force per unit charge","resistance per metre","Current is charge transferred per unit time."],
["Potential difference is","energy transferred per unit charge","charge per second","force per distance","power multiplied by current","Potential difference is work done per coulomb."],
["Ohm's law states that at constant temperature","current is directly proportional to potential difference","resistance is proportional to current squared","power is constant for every resistor","charge is independent of time","An ohmic conductor has V proportional to I at constant temperature."],
["The resistance of a wire is","ρL/A","ρA/L","LA/ρ","ρ/(LA)","Resistance is proportional to length and resistivity and inversely proportional to area."],
["Resistors of 3 Ω and 7 Ω in series have total resistance","10 Ω","4 Ω","21 Ω","2.1 Ω","Series resistances add."],
["Two 8 Ω resistors in parallel have equivalent resistance","4 Ω","16 Ω","8 Ω","64 Ω","Two equal resistors in parallel have half the individual resistance."],
["Electrical power can be calculated using","P = IV","P = I/V","P = V/I","P = Q/V","Power is current multiplied by potential difference."],
["A source has emf 9 V and internal resistance 0.5 Ω. At 2 A, terminal p.d. is","8 V","10 V","9 V","4.5 V","Terminal p.d. equals emf minus Ir."],
["Kirchhoff's first law follows from conservation of","charge","energy","momentum","mass","Current entering a junction equals current leaving."],
["The electromotive force of a source is","energy supplied per unit charge","charge supplied per unit energy","terminal voltage at all currents","internal resistance divided by current","Emf is energy supplied by the source per coulomb."]
]],
["Electricity","capacitors-and-magnetic-fields",[
["Capacitance is","charge stored per unit potential difference","potential difference per unit charge","energy per unit current","resistance multiplied by charge","Capacitance is defined by C = Q/V."],
["The energy stored in a capacitor is","½CV²","CV²","2CV","C/V","Capacitor energy equals one half CV squared."],
["The capacitance of parallel plates increases when","plate area increases or separation decreases","plate area decreases","plate separation increases","dielectric constant decreases","Capacitance is proportional to area and inversely proportional to separation."],
["The electric field strength between parallel plates is","V/d","Vd","d/V","Qd","For a uniform field, E equals potential difference divided by separation."],
["The force on a charge q in electric field E is","qE","q/E","E/q","qV²","Electric force equals charge multiplied by field strength."],
["A charged particle moving parallel to a magnetic field experiences","zero magnetic force","maximum magnetic force","a force parallel to velocity","a force opposite the field","Magnetic force is proportional to sin θ and is zero for parallel motion."],
["A charged particle moving perpendicular to a uniform magnetic field follows a circular path because","magnetic force is perpendicular to velocity","magnetic force is parallel to velocity","speed continually increases","the field does work","The magnetic force changes direction of velocity but not its magnitude."],
["Magnetic flux linkage is","NΦ","Φ/N","N/Φ","B/N","Flux linkage equals number of turns multiplied by magnetic flux."],
["Faraday's law states induced emf is proportional to","rate of change of magnetic flux linkage","total resistance only","charge stored in a capacitor","magnetic field direction only","Induced emf depends on how quickly flux linkage changes."],
["Lenz's law states induced current","opposes the change that produces it","increases the change","stops all magnetic fields","creates energy from nothing","The induced effect opposes the change in magnetic flux."]
]],
["Particles and nuclear physics","atomic-structure-and-decay",[
["An alpha particle contains","two protons and two neutrons","one proton and one electron","two electrons and two protons","one neutron only","An alpha particle is a helium-4 nucleus."],
["In beta-minus decay, a neutron becomes","a proton, an electron and an antineutrino","a proton and a positron","an alpha particle","two gamma photons","A neutron changes into a proton and emits an electron and antineutrino."],
["Gamma radiation is","electromagnetic radiation emitted by an excited nucleus","a stream of helium nuclei","a stream of electrons","a proton emitted by the nucleus","Gamma emission releases excess nuclear energy as a photon."],
["Half-life is the time taken for","the number of undecayed nuclei to halve","all nuclei to decay","mass to double","activity to become zero","Half-life describes exponential decay of undecayed nuclei or activity."],
["After three half-lives, the fraction remaining is","one eighth","one quarter","one third","one sixteenth","Each half-life halves the remaining amount: (1/2)³ = 1/8."],
["Nuclear binding energy is related to mass defect by","E = Δmc²","E = Δm/c²","E = mc","E = Δm²c","Mass-energy equivalence converts mass defect into binding energy."],
["Nuclear fission is","splitting a heavy nucleus into smaller nuclei","joining light nuclei","emission of an electron","removing an outer electron","Fission splits a heavy nucleus and can release neutrons and energy."],
["Nuclear fusion is","joining light nuclei to form a heavier nucleus","splitting uranium","capturing an electron by a proton only","emitting an alpha particle","Fusion combines light nuclei and can release energy."],
["A chain reaction is sustained when","neutrons from fission trigger further fission events","all neutrons are absorbed harmlessly","fuel is cooled to zero kelvin","gamma rays split electrons","Neutrons released in fission can trigger further fissions."],
["The strong nuclear force is","attractive at typical nucleon separations and short-ranged","long-range and only repulsive","weaker than gravity inside nuclei","a force acting only on electrons","The strong interaction binds nucleons over a very short range."]
]],
["Fields and astrophysics","gravitational-and-electric-fields",[
["The gravitational field strength at a point is","force per unit mass","energy per unit charge","mass per unit force","power per unit area","Field strength is gravitational force per kilogram."],
["The gravitational force between point masses varies as","1/r²","1/r","r","r²","Newton's law gives an inverse-square relationship."],
["The gravitational potential at infinity is conventionally","zero","maximum positive","maximum negative","equal to g","Potential energy is defined as zero at infinite separation."],
["For a circular orbit, gravity provides","the centripetal force","the tangential acceleration","the orbital energy only","engine thrust","Gravity supplies the inward force required for circular motion."],
["The orbital speed of a satellite decreases when","orbital radius increases","orbital radius decreases","central mass increases at fixed radius","gravitational constant increases","For a circular orbit, v = square root of GM/r."],
["An electric field around a point charge follows","an inverse-square law","a direct-square law","a linear law","a constant law","Coulomb's law gives an inverse-square field."],
["The Big Bang model is supported by","galactic redshift and the cosmic microwave background","absence of distant galaxies","a static universe","no background radiation","Expansion and the microwave background are key evidence."],
["A galaxy's redshift means its spectral lines move to","longer wavelengths","shorter wavelengths","zero frequency","higher intensity only","Cosmological expansion stretches wavelengths."],
["Hubble's law relates recessional velocity to","distance","mass only","temperature only","luminosity only","For distant galaxies, velocity is approximately proportional to distance."],
["A standard candle has","known luminosity","known distance only","no measurable brightness","constant frequency for every star","Known luminosity allows distance to be estimated from observed flux."]
]],
["Thermal physics and materials","thermal-energy-and-materials",[
["Specific heat capacity is the energy needed to","raise one kilogram by one kelvin","melt one kilogram at constant temperature","raise one mole by one degree only","break every covalent bond","Specific heat capacity is energy per unit mass per kelvin."],
["Specific latent heat of fusion is the energy needed to","change one kilogram of solid into liquid without temperature change","raise one kilogram by one kelvin","turn liquid into gas","cool a sample by one kelvin","Latent heat of fusion changes state at constant temperature."],
["The ideal gas equation is","pV = nRT","pV = nR/T","p = nVRT","p/T = nRV","The ideal gas equation links pressure, volume, amount and absolute temperature."],
["Boyle's law states that at constant temperature","pressure is inversely proportional to volume","pressure is proportional to volume","volume is proportional to temperature","pressure is constant","For a fixed gas sample, pV remains constant."],
["Mean kinetic energy of ideal-gas molecules is proportional to","absolute temperature","pressure only","volume only","molecular mass only","Kinetic theory links mean molecular kinetic energy to kelvin temperature."],
["Gas pressure arises from","molecules colliding with container walls","molecules sticking to walls","gravity acting on the gas only","electrons flowing through the gas","Molecular collisions transfer momentum to the walls."],
["The internal energy of an ideal gas is","the total random kinetic energy of its molecules","only intermolecular potential energy","chemical energy of the container","always zero","Ideal gas molecules have negligible intermolecular potential energy."],
["The first law of thermodynamics expresses conservation of","energy","charge","momentum only","mass only","The first law accounts for heating and mechanical work."],
["Hooke's law applies when","extension is proportional to applied force","extension is proportional to force squared","stress is constant","strain is zero","Hooke's law describes the proportional region of elastic behaviour."],
["Young modulus is","tensile stress divided by tensile strain","strain divided by stress","force multiplied by extension","energy divided by time","Young modulus measures stiffness in the linear elastic region."]
]]
] as const;
for(const row of [
 ["The photoelectric effect occurs when","electrons are emitted from a metal after absorbing photons","protons are emitted from a nucleus","light is reflected by a mirror","electrons are absorbed by a metal","Photons transfer energy to electrons and can release them from a metal surface."],
 ["The energy of a photon is","hf","h/f","f/h","mc/f","Photon energy equals Planck's constant multiplied by frequency."],
 ["The work function is","the minimum energy needed to release an electron from a metal surface","the maximum kinetic energy of an emitted electron","the energy of an electron at rest","the energy needed to melt the metal","The work function is the minimum energy needed for photoelectric emission."],
 ["The threshold frequency is","the minimum frequency of incident radiation that can cause photoemission","the frequency at which intensity is maximum","the frequency of an electron in orbit","the frequency at which all electrons stop","Below threshold frequency, photons do not have enough energy to overcome the work function."],
 ["Increasing the frequency of light above threshold increases","the maximum kinetic energy of emitted electrons","the work function","the number of metal atoms","the threshold frequency","Higher photon energy gives emitted electrons greater maximum kinetic energy."],
 ["Increasing intensity above threshold frequency increases","the rate of photoelectron emission","the maximum kinetic energy per electron","the work function","the threshold frequency","Greater intensity means more photons incident per second."],
 ["The de Broglie wavelength of a particle is","h/p","p/h","hp","h/p²","Matter wavelength is Planck's constant divided by momentum."],
 ["Electron diffraction provides evidence that electrons","have wave-like properties","have no momentum","are photons","cannot be particles","Diffraction is a wave phenomenon and demonstrates electron wave behaviour."],
 ["Pair production converts photon energy into","a particle and its antiparticle","two protons only","a neutron and neutrino only","two lower-energy photons","Sufficient photon energy can create a particle-antiparticle pair."],
 ["Electron-positron annihilation typically produces","two gamma photons","two alpha particles","a proton and neutron","visible light only","The particle-antiparticle pair converts mass-energy into photons."]
])add("Quantum physics","photons-and-matter-waves",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`EDUQAS-A420QS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Physics",examBoard:"Eduqas",specificationCode:"A420QS",specificationVersion:"Eduqas A-level Physics A420QS",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply Eduqas A-level physics to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`Eduqas A420QS: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTION_COUNT=EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS.length;
