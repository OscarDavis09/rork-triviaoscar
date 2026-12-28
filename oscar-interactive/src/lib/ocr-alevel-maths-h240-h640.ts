import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Algebra and functions","algebraic-manipulation",[
["Solve 3x − 7 = 11.","x = 6","x = 4","x = 8","x = −6","Add 7 to both sides and divide by 3."],
["Factorise x² − 9.","(x − 3)(x + 3)","(x − 9)(x + 1)","(x − 3)²","x(x − 9)","This is a difference of two squares."],
["Simplify (2x³)(3x²).","6x⁵","5x⁶","6x⁶","5x⁵","Multiply coefficients and add powers of x."],
["Solve x² − 5x + 6 = 0.","x = 2 or x = 3","x = −2 or x = −3","x = 1 or x = 6","x = −1 or x = −6","Factorise as (x − 2)(x − 3) = 0."],
["The discriminant of ax² + bx + c is","b² − 4ac","b² + 4ac","4ac − b","a² − 4bc","The quadratic discriminant is b squared minus four ac."],
["If f(x) = 2x² − 3, find f(2).","5","1","8","11","Substitute x = 2: 2(4) − 3 = 5."],
["The inverse function of f(x) = 3x + 4 is","f⁻¹(x) = (x − 4)/3","f⁻¹(x) = 3x − 4","f⁻¹(x) = (x + 4)/3","f⁻¹(x) = 4 − 3x","Set y = 3x + 4, rearrange for x, then swap variables."],
["Complete the square for x² + 6x + 5.","(x + 3)² − 4","(x + 6)² + 5","(x + 3)² + 5","(x − 3)² − 4","(x + 3)² = x² + 6x + 9, so subtract 4."],
["If f(x) = x² and g(x) = x + 1, then f(g(x)) is","(x + 1)²","x² + 1","x² + x","2x + 1","Substitute g(x) into f."],
["The equation |x − 2| = 5 has solutions","x = 7 or x = −3","x = 3 or x = −7","x = 7 only","x = −3 only","The expression inside the modulus is either 5 or −5."]
]],
["Proof, sequences and binomial expansion","proof-and-series",[
["The sum of the first n positive integers is","n(n + 1)/2","n²","n(n − 1)/2","2n + 1","The arithmetic series formula gives n times the average of first and last terms."],
["The nth term of the arithmetic sequence 5, 8, 11, 14, ... is","3n + 2","3n + 5","5n + 3","2n + 3","The first term is 5 and common difference is 3."],
["The nth term of the geometric sequence 2, 6, 18, 54, ... is","2 × 3ⁿ⁻¹","2 × 3ⁿ","3 × 2ⁿ","2 + 3n","The first term is 2 and common ratio is 3."],
["The sum to infinity of a geometric series exists when","|r| < 1","r > 1","r = 1","|r| > 1","A geometric series converges only when the common ratio has magnitude below one."],
["The sum to infinity for a = 8 and r = 1/2 is","16","12","8","4","S∞ = a/(1 − r) = 8/0.5 = 16."],
["In a proof by contradiction, one begins by","assuming the statement to be proved is false","assuming the conclusion is true","drawing a graph only","checking one numerical example","A contradiction is derived from the negation of the claim."],
["The coefficient of x² in (1 + 2x)⁴ is","24","8","16","32","The x² term is 6(2x)², giving coefficient 24."],
["The expansion of (1 + x)⁵ begins","1 + 5x + 10x²","1 + x + 5x²","1 + 5x + 5x²","1 + 10x + 5x²","The binomial coefficients for power five begin 1, 5, 10."],
["A sequence is defined by u₁ = 4 and uₙ₊₁ = uₙ + 3. What is u₅?","16","13","19","25","The terms are 4, 7, 10, 13 and 16."],
["The sum of a finite arithmetic series is","n(first term + last term)/2","first term × common ratio","a/(1 − r)","n² times the common difference","The sum is the number of terms multiplied by the mean of first and last."]
]],
["Coordinate geometry and vectors","geometry-and-vectors",[
["The gradient of the line through (1, 2) and (3, 8) is","3","2","6","−3","Gradient is (8 − 2)/(3 − 1) = 3."],
["The equation of a line with gradient 2 through (0, −1) is","y = 2x − 1","y = 2x + 1","y = −2x − 1","y = x − 2","Use y = mx + c with m = 2 and intercept −1."],
["The distance between (1, 2) and (4, 6) is","5","4","6","7","Distance is √(3² + 4²) = 5."],
["The midpoint of (−2, 4) and (6, 8) is","(2, 6)","(4, 12)","(−4, 2)","(2, 4)","Average the x-coordinates and the y-coordinates."],
["The magnitude of vector (3, 4) is","5","7","12","25","Magnitude is √(3² + 4²) = 5."],
["The dot product of (2, 3) and (4, −1) is","5","11","−5","14","Dot product is 2×4 + 3×(−1) = 5."],
["Two non-zero vectors are perpendicular when their dot product is","zero","one","equal to their magnitudes","negative one","Perpendicular vectors have zero scalar product."],
["A circle with centre (0, 0) and radius 5 has equation","x² + y² = 25","x² + y² = 5","(x − 5)² + y² = 25","x + y = 25","The circle equation is x² + y² = r²."],
["The equation of a tangent to a circle is perpendicular to","the radius at the point of contact","the diameter through the centre only","every chord","the x-axis in every case","The tangent is perpendicular to the radius at the contact point."],
["The position vector of point P(−3, 2) is","−3i + 2j","3i − 2j","−2i + 3j","3i + 2j","The position vector uses the point's x and y coordinates."]
]],
["Trigonometry, exponentials and logarithms","trig-and-logarithms",[
["The exact value of sin 30° is","1/2","√3/2","1","0","The standard exact value of sine at 30 degrees is one half."],
["The identity 1 + tan²x is equal to","sec²x","cosec²x","sin²x","cos²x","This follows from the Pythagorean trigonometric identity."],
["The solutions of sin x = 0 for 0° ≤ x ≤ 360° are","0°, 180°, 360°","90°, 270°","30°, 150°","0°, 360° only","Sine is zero at integer multiples of 180 degrees."],
["The exact value of cos 60° is","1/2","√3/2","1","0","Cosine of 60 degrees equals one half."],
["The derivative of eˣ is","eˣ","xeˣ","ln x","1/x","The exponential function e to the x is its own derivative."],
["Solve 2ˣ = 16.","x = 4","x = 8","x = 2","x = 16","Since 16 = 2⁴, x equals 4."],
["log₁₀(1000) equals","3","2","10","100","Ten cubed equals one thousand."],
["The law log(ab) is equal to","log a + log b","log a − log b","log a × log b","log(a + b)","The logarithm of a product is the sum of logarithms."],
["The general solution of tan x = 1 in degrees is","x = 45° + 180°n","x = 45° + 360°n","x = 90° + 180°n","x = 135° + 360°n","Tangent has period 180 degrees and equals one at 45 degrees."],
["The identity sin²x + cos²x equals","1","0","tan²x","2","This is the fundamental Pythagorean identity."]
]],
["Differentiation","calculus-differentiation",[
["The derivative of x⁵ is","5x⁴","x⁴","5x⁵","x⁶/6","Apply the power rule."],
["The derivative of 3x² − 4x + 7 is","6x − 4","6x + 4","3x − 4","6x² − 4","Differentiate each term separately."],
["The gradient of y = x² at x = 3 is","6","9","3","12","dy/dx = 2x, so the gradient is 6."],
["A stationary point occurs when","dy/dx = 0","d²y/dx² = 0 only","y = 0","x = 0","A stationary point has zero first derivative."],
["If the second derivative at a stationary point is positive, the point is a","local minimum","local maximum","point of inflection in every case","vertical asymptote","A positive second derivative indicates a local minimum."],
["The derivative of sin x is","cos x","−cos x","−sin x","tan x","The derivative of sine is cosine when x is in radians."],
["The derivative of ln x is","1/x","x","eˣ","ln x","The derivative of the natural logarithm is reciprocal x."],
["Using the chain rule, the derivative of (3x + 1)² is","6(3x + 1)","2(3x + 1)","3(3x + 1)","6x + 1","Differentiate the outer square and multiply by derivative of the inner function."],
["The gradient of a curve at a point is the gradient of","the tangent at that point","the normal at that point","the chord through the origin","the x-axis","The derivative gives the instantaneous gradient of the tangent."],
["If s(t) is displacement, then ds/dt represents","velocity","acceleration","jerk","force","Velocity is the rate of change of displacement with time."]
]],
["Integration and numerical methods","calculus-integration",[
["The integral of 6x² with respect to x is","2x³ + C","6x³ + C","3x² + C","2x² + C","Increase the power by one and divide by the new power."],
["The integral of 4x with respect to x is","2x² + C","4x² + C","x² + C","4 + C","The antiderivative of 4x is 2x squared."],
["The definite integral of f(x) from a to b gives","signed area between the curve and x-axis","the gradient at x = b","the maximum value of f","the length of the curve in every case","A definite integral represents signed area."],
["The integral of 1/x with respect to x is","ln|x| + C","x²/2 + C","eˣ + C","1/x² + C","The antiderivative of 1/x is natural log of absolute x."],
["The trapezium rule estimates","the area under a curve using trapezia","the gradient at a point","the roots of a polynomial exactly","the volume of every solid","The trapezium rule approximates area by joining successive points with straight lines."],
["Newton-Raphson iteration is used to","approximate roots of equations","calculate exact integrals","find a probability distribution","solve every differential equation exactly","Newton-Raphson repeatedly improves an estimate of a root."],
["The stationary points of y = x³ − 3x occur where","3x² − 3 = 0","x³ − 3x = 0 only","3x² + 3 = 0","x² − 3 = 0","Differentiate and set the derivative to zero."],
["The integral of cos x is","sin x + C","−sin x + C","−cos x + C","tan x + C","The antiderivative of cosine is sine."],
["The area between y = x and the x-axis from 0 to 2 is","2","4","1","8","The integral of x from 0 to 2 is [x²/2] = 2."],
["A separable differential equation can be solved by","rearranging variables so each variable is integrated on one side","differentiating both sides repeatedly only","setting every derivative to zero","using a histogram","Separating variables allows integration with respect to each variable."]
]],
["Statistics and sampling","data-and-statistical-measures",[
["The mean of 2, 4, 6 and 8 is","5","4","6","20","The sum is 20 and there are four values."],
["The median of 3, 5, 7, 9 and 20 is","7","5","9","8","The median is the middle value in an ordered list."],
["The interquartile range is","upper quartile minus lower quartile","maximum minus minimum","mean minus median","standard deviation squared","IQR measures the spread of the middle 50% of the data."],
["A stratified sample is obtained by","sampling from each subgroup in proportion to its size","choosing every tenth person only","selecting volunteers only","taking the first available observations","Stratified sampling represents population subgroups proportionally."],
["A biased sample is one that","systematically over-represents or under-represents parts of the population","contains exactly the population mean","has a large sample size","uses random numbers","Bias occurs when the sampling method systematically favours some outcomes."],
["The standard deviation measures","spread of data around the mean","the central value only","the difference between the largest and smallest values only","the number of observations","Standard deviation quantifies variation around the mean."],
["For a normal distribution, approximately 68% of values lie within","one standard deviation of the mean","two standard deviations of the mean","three standard deviations of the mean","half a standard deviation of the mean","The empirical rule gives approximately 68% within one standard deviation."],
["The variance is","the square of the standard deviation","the square root of the mean","the mean divided by the standard deviation","the range divided by two","Variance is the standard deviation squared."],
["A positive correlation means that","as one variable increases, the other tends to increase","one variable causes the other to increase","both variables are identical","the correlation coefficient is negative","Positive correlation describes an upward association, not necessarily causation."],
["The product moment correlation coefficient r lies between","−1 and 1","0 and 100","−∞ and ∞","0 and 1 only","The correlation coefficient is bounded between minus one and one."]
]],
["Probability and hypothesis testing","distributions-and-inference",[
["For mutually exclusive events A and B, P(A or B) is","P(A) + P(B)","P(A) × P(B)","P(A) − P(B)","P(A)/P(B)","Mutually exclusive events cannot occur together, so probabilities add."],
["For independent events A and B, P(A and B) is","P(A) × P(B)","P(A) + P(B)","P(A) − P(B)","P(A)/P(B)","Independent event probabilities multiply."],
["The complement of event A has probability","1 − P(A)","P(A) − 1","1/P(A)","P(A)²","An event and its complement have probabilities summing to one."],
["A binomial distribution models","the number of successes in a fixed number of independent trials","the time between events in a continuous process","any normally distributed variable","the mean of a population only","The binomial model has fixed n, independent trials and constant success probability."],
["For X ~ B(10, 0.2), the mean is","2","0.2","8","10","The binomial mean is np = 10 × 0.2."],
["The mean of a Poisson distribution with parameter λ is","λ","λ²","1/λ","√λ","For a Poisson distribution, both mean and variance equal lambda."],
["A null hypothesis usually states that","there is no effect or no difference in the population","the researcher's preferred outcome is true","the sample mean is zero","the alternative hypothesis is impossible","The null hypothesis is the default claim tested against evidence."],
["A 5% significance level means","the probability of a Type I error under the null is 0.05","the null hypothesis has a 95% chance of being true","the alternative hypothesis is 5% likely","the sample size is 5% of the population","The significance level is the long-run Type I error rate."],
["A Type I error occurs when","a true null hypothesis is rejected","a false null hypothesis is not rejected","a sample is too large","a probability is calculated incorrectly","Type I error is a false positive."],
["A two-tailed test is used when","departures in either direction are relevant","only an increase is relevant","only a decrease is relevant","the alternative hypothesis has no inequality","A two-tailed alternative allows for differences in either direction."]
]],
["Mechanics and modelling","kinematics-forces-and-moments",[
["Acceleration is the rate of change of","velocity","displacement","momentum only","force","Acceleration is change in velocity per unit time."],
["A particle moves with constant acceleration 2 m s−2 from rest for 5 s. Its displacement is","25 m","10 m","50 m","5 m","Use s = ut + ½at² = 0 + 0.5×2×25 = 25."],
["The resultant force on a particle of mass 4 kg accelerating at 3 m s−2 is","12 N","7 N","1.3 N","24 N","Newton's second law gives F = ma."],
["The weight of a 2 kg mass where g = 9.8 m s−2 is","19.6 N","2 N","9.8 N","11.8 N","Weight equals mg."],
["A particle in equilibrium has","zero resultant force","zero velocity in every case","zero mass","zero momentum in every case","Equilibrium requires forces to balance, not necessarily zero velocity."],
["The coefficient of friction is the ratio of","limiting friction to normal reaction","normal reaction to weight","friction to mass","force to acceleration","The coefficient of friction is F/R at limiting equilibrium."],
["For a particle on a smooth inclined plane, the component of weight down the plane is","mg sin θ","mg cos θ","mg tan θ","mg/ sin θ","Resolve the weight parallel to the plane."],
["The moment of a force about a point is","force multiplied by perpendicular distance from the point","force divided by distance","mass multiplied by acceleration","work divided by time","Moment equals force times perpendicular distance."],
["For a rigid body in equilibrium, the sum of clockwise moments equals","the sum of anticlockwise moments","the resultant force","the mass of the body","the kinetic energy","Rotational equilibrium requires net moment to be zero."],
["A projectile's horizontal acceleration is zero when","air resistance is neglected","gravity is zero","its vertical velocity is zero","it reaches maximum height","Only gravity acts vertically, so horizontal velocity remains constant."]
]],
["Numerical methods and differential equations","modelling-and-numerical-solutions",[
["Euler's method estimates a solution by using","the gradient at the start of each small step","the exact integral over the whole interval","the second derivative only","the mean of all previous values","Euler's method advances using the local gradient multiplied by the step size."],
["For dy/dx = f(x,y), an Euler step of size h is","y(next) = y + h f(x,y)","y(next) = y − h/f(x,y)","y(next) = f(x,y)/h","y(next) = y + f(x,y)/h²","The next estimate adds the current gradient times the step size."],
["Newton-Raphson iteration uses the formula","x(next) = x − f(x)/f'(x)","x(next) = x + f'(x)/f(x)","x(next) = f(x) − x","x(next) = x/f'(x)","The iteration uses the tangent at the current estimate to approximate a root."],
["The general solution of dy/dx = 4x³ is","y = x⁴ + C","y = 12x² + C","y = 4x⁴ + C","y = x³ + C","Integrating 4x cubed gives x to the fourth plus a constant."],
["A solution to dy/dx = ky, where k is constant, has the form","y = Aeᵏˣ","y = A + kx","y = Akx²","y = A ln(kx)","Exponential functions solve differential equations where growth rate is proportional to quantity."],
["For exponential decay with rate constant k, the half-life is","ln 2 / k","k ln 2","1/k²","2k","Set e to the power −kt equal to one half and solve for t."],
["An equilibrium solution of dy/dt = f(y) occurs when","f(y) = 0","y = 0 in every case","dy/dt is infinite","t = 1","At equilibrium the rate of change is zero."],
["The chain rule is used to differentiate","a composite function","a constant only","a sum of unrelated variables only","a definite integral directly","The chain rule differentiates an outer function and multiplies by the inner derivative."],
["Integration by parts is based on the product rule and is written as","∫u dv = uv − ∫v du","∫u dv = u + v","∫u dv = uv + ∫u du","∫u dv = du/dv","Integration by parts rearranges the product rule for differentiation."],
["A numerical root-finding method should be checked by","substituting the estimate into the original equation","rounding it before iteration","assuming convergence for every starting value","changing the function after each step","Substitution checks how closely the numerical estimate satisfies the equation."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const OCR_ALEVEL_MATHS_H240_H640_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-ALEVEL-MATHS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Maths",examBoard:"OCR",specificationCode:"H240/H640",specificationVersion:"OCR A-level Mathematics A H240 and Mathematics B (MEI) H640, specifications 2025",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply OCR A-level mathematics to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`OCR H240/H640: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const OCR_ALEVEL_MATHS_H240_H640_QUESTION_COUNT=OCR_ALEVEL_MATHS_H240_H640_QUESTIONS.length;
