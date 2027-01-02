import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Draft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildPaper(number: number, title: string, marks: number, topics: string[], questions: Draft[], sourceMaterial?: { title: string; text: string }[]): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== marks) throw new Error(`OCR H640 Paper ${number}: ${total} marks, expected ${marks}`);
  return {
    id: `ocr-alevel-h640-paper-${number}`,
    title,
    qualification: "A-level",
    board: "OCR",
    subject: "Mathematics",
    specificationCode: "H640",
    specificationReferenceUrl: "https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-b-mei-h630-h640-from-2017/",
    paperNumber: number,
    tier: "Not applicable",
    durationMinutes: 120,
    maximumMarks: marks,
    calculatorAllowed: true,
    topics,
    questionTypes: ["Short answer", "Long structured response", "Problem solving", "Mathematical modelling", "Comprehension"],
    ...(sourceMaterial ? { sourceMaterial } : {}),
    questions: questions.map((question, index) => ({
      ...question,
      id: `ocr-h640-p${number}-q${String(index + 1).padStart(2, "0")}`,
    })),
  };
}

const paper1 = buildPaper(1, "Pure Mathematics and Mechanics", 100,
  ["Pure mathematics", "Mechanics", "Kinematics", "Forces", "Newton's laws", "Moments"],
  [
    { title:"1. Pure · Algebra and functions", topic:"Algebra", type:"calculation", marks:10, prompt:"The function f is defined by f(x)=x²−4x+7. Find the minimum value of f, state the range of f and solve f(x)=12.", guidance:"Complete square f(x)=(x−2)²+3; minimum 3 and range f(x)≥3; solve (x−2)²=9 giving x=−1 or 5. Up to 10." },
    { title:"2. Pure · Differentiation", topic:"Calculus", type:"calculation", marks:10, prompt:"A curve has equation y=x²e^(−x). Find dy/dx and determine the coordinates of its stationary points.", guidance:"Product rule: dy/dx=e^(−x)(2x−x²); stationary x=0 or2; y=0 and 4e^(−2); classify using derivative sign or second derivative. Up to 10." },
    { title:"3. Mechanics · Kinematics", topic:"Kinematics in one dimension", type:"calculation", marks:10, prompt:"A particle moves with constant acceleration. Its velocity is 5 m s⁻¹ at t=0 and 17 m s⁻¹ at t=4 s. Find its acceleration and displacement in the 4 seconds.", guidance:"a=(17−5)/4=3 m s⁻²; displacement=ut+½at²=20+24=44 m. Up to 10." },
    { title:"4. Pure · Trigonometry", topic:"Trigonometry", type:"calculation", marks:10, prompt:"Solve 2cos²x+cos x−1=0 for 0≤x<2π. Give all solutions in exact radians.", guidance:"Factorise (2cosx−1)(cosx+1)=0; cosx=1/2 or −1; solutions π/3, 5π/3 and π. Up to 10." },
    { title:"5. Mechanics · Newton's laws", topic:"Newton's laws", type:"calculation", marks:10, prompt:"A 6 kg box is pulled along a horizontal floor by a force of 30 N at constant speed. Determine the frictional force. The pulling force is then increased to 42 N; calculate the new acceleration if friction remains unchanged.", guidance:"At constant speed resultant force zero, friction=30 N; new resultant=42−30=12 N; a=12/6=2 m s⁻². Up to 10." },
    { title:"6. Pure · Integration", topic:"Calculus", type:"calculation", marks:10, prompt:"Evaluate ∫(4x³−6x+2) dx and hence find the exact area under y=4x³−6x+2 between x=0 and x=1, explaining how you know the curve remains above the axis on this interval.", guidance:"Antiderivative x⁴−3x²+2x+C; definite value 1−3+2=0; however function factor? At x=0 y=2; at x=1 y=0, function 4x³−6x+2=(x−1)(4x²+4x−2), which may cross zero inside. Check positivity before treating integral as area; identify any sign change and split if needed. Up to 10." },
    { title:"7. Mechanics · Forces and friction", topic:"Forces", type:"calculation", marks:10, prompt:"A particle of mass 4 kg rests on a rough plane inclined at 30° to the horizontal. The coefficient of friction is 0.4. Determine whether the particle remains at rest when released, taking g=9.8 m s⁻².", guidance:"Component down plane=4g sin30=19.6 N; normal reaction=4g cos30≈33.95 N; limiting friction=0.4R≈13.58 N; friction is insufficient, so particle slides down the plane. Up to 10." },
    { title:"8. Pure · Sequences", topic:"Sequences", type:"calculation", marks:10, prompt:"A sequence is defined by u₁=3 and u(n+1)=2u(n)+1. Find u₂, u₃ and u₄, then derive an expression for uₙ.", guidance:"Terms 3,7,15,31; observe uₙ=2^(n+1)−1; prove by induction or solve recurrence; show base case and inductive step. Up to 10." },
    { title:"9. Mechanics · Moments", topic:"Rigid bodies", type:"calculation", marks:10, prompt:"A uniform horizontal rod of length 2 m and weight 40 N is supported at its ends. A 60 N load is placed 0.5 m from the left end. Find the vertical reactions at the supports.", guidance:"Take moments about left: right reaction×2=40×1+60×0.5=70; right reaction=35 N; left reaction=100−35=65 N. Up to 10." },
    { title:"10. Pure · Vectors", topic:"Vectors", type:"calculation", marks:10, prompt:"The points A(1,−2), B(4,2) and C(7,6) have position vectors in a Cartesian plane. Show that the points are collinear and determine the ratio AB:BC.", guidance:"AB=(3,4), BC=(3,4); equal parallel vectors; points collinear and AB:BC=1:1. Up to 10." },
  ]);

const paper2 = buildPaper(2, "Pure Mathematics and Statistics", 100,
  ["Pure mathematics", "Statistics", "Probability", "Distributions", "Hypothesis testing", "Data analysis"],
  [
    { title:"1. Pure · Exponentials", topic:"Exponentials and logarithms", type:"calculation", marks:10, prompt:"Solve e^(2x)−7e^x+12=0, giving exact answers. Then solve ln(x−2)+ln(x+2)=ln 5, stating the domain restriction.", guidance:"Let u=e^x; u²−7u+12=0 gives u=3 or4, so x=ln3 or ln4; second equation ln(x²−4)=ln5 gives x²=9; domain x>2 selects x=3. Up to 10." },
    { title:"2. Statistics · Sampling", topic:"Statistical sampling", type:"long", marks:10, prompt:"A college wants to estimate the proportion of students who travel by bus. Compare a simple random sample with a stratified sample and explain how non-response bias could affect the estimate.", guidance:"Credit random selection from full sampling frame; stratification by relevant groups and proportional allocation; representativeness and precision; non-response bias if respondents differ systematically from non-respondents; practical trade-offs. Up to 10." },
    { title:"3. Pure · Differentiation", topic:"Calculus", type:"calculation", marks:10, prompt:"The curve y=x³−3x²−9x+4 has a stationary point at x=3. Find the coordinates of all stationary points and determine their nature.", guidance:"dy/dx=3x²−6x−9=3(x−3)(x+1); x=−1,3; y-values 9 and −23; second derivative 6x−6 gives negative at−1 (maximum) and positive at3 (minimum). Up to 10." },
    { title:"4. Statistics · Probability", topic:"Probability", type:"calculation", marks:10, prompt:"Events A and B satisfy P(A)=0.7, P(B)=0.4 and P(A∩B)=0.28. Determine whether the events are independent. Find P(A∪B) and P(B|A).", guidance:"P(A)P(B)=0.28, so independent; union=0.7+0.4−0.28=0.82; conditional=0.28/0.7=0.4. Up to 10." },
    { title:"5. Pure · Integration", topic:"Calculus", type:"calculation", marks:10, prompt:"Evaluate ∫(2x+3)/(x²+3x+5) dx and state the substitution that makes the integral straightforward.", guidance:"Let u=x²+3x+5; du=(2x+3)dx; integral=ln(x²+3x+5)+C. Up to 10." },
    { title:"6. Statistics · Binomial distribution", topic:"Probability distributions", type:"calculation", marks:10, prompt:"A test is passed by a candidate with probability 0.65, independently of other candidates. In a group of 12, calculate the probability that exactly 8 pass and the probability that at least 10 pass.", guidance:"X~B(12,0.65); P(X=8)=C(12,8)(0.65)^8(0.35)^4; P(X≥10)=P(10)+P(11)+P(12). Award model and calculator values, up to 10." },
    { title:"7. Pure · Trigonometric functions", topic:"Trigonometry", type:"calculation", marks:10, prompt:"Show that 1−cos2x=2sin²x and use the identity to solve 1−cos2x=sin x for 0≤x<2π.", guidance:"Use double-angle identity; 2sin²x=sinx; factorise sinx(2sinx−1)=0; solutions 0, π, π/6 and 5π/6. Up to 10." },
    { title:"8. Statistics · Normal distribution", topic:"Probability distributions", type:"calculation", marks:10, prompt:"A variable X is normally distributed with mean 80 and standard deviation 6. Find P(72<X<89) and the value exceeded by the top 10% of observations.", guidance:"Standardise z values −8/6 and 9/6; calculate Φ(1.5)−Φ(−1.333...); 90th percentile 80+1.2816×6≈87.7. Up to 10." },
    { title:"9. Pure · Numerical methods", topic:"Numerical methods", type:"calculation", marks:10, prompt:"The equation x³+x−4=0 has a root between 1 and 2. Use Newton–Raphson with x₀=1.5 to find x₁ and x₂ to 4 decimal places.", guidance:"f(x)=x³+x−4; f'(x)=3x²+1; iterate x(n+1)=xn−f(xn)/f'(xn); substitute accurately and round to 4 d.p.; show both iterations. Up to 10." },
    { title:"10. Statistics · Hypothesis testing", topic:"Statistical hypothesis testing", type:"calculation", marks:10, prompt:"A manufacturer claims that 20% of products are defective. In a sample of 40 products, 13 are defective. Test at the 5% significance level whether the defective proportion has increased, using a binomial model.", guidance:"H0:p=0.2; H1:p>0.2; X~B(40,0.2); calculate P(X≥13) and compare with 0.05; state conclusion in context. Up to 10." },
  ],
  [
    { title:"Source A · Original practice data set", text:"An original illustrative sample of 10 observations from a fictional delivery service records delivery time (minutes): 18, 22, 24, 25, 27, 28, 31, 34, 36, 45. The data are supplied for practice and are not OCR's prescribed large data set." },
  ]);

const paper3 = buildPaper(3, "Pure Mathematics and Comprehension", 75,
  ["Pure mathematics", "Mathematical comprehension", "Functions", "Exponentials and logarithms", "Calculus", "Sequences"],
  [
    { title:"Section A · Pure 1. Algebra", topic:"Algebra", type:"calculation", marks:10, prompt:"The equation x³−4x²−x+4=0 has integer roots. Find all roots and express the polynomial as a product of linear factors.", guidance:"Test integer factors; factor by grouping x²(x−4)−1(x−4)=(x²−1)(x−4)=(x−1)(x+1)(x−4); roots −1,1,4. Up to 10." },
    { title:"Section A · Pure 2. Differentiation", topic:"Calculus", type:"calculation", marks:10, prompt:"Find the gradient of y=ln(2x²+1) at x=1 and determine the equation of the tangent at that point.", guidance:"dy/dx=4x/(2x²+1); at1 gradient=4/3; point (1,ln3); tangent y−ln3=(4/3)(x−1). Up to 10." },
    { title:"Section A · Pure 3. Integration", topic:"Calculus", type:"calculation", marks:10, prompt:"Evaluate ∫(3x²+2x)/(x³+x²+4) dx, giving an exact answer.", guidance:"Let u=x³+x²+4; du=(3x²+2x)dx; integral=ln(x³+x²+4)+C. Up to 10." },
    { title:"Section A · Pure 4. Sequences", topic:"Sequences", type:"calculation", marks:10, prompt:"A sequence is defined by u₁=5 and u(n+1)=u(n)+3n. Find u₂, u₃ and u₄, then derive a formula for uₙ.", guidance:"u₂=8, u₃=14, u₄=23; uₙ=5+3Σ(k=1 to n−1)k=5+3n(n−1)/2; verify. Up to 10." },
    { title:"Section A · Pure 5. Trigonometry", topic:"Trigonometry", type:"calculation", marks:10, prompt:"Solve 2sin x cos x=cos x for 0≤x<2π, giving all solutions exactly.", guidance:"Factor cosx(2sinx−1)=0; cosx=0 gives π/2,3π/2; sinx=1/2 gives π/6,5π/6. Up to 10." },
    { title:"Section A · Pure 6. Vectors", topic:"Vectors", type:"calculation", marks:10, prompt:"The line r=(2,1)+t(1,2) intersects the line r=(8,7)+s(−2,−1). Find the intersection point.", guidance:"Equate coordinates: 2+t=8−2s and 1+2t=7−s; solve t and s; substitute to obtain intersection. Award simultaneous equations and point, up to 10." },
    { title:"Section B · Comprehension 1", topic:"Mathematical comprehension", type:"long", marks:5, prompt:"According to Source A, explain why the parameter k is positive when the model describes decay rather than growth.", guidance:"Credit that e^(−kt) decreases as t increases when k>0; if k<0, exponent becomes positive and model grows. Up to 5." },
    { title:"Section B · Comprehension 2", topic:"Mathematical comprehension", type:"calculation", marks:5, prompt:"Use the half-life relationship in Source A to show that k=ln2/T, where T is the half-life.", guidance:"At t=T, V(T)=V₀/2; substitute into V=V₀e^(−kt); 1/2=e^(−kT); take natural logs to obtain kT=ln2; rearrange. Up to 5." },
    { title:"Section B · Comprehension 3", topic:"Mathematical comprehension", type:"long", marks:5, prompt:"Explain one limitation of applying the exponential decay model in Source A to a real-world process over a very long time.", guidance:"Credit assumptions of constant decay rate/constant k; external conditions may change; measurement limits or background levels; model may not apply indefinitely. Up to 5." },
  ],
  [
    { title:"Source A · Original mathematical passage: Exponential decay models", text:"Some quantities decrease at a rate proportional to the amount remaining. If V(t) is the quantity at time t, a simple model is dV/dt=−kV, where k is a positive constant. Separating variables and integrating gives ln V=−kt+C, so V(t)=V₀e^(−kt), where V₀ is the initial quantity. The half-life T is the time required for the quantity to fall to one half of its initial value. Substituting t=T gives V₀/2=V₀e^(−kT). This model assumes that the proportional rate constant k remains unchanged over the period considered." },
  ]);

export const OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS: OriginalMockBlueprint[] = [paper1, paper2, paper3];
