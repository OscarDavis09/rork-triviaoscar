import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Draft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildUnit(number: number, title: string, duration: number, marks: number, topics: string[], questions: Draft[], sourceMaterial?: { title: string; text: string }[]): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== marks) throw new Error(`WJEC 1300QS Unit ${number}: ${total} marks, expected ${marks}`);
  return {
    id: `wjec-alevel-1300qs-unit-${number}`,
    title,
    qualification: "A-level",
    board: "WJEC",
    subject: "Mathematics",
    specificationCode: "1300QS",
    specificationReferenceUrl: "https://www.wjec.co.uk/qualifications/mathematics-aas-level/",
    paperNumber: number,
    tier: "Not applicable",
    durationMinutes: duration,
    maximumMarks: marks,
    calculatorAllowed: true,
    topics,
    questionTypes: ["Short and extended structured questions", "Proof", "Problem solving", "Calculations", "Mathematical modelling"],
    ...(sourceMaterial ? { sourceMaterial } : {}),
    questions: questions.map((question, index) => ({
      ...question,
      id: `wjec-1300qs-u${number}-q${String(index + 1).padStart(2, "0")}`,
    })),
  };
}

const unit1 = buildUnit(1, "Pure Mathematics A", 150, 120,
  ["Proof", "Algebra and functions", "Coordinate geometry", "Sequences and series", "Trigonometry", "Exponentials and logarithms", "Differentiation", "Integration"],
  [
    { title:"1. Proof", topic:"Proof", type:"long", marks:12, prompt:"Prove that the sum of the squares of three consecutive integers is never divisible by 3. Your proof should consider the possible remainders when an integer is divided by 3.", guidance:"Let n be 3k, 3k+1 or 3k+2; calculate the three consecutive squares in each case and show the sum has remainder 2 modulo 3; conclude it is not divisible by 3. Award for exhaustive cases and clear conclusion. Up to 12." },
    { title:"2. Algebra and functions", topic:"Algebra and functions", type:"calculation", marks:12, prompt:"The function f is defined by f(x)=(3x−2)/(x+4). Find f⁻¹(x), state the domain and range of f, and solve f(x)=2.", guidance:"Set y=(3x−2)/(x+4); rearrange x=(4y+2)/(3−y); f⁻¹(x)=(4x+2)/(3−x); domain x≠−4 and range y≠3; solve 3x−2=2x+8 giving x=10. Up to 12." },
    { title:"3. Coordinate geometry", topic:"Coordinate geometry", type:"calculation", marks:12, prompt:"A circle has centre (2,−1) and passes through (5,3). Find its equation and determine the equation of the tangent at (5,3).", guidance:"Radius²=3²+4²=25; circle (x−2)²+(y+1)²=25; radius gradient 4/3; tangent gradient −3/4; tangent through (5,3): 3x+4y−27=0. Up to 12." },
    { title:"4. Sequences and series", topic:"Sequences and series", type:"calculation", marks:12, prompt:"An arithmetic sequence has first term 7 and common difference 3. Find the least value of n for which the sum of the first n terms exceeds 1000.", guidance:"Sn=n/2[14+3(n−1)]=n(3n+11)/2; solve n(3n+11)>2000; least integer n=25 because S24=996 and S25=1075. Up to 12." },
    { title:"5. Trigonometry", topic:"Trigonometry", type:"calculation", marks:12, prompt:"Solve 2cos²x−3sin x=0 for 0≤x<2π, giving all solutions exactly.", guidance:"Use cos²x=1−sin²x; solve 2sin²x+3sinx−2=0; sinx=1/2 or −2; reject impossible root; solutions π/6 and 5π/6. Up to 12." },
    { title:"6. Exponentials and logarithms", topic:"Exponentials and logarithms", type:"calculation", marks:12, prompt:"Solve e^(2x)−6e^x+8=0. Then solve ln(x−1)+ln(x+1)=ln 15, stating the domain restriction.", guidance:"Let u=e^x; u²−6u+8=0 gives u=2 or4, so x=ln2 or ln4; second equation gives x²−1=15, x=4 or−4, domain x>1 selects4. Up to 12." },
    { title:"7. Differentiation", topic:"Differentiation", type:"calculation", marks:12, prompt:"The curve y=x³−6x²+9x+4 has stationary points. Find their coordinates and classify each point.", guidance:"dy/dx=3(x−1)(x−3); stationary x=1,3; y-values 8 and4; second derivative 6x−12 gives maximum at1 and minimum at3. Up to 12." },
    { title:"8. Integration", topic:"Integration", type:"calculation", marks:12, prompt:"Find the exact area enclosed by y=6x−2x² and the x-axis.", guidance:"Roots x=0 and3; integrate 6x−2x² to obtain 3x²−(2/3)x³; evaluate from0 to3 to get9 square units. Up to 12." },
    { title:"9. Binomial expansion", topic:"Binomial expansion", type:"calculation", marks:12, prompt:"Find the first four terms in the expansion of (1−3x)^5 in ascending powers of x. State the range of x for which the expansion is valid.", guidance:"Use binomial coefficients: 1−15x+90x²−270x³; positive integer exponent gives a finite expansion valid for all real x. Up to 12." },
    { title:"10. Mathematical modelling", topic:"Mathematical modelling", type:"long", marks:12, prompt:"A population is modelled by P(t)=P₀e^(kt). Explain how the constant k can be estimated from two observations, interpret the sign of k and identify two limitations of assuming exponential growth indefinitely.", guidance:"Take natural logs: lnP=lnP₀+kt; estimate k=(lnP₂−lnP₁)/(t₂−t₁); k positive growth and negative decay; limitations include finite resources, changing conditions, carrying capacity and changing birth/death rates. Up to 12." },
  ]);

const unit2 = buildUnit(2, "Applied Mathematics A", 105, 75,
  ["Statistics", "Statistical sampling", "Data presentation and interpretation", "Probability", "Statistical distributions", "Mechanics", "Kinematics", "Forces and Newton's laws"],
  [
    { title:"Section A · Statistics 1. Sampling", topic:"Statistical sampling", type:"long", marks:10, prompt:"A local authority wants to estimate average household water use. Compare simple random and stratified sampling, and explain how the sampling frame and non-response may affect the quality of the estimate.", guidance:"Credit population/sample/frame definitions; random selection; stratification by relevant household categories; representativeness; bias from incomplete frames and non-response; practical evaluation. Up to 10." },
    { title:"Section A · Statistics 2. Probability", topic:"Probability", type:"calculation", marks:10, prompt:"Events A and B have P(A)=0.55, P(B)=0.4 and P(A∩B)=0.22. Determine whether they are independent, calculate P(A∪B) and find P(B|A).", guidance:"P(A)P(B)=0.22 so independent; union=0.55+0.4−0.22=0.73; conditional=0.22/0.55=0.4. Up to 10." },
    { title:"Section A · Statistics 3. Binomial distribution", topic:"Statistical distributions", type:"calculation", marks:10, prompt:"A component is defective with probability 0.05 independently. In a sample of 15 components, calculate the probability of no defective components and the probability of at least two defective components.", guidance:"X~B(15,0.05); P(X=0)=0.95^15; P(X≥2)=1−P(0)−P(1), with P(1)=15(0.05)(0.95)^14. Up to 10." },
    { title:"Section A · Statistics 4. Normal distribution", topic:"Statistical distributions", type:"calculation", marks:10, prompt:"The time taken to complete a task is normally distributed with mean 42 minutes and standard deviation 5 minutes. Find the probability that a randomly selected task takes between 35 and 50 minutes.", guidance:"Standardise z values (35−42)/5=−1.4 and (50−42)/5=1.6; probability Φ(1.6)−Φ(−1.4)≈0.865. Award method and probability, up to 10." },
    { title:"Section B · Mechanics 1. Kinematics", topic:"Kinematics", type:"calculation", marks:10, prompt:"A particle starts from rest and moves with constant acceleration 2.5 m s⁻² for 8 seconds. Find its final velocity and displacement.", guidance:"v=u+at=20 m s⁻¹; s=ut+½at²=80 m. Up to 10." },
    { title:"Section B · Mechanics 2. Newton's laws", topic:"Forces and Newton's laws", type:"calculation", marks:10, prompt:"A 5 kg block is pulled along a horizontal surface by a force of 32 N. Friction is 12 N. Calculate the acceleration and the distance travelled in 4 seconds from rest.", guidance:"Resultant=20 N; a=4 m s⁻²; s=½at²=32 m. Up to 10." },
    { title:"Section B · Mechanics 3. Connected particles", topic:"Forces and Newton's laws", type:"calculation", marks:15, prompt:"Two particles of masses 2 kg and 4 kg are connected by a light inextensible string over a smooth pulley. The system is released from rest. Find the acceleration and tension, then calculate the speed after 3 seconds.", guidance:"Driving force=2g; total mass6kg; a=2g/6=g/3≈3.27 m s⁻²; tension from 2kg mass T−2g=2a, so T=26.13 N; speed=at≈9.8 m s⁻¹. Up to 15." },
  ],
  [
    { title:"Source A · Original statistics practice data", text:"A fictional sample of 10 household daily water-use values (litres): 112, 118, 121, 125, 130, 132, 136, 141, 145, 160. These original illustrative values are supplied for practice and are not official WJEC data." },
  ]);

const unit3 = buildUnit(3, "Pure Mathematics B", 150, 120,
  ["Further algebra", "Proof", "Further differentiation", "Further integration", "Differential equations", "Vectors", "Numerical methods", "Trigonometric functions"],
  [
    { title:"1. Further algebra and partial fractions", topic:"Further algebra", type:"calculation", marks:12, prompt:"Express (5x+7)/((x+1)(x+2)) in partial fractions and use the result to evaluate the definite integral from 0 to 1.", guidance:"Set A/(x+1)+B/(x+2); solve A=2, B=3; integrate 2ln(x+1)+3ln(x+2); evaluate 0 to1 to obtain 2ln2+3ln3−3ln2=3ln3−ln2=ln(27/2). Up to 12." },
    { title:"2. Proof by induction", topic:"Proof", type:"long", marks:12, prompt:"Use mathematical induction to prove that 1+3+5+...+(2n−1)=n² for all positive integers n.", guidance:"Verify n=1; assume true for n=k; add next term 2k+1 to k²; obtain k²+2k+1=(k+1)²; state conclusion by induction. Up to 12." },
    { title:"3. Further differentiation", topic:"Further differentiation", type:"calculation", marks:12, prompt:"Find the stationary points of y=x²e^(−2x) and determine their nature.", guidance:"Differentiate: dy/dx=2xe^(−2x)(1−x); stationary x=0,1; y=0 and e^-2; derivative sign changes from negative to positive at0 (minimum) and positive to negative at1 (maximum). Up to 12." },
    { title:"4. Further integration", topic:"Further integration", type:"calculation", marks:12, prompt:"Evaluate ∫x ln x dx, giving an exact expression.", guidance:"Use integration by parts with u=lnx, dv=x dx; result=(x²/2)lnx−x²/4+C. Up to 12." },
    { title:"5. Differential equations", topic:"Differential equations", type:"calculation", marks:12, prompt:"Solve dy/dx=3y with initial condition y=4 when x=0. Find the value of y when x=2.", guidance:"Separate dy/y=3dx; ln y=3x+C; initial condition gives C=ln4; y=4e^(3x); at2, y=4e^6. Up to 12." },
    { title:"6. Vectors", topic:"Vectors", type:"calculation", marks:12, prompt:"The lines r=(1,2,0)+λ(2,−1,1) and r=(5,0,2)+μ(−1,1,0) are given. Determine whether the lines intersect and, if so, find the point of intersection.", guidance:"Equate coordinates: 1+2λ=5−μ, 2−λ=μ, λ=2; then μ=0 and third coordinate 2, giving point (5,0,2). Verify all coordinates. Up to 12." },
    { title:"7. Numerical methods", topic:"Numerical methods", type:"calculation", marks:12, prompt:"Use the Newton–Raphson method to solve x³−x−1=0, starting with x₀=1.5. Calculate two iterations to 4 decimal places and explain a possible limitation of the method.", guidance:"f'=3x²−1; use x(n+1)=xn−f(xn)/f'(xn); correct iterations and rounding; discuss dependence on starting value and derivative/non-convergence. Up to 12." },
    { title:"8. Trigonometric functions", topic:"Trigonometric functions", type:"calculation", marks:12, prompt:"Express 3cosx+4sinx in the form Rcos(x−α), where R>0 and 0<α<π/2. Hence find its maximum value.", guidance:"R=√(3²+4²)=5; Rcosα=3 and Rsinα=4; α=tan⁻¹(4/3); maximum value 5. Up to 12." },
    { title:"9. Further integration and area", topic:"Further integration", type:"calculation", marks:12, prompt:"Find the area enclosed between y=x² and y=2x, showing how you determine the points of intersection.", guidance:"Intersections x²=2x give x=0,2; area=∫₀²(2x−x²)dx=[x²−x³/3]₀²=4/3. Up to 12." },
    { title:"10. Mathematical modelling", topic:"Mathematical modelling", type:"long", marks:12, prompt:"A model for the concentration C of a substance is dC/dt=−k(C−Cₐ), where Cₐ and k are positive constants. Solve the differential equation and interpret the long-term behaviour.", guidance:"Separate variables: dC/(C−Cₐ)=−kdt; ln|C−Cₐ|=−kt+constant; C=Cₐ+Ae^(−kt); as t→∞, C→Cₐ. Interpret equilibrium/ambient concentration and model assumptions. Up to 12." },
  ]);

const unit4 = buildUnit(4, "Applied Mathematics B", 105, 80,
  ["Statistics", "Regression and correlation", "Probability distributions", "Hypothesis testing", "Differential equations", "Mechanics"],
  [
    { title:"Section A · Statistics 1. Regression", topic:"Regression and correlation", type:"calculation", marks:10, prompt:"A sample gives a product-moment correlation coefficient r=−0.86 between advertising spend and customer complaints. Interpret the value and explain why it does not establish that advertising causes complaints to fall.", guidance:"Strong negative linear association; correlation is not causation due to confounding, reverse causality or time trends; discuss context and further study. Up to 10." },
    { title:"Section A · Statistics 2. Conditional probability", topic:"Probability", type:"calculation", marks:10, prompt:"A factory uses machines A and B to produce 60% and 40% of its output. Their defect rates are 2% and 5% respectively. Find the probability that a randomly selected item is defective and the probability it came from machine B given that it is defective.", guidance:"P(D)=0.6×0.02+0.4×0.05=0.032; Bayes: P(B|D)=0.4×0.05/0.032=0.625. Up to 10." },
    { title:"Section A · Statistics 3. Normal distribution", topic:"Probability distributions", type:"calculation", marks:10, prompt:"A variable is normally distributed with mean 100 and standard deviation 12. Find the 95th percentile and the probability that a value is below 82.", guidance:"95th percentile=100+1.645×12≈119.7; z=(82−100)/12=−1.5; probability≈0.0668. Up to 10." },
    { title:"Section A · Statistics 4. Hypothesis testing", topic:"Hypothesis testing", type:"calculation", marks:10, prompt:"A coin is claimed to be fair. In 80 tosses, heads occurs 50 times. State suitable hypotheses and carry out a two-tailed binomial test at the 5% significance level.", guidance:"H0:p=0.5; H1:p≠0.5; X~B(80,0.5); calculate probability of 50 or more heads and corresponding lower tail (or exact two-sided p-value); compare with0.05 and conclude in context. Up to 10." },
    { title:"Section B · Differential equations 1", topic:"Differential equations", type:"calculation", marks:10, prompt:"Solve dy/dx=2x(y+1), given y=0 when x=0.", guidance:"Separate dy/(y+1)=2x dx; ln(y+1)=x²+C; initial condition C=0; y=e^(x²)−1. Up to 10." },
    { title:"Section B · Differential equations 2", topic:"Differential equations", type:"calculation", marks:10, prompt:"A quantity y satisfies dy/dt=−0.4y. If y=50 when t=0, find y as a function of t and determine when y first falls below 10.", guidance:"y=50e^(−0.4t); solve 10=50e^(−0.4t), t=ln5/0.4≈4.02. Up to 10." },
    { title:"Section B · Mechanics 1. Variable acceleration", topic:"Mechanics", type:"calculation", marks:10, prompt:"A particle moves in a straight line with acceleration a=6t−2. Its initial velocity is 3 m s⁻¹ and initial displacement is zero. Find v(t) and s(t).", guidance:"Integrate: v=3t²−2t+3; integrate again s=t³−t²+3t. Up to 10." },
    { title:"Section B · Mechanics 2. Moments and equilibrium", topic:"Mechanics", type:"calculation", marks:10, prompt:"A uniform beam of length 4 m and weight 100 N is supported at both ends. A 200 N load is placed 1 m from the left end. Find the support reactions.", guidance:"Take moments about left: right reaction×4=100×2+200×1=400; right reaction=100 N; left reaction=300−100=200 N. Up to 10." },
  ],
  [
    { title:"Source A · Original applied statistics data", text:"A fictional sample of 12 observations records weekly study time (hours) and assessment score (%): (2,48), (3,52), (4,57), (4,60), (5,61), (6,65), (6,68), (7,70), (8,74), (8,77), (9,79), (10,83). These original values are for practice only." },
  ]);

export const WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS: OriginalMockBlueprint[] = [unit1, unit2, unit3, unit4];
