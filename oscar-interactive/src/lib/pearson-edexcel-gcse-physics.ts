import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
type Item=Omit<OriginalMockQuestion,"id"|"title">;
function buildPaper(tier:"Foundation"|"Higher",paperNumber:1|2,items:Item[]):OriginalMockBlueprint{
 const total=items.reduce((sum,item)=>sum+item.marks,0);
 if(items.length!==10||total!==100)throw new Error("Pearson Edexcel GCSE Physics paper must contain ten questions and 100 marks");
 const tierCode=tier==="Foundation"?"F":"H";
 const topics=paperNumber===1
 ?["Topic 1 · Key concepts of physics","Topic 2 · Motion and forces","Topic 3 · Conservation of energy","Topic 4 · Waves","Topic 5 · Light and the electromagnetic spectrum","Topic 6 · Radioactivity","Topic 7 · Astronomy"]
 :["Topic 1 · Key concepts of physics","Topic 8 · Energy – forces doing work","Topic 9 · Forces and their effects","Topic 10 · Electricity and circuits","Topic 11 · Static electricity","Topic 12 · Magnetism and the motor effect","Topic 13 · Electromagnetic induction","Topic 14 · Particle model","Topic 15 · Forces and matter"];
 return {
  id:"pearson-edexcel-gcse-physics-1ph0-"+paperNumber+tierCode.toLowerCase(),
  title:"Physics · Paper "+paperNumber+" · "+tier+" Tier",
  qualification:"GCSE",board:"Pearson Edexcel",subject:"Physics",
  specificationCode:"1PH0/"+paperNumber+tierCode,
  specificationReferenceUrl:"https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-physics-spec.pdf",
  paperNumber,tier,durationMinutes:105,maximumMarks:100,calculatorAllowed:true,
  topics,questionTypes:["Multiple-choice","Short answer","Physics calculations","Core practical methods and data","Extended open-response questions"],
  questions:items.map((item,index)=>({...item,id:"edx-physics-"+tier.toLowerCase()+"-p"+paperNumber+"-q"+String(index+1).padStart(2,"0"),title:"Question "+(index+1)})),
 };
}
const m=(topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number):Item=>({topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance:"Award one mark for the correct option."});
const s=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"short",marks,prompt,guidance});
const c=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"calculation",marks,prompt,guidance});
const l=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"long",marks,prompt,guidance});

const f1:Item[]=[
m("Topic 1 · Key concepts of physics","Which is the SI unit of force?",["Joule","Newton","Watt","Pascal"],1),
s("Topic 1 · Key concepts of physics",9,"Explain the difference between scalar and vector quantities. Give two examples of each and explain why direction matters for vectors.","Scalars have magnitude only, e.g. distance, speed, mass, energy. Vectors have magnitude and direction, e.g. displacement, velocity, force, acceleration. Direction is needed to describe resultant effects."),
c("Topic 2 · Motion and forces",8,"A cyclist travels 1.8 km in 4 minutes. Calculate the average speed in m/s.","1.8 km=1,800 m; 4 min=240 s; speed=1,800÷240=7.5 m/s."),
l("Topic 2 · Motion and forces",10,"Describe how a distance-time graph can be used to determine speed and explain what a horizontal section represents.","Gradient represents speed; steeper gradient means greater speed; horizontal section means stationary; calculate speed from change in distance ÷ change in time."),
s("Topic 3 · Conservation of energy",10,"Describe the energy transfers when a ball is dropped and bounces on the floor. Explain why it does not return to its original height.","Gravitational potential energy transfers to kinetic energy; impact transfers energy to elastic potential, sound and thermal stores; some energy dissipated to surroundings; less mechanical energy remains so rebound height lower."),
l("Topic 4 · Waves",10,"Describe the differences between transverse and longitudinal waves and explain how wavelength and frequency are measured.","Transverse oscillations perpendicular to energy transfer; longitudinal parallel with compressions/rarefactions. Wavelength distance between equivalent points; frequency waves per second/oscillations per second."),
c("Topic 4 · Waves",12,"A water wave has a frequency of 5 Hz and a wavelength of 0.8 m. Calculate its speed. Then calculate the time period.","v=fλ=5×0.8=4 m/s; T=1/f=0.2 s."),
s("Topic 5 · Light and the electromagnetic spectrum",12,"State the order of the electromagnetic spectrum from longest to shortest wavelength and give one use of two regions.","Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma. Valid uses such as radio communication, microwave cooking/satellite, IR heaters, visible vision, UV security/sterilisation, X-ray imaging, gamma radiotherapy."),
l("Topic 6 · Radioactivity",14,"Explain the differences between alpha, beta and gamma radiation in terms of their nature, ionising ability and penetrating power.","Alpha is helium nucleus, strongly ionising, stopped by paper/skin; beta is fast electron, moderately ionising, stopped by thin aluminium; gamma is EM wave, weakly ionising, highly penetrating, reduced by thick lead/concrete."),
l("Topic 7 · Astronomy",14,"Describe the life cycle of a star similar in mass to the Sun and explain how evidence supports the idea that the Universe is expanding.","Nebula collapses to protostar; main sequence hydrogen fusion; red giant; outer layers form planetary nebula; white dwarf cools. Red-shift of distant galaxies and Hubble relationship show galaxies receding; greater distance generally greater recessional speed."),
];

const f2:Item[]=[
m("Topic 10 · Electricity and circuits","Which equation links potential difference, current and resistance?",["P=IV","V=IR","E=Pt","F=ma"],1),
s("Topic 1 · Key concepts of physics",9,"State the equations for density, pressure and power and give the correct SI unit for each quantity.","Density=mass/volume (kg/m³); pressure=force/area (Pa); power=energy transferred/time (W)."),
c("Topic 8 · Energy – forces doing work",8,"A force of 35 N moves an object 4 m in the direction of the force. Calculate the work done.","Work done=force×distance=35×4=140 J."),
l("Topic 9 · Forces and their effects",10,"Explain how the principle of moments can be used to balance a seesaw. Include the effect of changing force or distance from the pivot.","Clockwise moment equals anticlockwise moment; moment=force×perpendicular distance from pivot. Increasing force or distance increases moment; balance requires equal opposing moments."),
s("Topic 10 · Electricity and circuits",10,"Describe how to measure the current through and potential difference across a resistor in a circuit.","Ammeter in series; voltmeter in parallel across resistor; use suitable range; close switch and record readings; repeat/consider uncertainty."),
l("Topic 12 · Magnetism and the motor effect",10,"Describe the magnetic field around a current-carrying wire and explain how an electromagnet can be made stronger.","Circular field around wire; direction by right-hand grip rule. Increase current, add turns to coil, use soft iron core."),
c("Topic 10 · Electricity and circuits",12,"A 6 Ω resistor is connected to a 12 V supply. Calculate the current and the power dissipated by the resistor.","I=V/R=12/6=2 A; P=VI=12×2=24 W."),
s("Topic 11 · Static electricity",12,"Explain how an object becomes negatively charged by friction and describe one danger of static electricity.","Electrons transfer onto object; protons remain fixed; excess electrons cause negative charge. Sparks can ignite flammable vapour/fuel; reduce risk by earthing/bonding."),
l("Topic 14 · Particle model",14,"Describe an experiment to determine the specific heat capacity of a metal block and explain how the data are used.","Measure mass; heat with electrical heater of known power for measured time; record temperature rise; energy=power×time; c=energy/(mass×temperature change); minimise heat loss/insulate."),
l("Topic 15 · Forces and matter",14,"A spring extends when a force is applied. Explain the relationship between force and extension, describe how to investigate it and identify what happens beyond the limit of proportionality.","Within limit of proportionality, extension proportional to force (Hooke's law); measure length at increasing loads, calculate extension, plot force-extension graph; beyond limit graph no longer straight and permanent deformation may occur."),
];

const h1:Item[]=[
m("Topic 1 · Key concepts of physics","Which quantity is a vector?",["Mass","Energy","Velocity","Temperature"],2),
s("Topic 2 · Motion and forces",9,"Explain the difference between speed and velocity and describe how acceleration is calculated from velocity-time data.","Speed scalar distance/time; velocity vector displacement/time; acceleration=change in velocity/time; gradient of velocity-time graph gives acceleration."),
c("Topic 2 · Motion and forces",8,"A car accelerates uniformly from 6 m/s to 24 m/s in 5 seconds. Calculate its acceleration and distance travelled during this time.","a=(24−6)/5=3.6 m/s²; distance=average velocity×time=((6+24)/2)×5=75 m."),
l("Topic 3 · Conservation of energy",10,"Explain how conservation of energy applies to a roller coaster moving from the top of a hill to the bottom and back up another hill.","GPE transfers to KE on descent; friction/air resistance transfer energy to thermal/sound stores; total energy conserved; less mechanical energy available for ascent; height lower unless energy supplied."),
s("Topic 4 · Waves",10,"Describe how to investigate the speed, frequency and wavelength of waves using a vibrating string or ripple tank.","Use a signal generator/vibration source; measure frequency; measure wavelength between equivalent points using a ruler; determine wave speed using v=fλ; control tension/depth and repeat measurements to improve reliability."),
l("Topic 5 · Light and the electromagnetic spectrum",10,"Explain refraction of light at a boundary and describe how total internal reflection occurs in an optical fibre.","Speed changes on entering different medium, causing direction change except normal incidence; bends towards normal entering slower medium. TIR when angle of incidence exceeds critical angle and light reflects internally; fibre core/cladding support repeated TIR."),
c("Topic 6 · Radioactivity",12,"A radioactive sample has an activity of 640 Bq and a half-life of 6 hours. Calculate its activity after 18 hours.","Three half-lives; 640→320→160→80 Bq."),
s("Topic 6 · Radioactivity",12,"Compare nuclear fission and nuclear fusion and state one application or challenge of each.","Fission splits large nucleus after neutron absorption, releases energy and neutrons; used in reactors, waste/chain reaction challenge. Fusion joins light nuclei at high temperature/pressure; powers stars, potential low-carbon energy but difficult confinement."),
l("Topic 2 · Motion and forces",14,"Explain Newton's three laws of motion and apply them to a vehicle accelerating, braking and travelling at constant velocity.","First law inertia/resultant force zero; second F=ma; third equal/opposite forces on different bodies. Apply resultant force and acceleration, friction/braking force and balanced forces at constant velocity."),
l("Topic 7 · Astronomy",14,"Explain how observations of red-shift provide evidence for an expanding Universe and describe the relationship between the Big Bang theory and cosmic microwave background radiation.","Spectral lines from distant galaxies shifted to longer wavelengths; galaxies receding; more distant galaxies generally greater red-shift/recessional speed. CMB is remnant radiation from early hot dense Universe, supports Big Bang."),
];

const h2:Item[]=[
m("Topic 10 · Electricity and circuits","In a series circuit, what happens to the current at each point?",["It increases after each component","It is the same at every point","It is zero after a resistor","It depends on wire colour"],1),
s("Topic 1 · Key concepts of physics",9,"Explain how to rearrange equations and use standard form when solving physics calculations. Give one worked example using density.","State density=mass/volume and rearrange mass=density×volume or volume=mass/density; substitute values with units; standard form a×10ⁿ where 1≤a<10."),
c("Topic 8 · Energy – forces doing work",8,"A motor transfers 18,000 J of energy in 30 seconds. Calculate its power output.","P=E/t=18,000÷30=600 W."),
l("Topic 9 · Forces and their effects",10,"Explain how moments, levers and gears can be used to multiply a turning effect.","Moment=force×perpendicular distance; longer lever arm increases moment for same force; gears with different radii change turning force and speed; trade-off between torque and angular speed."),
s("Topic 10 · Electricity and circuits",10,"Explain the differences between series and parallel circuits, including current and potential difference.","Series: same current, supply potential difference shared, total resistance increases with components. Parallel: same potential difference across branches, current splits, total resistance decreases."),
l("Topic 13 · Electromagnetic induction",10,"Explain how an alternating current can be induced in a coil and how a transformer changes potential difference.","Changing magnetic flux through coil induces potential difference; faster change/stronger field/more turns increases induced emf; transformer uses AC and primary/secondary coils on iron core; turns ratio determines voltage."),
c("Topic 10 · Electricity and circuits",12,"A 2.4 kW kettle is used for 3 minutes on a 230 V supply. Calculate the current and the energy transferred in joules.","P=2400 W; I=P/V=2400/230≈10.4 A; E=Pt=2400×180=432,000 J."),
s("Topic 12 · Magnetism and the motor effect",12,"Describe the motor effect and explain how the direction of force on a current-carrying wire can be determined.","A current-carrying conductor in a magnetic field experiences a force; field and current directions determine force; Fleming's left-hand rule; reverse current or field reverses force."),
l("Topic 14 · Particle model",14,"Explain how to determine the specific latent heat of fusion of ice and distinguish latent heat from specific heat capacity.","Supply energy to melt known mass of ice at 0°C; measure energy (power×time) while temperature remains constant; L=E/m. Latent heat changes state without temperature change; specific heat capacity changes temperature."),
l("Topic 15 · Forces and matter",14,"Explain how pressure in a liquid changes with depth and density, and describe how a spring's extension can be used to determine its spring constant.","p=ρgh; pressure increases with depth and density. Hooke's law F=kx within limit; plot force against extension; gradient gives k; use perpendicular/zero correction and repeat."),
];
export const PEARSON_EDX_GCSE_PHYSICS_FULL_MOCKS:OriginalMockBlueprint[]=[
buildPaper("Foundation",1,f1),buildPaper("Foundation",2,f2),
buildPaper("Higher",1,h1),buildPaper("Higher",2,h2),
];
