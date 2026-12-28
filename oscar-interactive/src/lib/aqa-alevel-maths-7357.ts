import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Algebra and functions","algebraic-manipulation-and-proof",[
["What is the coefficient of x² in (2x − 3)(x + 4)?","5","2","8","-5","Expanding gives 2x² + 5x − 12."],
["Which expression is equivalent to (x² − 9)/(x − 3), for x ≠ 3?","x + 3","x − 3","x² + 3","x + 9","Factorise x² − 9 as (x − 3)(x + 3) and cancel."],
["If 3x − 7 = 11, what is x?","6","4","8","18","Add 7 to get 3x = 18, so x = 6."],
["Which is the contrapositive of 'if n is even, then n² is even'?","if n² is not even, then n is not even","if n is odd, then n² is odd","if n² is even, then n is even","if n is not even, then n² is not even","The contrapositive of P implies Q is not Q implies not P."],
["For what value of k does x² + kx + 16 have equal roots?","8 or -8","4 or -4","16 only","0 only","The discriminant is k² − 64; setting it to zero gives k = ±8."],
["What is the remainder when x³ − 2x + 5 is divided by x − 2?","9","5","1","13","By the remainder theorem, substitute x = 2: 8 − 4 + 5 = 9."],
["Which statement is equivalent to x² − 5x + 6 > 0?","x < 2 or x > 3","2 < x < 3","x < 3 only","x > 2 only","The quadratic has roots 2 and 3 and opens upwards, so it is positive outside the roots."],
["If f(x) = 2x + 1, what is f⁻¹(x)?","(x − 1)/2","(x + 1)/2","2x − 1","1/(2x + 1)","Set y = 2x + 1, rearrange x = (y − 1)/2 and swap variables."],
["The domain of f(x) = √(5 − 2x) is","x ≤ 5/2","x ≥ 5/2","x < 5","all real x","The expression under the square root must be non-negative."],
["If f(x) = x² and g(x) = x + 3, what is f(g(2))?","25","7","13","16","g(2) = 5 and f(5) = 25."]
]],
["Algebra and functions","polynomials-and-partial-fractions",[
["The factor theorem says (x − a) is a factor of f(x) when","f(a) = 0","f(0) = a","f'(a) = 0","f(x) = a","A root a makes the polynomial equal to zero."],
["What is the coefficient of x in (x + 2)³?","12","6","8","4","The expansion is x³ + 6x² + 12x + 8."],
["The coefficient of x² in (1 + 2x)⁴ is","24","8","16","32","The x² term is 6(2x)² = 24x²."],
["Which is the partial fraction form of (3x + 5)/((x + 1)(x + 2))?","2/(x + 1) + 1/(x + 2)","1/(x + 1) + 2/(x + 2)","3/(x + 1) + 5/(x + 2)","2/(x + 1) − 1/(x + 2)","Combining gives [2(x + 2) + (x + 1)]/denominator = (3x + 5)/denominator."],
["For a cubic polynomial with real coefficients, non-real roots occur","in complex conjugate pairs","only as positive real numbers","only in pairs with opposite signs","without any restriction","Complex conjugate roots occur together for real-coefficient polynomials."],
["What is the constant term in the expansion of (2x − 1)⁴?","1","-1","4","16","The constant term is (-1)⁴ = 1."],
["If x = 2 is a repeated root of a polynomial, which factor must it contain?","(x − 2)²","(x + 2)²","(x − 2)","(x² + 2)","A repeated root of multiplicity at least two gives a squared linear factor."],
["What is the sum of the roots of 2x² − 7x + 3 = 0?","7/2","-7/2","3/2","-3/2","For ax² + bx + c, the sum of roots is −b/a = 7/2."],
["What is the product of the roots of 2x² − 7x + 3 = 0?","3/2","-3/2","7/2","-7/2","The product of roots is c/a = 3/2."],
["Which expression is the expansion of (1 − x)⁻¹ for |x| < 1?","1 + x + x² + x³ + …","1 − x + x² − x³ + …","1 − x² + x⁴ − …","x − x² + x³ − …","The geometric series with common ratio x sums to 1/(1 − x)."]
]],
["Coordinate geometry","straight-lines-and-circles",[
["The gradient of the line through (1, 2) and (5, 10) is","2","4","8","1/2","Gradient = (10 − 2)/(5 − 1) = 2."],
["The equation of a line with gradient 3 through (0, −2) is","y = 3x − 2","y = 3x + 2","y = −2x + 3","y = 2x − 3","Substitute the point into y = mx + c to obtain c = −2."],
["The gradient of a line perpendicular to a line of gradient 4 is","−1/4","1/4","−4","4","Perpendicular gradients multiply to −1."],
["The centre of the circle x² + y² − 6x + 4y − 12 = 0 is","(3, −2)","(−3, 2)","(6, −4)","(−6, 4)","Completing the square gives (x − 3)² + (y + 2)² = 25."],
["The radius of x² + y² = 49 is","7","49","14","√7","The radius is the square root of 49."],
["A tangent to a circle is perpendicular to","the radius at the point of contact","the diameter at every point","the chord through the centre only","the x-axis","The radius to the point of contact is normal to the tangent."],
["The distance between (−1, 2) and (2, 6) is","5","4","√13","7","Distance = √[(3)² + (4)²] = 5."],
["The midpoint of (−2, 5) and (4, −1) is","(1, 2)","(2, 1)","(3, 4)","(−3, 6)","Average the x-coordinates and y-coordinates separately."],
["The equation of a circle with centre (2, −3) and radius 4 is","(x − 2)² + (y + 3)² = 16","(x + 2)² + (y − 3)² = 4","(x − 2)² + (y + 3)² = 4","(x + 2)² + (y − 3)² = 16","A circle has equation (x − a)² + (y − b)² = r²."],
["Two lines are parallel when their gradients are","equal","negative reciprocals","opposite","both zero only","Parallel non-vertical lines have equal gradients."]
]],
["Sequences and series","arithmetic-and-geometric-series",[
["The nth term of the arithmetic sequence 5, 8, 11, 14, … is","3n + 2","5n + 3","3n + 5","2n + 3","The first term is 5 and common difference is 3, giving 5 + 3(n − 1)."],
["The 10th term of the sequence 2, 6, 18, 54, … is","2 × 3⁹","2 × 3¹⁰","2 + 3⁹","6 × 3⁹","The nth term is 2 × 3^(n−1)."],
["The sum of the first n terms of an arithmetic series is","n/2[2a + (n − 1)d]","arⁿ","a(1 − rⁿ)/(1 − r)","n(a + d)","The arithmetic-series sum is n/2 times the sum of first and last terms."],
["The sum to infinity of a geometric series exists when","|r| < 1","r > 1","r = 1","|r| > 1","The terms approach zero only when the common ratio has magnitude below one."],
["The sum to infinity of 12 + 6 + 3 + … is","24","18","12","36","S∞ = a/(1 − r) = 12/(1 − 1/2) = 24."],
["An arithmetic sequence has nth term 4n − 1. What is its common difference?","4","3","-1","5","The coefficient of n is the common difference."],
["The sum of the first 20 positive integers is","210","200","190","220","S = 20 × 21 / 2 = 210."],
["A geometric sequence has first term 5 and common ratio −2. Its fourth term is","−40","40","−20","80","The fourth term is 5 × (−2)³ = −40."],
["If the first term is 7 and common difference is −3, what is the 8th term?","−14","−17","−10","−21","a₈ = 7 + 7(−3) = −14."],
["For a geometric sequence with a = 3 and r = 1/2, the sum to infinity is","6","3","9/2","12","S∞ = 3/(1 − 1/2) = 6."]
]],
["Trigonometry","identities-and-trigonometric-equations",[
["The identity sin²x + cos²x equals","1","0","tan x","2","This is the fundamental Pythagorean trigonometric identity."],
["The exact value of sin 30° is","1/2","√3/2","1/√2","1","From the standard exact values, sin 30° = 1/2."],
["The exact value of cos 60° is","1/2","√3/2","1/√2","0","Cosine of 60 degrees is one half."],
["In radians, 180° is equal to","π","π/2","2π","π/4","A half-turn is π radians."],
["The period of y = sin(3x) is","2π/3","3π","π/3","2π","The period of sin(kx) is 2π/|k|."],
["The derivative of sin x is","cos x","−cos x","sin x","−sin x","Differentiating sin x gives cos x."],
["The identity 1 + tan²x equals","sec²x","cosec²x","sin²x","cos²x","Divide sin²x + cos²x = 1 by cos²x."],
["For 0 ≤ x < 2π, the solutions of sin x = 0 are","0 and π","π/2 and 3π/2","0 and 2π only","π/4 and 5π/4","Sine is zero at integer multiples of π in the interval."],
["The exact value of tan 45° is","1","0","√3","1/√3","At 45 degrees, opposite and adjacent sides are equal."],
["The cosine rule for side c opposite angle C is","c² = a² + b² − 2ab cos C","c² = a² + b² + 2ab cos C","c = a + b − cos C","c² = a² − b²","The cosine rule relates all three sides and the included angle."]
]],
["Exponentials and logarithms","exponential-and-logarithmic-functions",[
["The value of ln(e⁵) is","5","e⁵","1/5","0","Natural logarithm and exponential are inverse functions."],
["The value of log₁₀(1000) is","3","2","10","100","10³ = 1000."],
["The law ln(ab) equals","ln a + ln b","ln a − ln b","ln a × ln b","ln(a + b)","The logarithm of a product is the sum of logarithms."],
["The solution of 2ˣ = 16 is","4","8","2","3","16 = 2⁴, so x = 4."],
["The graph of y = eˣ passes through","(0, 1)","(1, 0)","(0, 0)","(−1, 0)","Substituting x = 0 gives y = e⁰ = 1."],
["The derivative of e^(3x) is","3e^(3x)","e^(3x)","3xe^(3x)","e^(x/3)","Apply the chain rule to the exponential function."],
["The solution of ln x = 2 is","e²","2e","ln 2","√e","Exponentiating both sides gives x = e²."],
["If y = ln(5x), dy/dx is","1/x","5/x","1/(5x)","ln 5","The derivative is 5/(5x) = 1/x."],
["The graph of y = ln x has domain","x > 0","all real x","x ≥ 0","x < 0","The natural logarithm is defined only for positive real inputs."],
["The solution of e^(2x) = 7 is","x = (ln 7)/2","x = 2 ln 7","x = ln 14","x = 7/2","Take natural logs to obtain 2x = ln 7."]
]],
["Differentiation","differentiation-and-applications",[
["The derivative of 5x⁴ is","20x³","5x³","20x⁴","x⁵","Use the power rule: multiply by 4 and reduce the power by one."],
["The derivative of 3x² − 4x + 7 is","6x − 4","6x + 4","3x − 4","6x² − 4","Differentiate each term separately; the derivative of a constant is zero."],
["The gradient of y = x³ at x = 2 is","12","8","6","4","dy/dx = 3x², which equals 12 at x = 2."],
["A stationary point occurs when","dy/dx = 0","y = 0","d²y/dx² = 0 only","x = 0","A stationary point has zero gradient."],
["If d²y/dx² is positive at a stationary point, it is a local","minimum","maximum","point of inflection","vertical asymptote","A positive second derivative indicates a local minimum."],
["The derivative of cos x is","−sin x","sin x","cos x","−cos x","The standard derivative of cosine is negative sine."],
["The derivative of ln x is","1/x","x","ln x","eˣ","The derivative of natural logarithm is reciprocal x."],
["Using the chain rule, the derivative of (2x + 1)⁵ is","10(2x + 1)⁴","5(2x + 1)⁴","2(2x + 1)⁵","10(2x + 1)⁵","Differentiate the outer power and multiply by the derivative of the inner function."],
["The gradient of a curve at a point is given by","the derivative at that point","the area under the curve","the y-intercept","the second derivative only","The derivative gives the instantaneous gradient."],
["For a particle with displacement s = t³ − 6t² + 9t, its velocity is","3t² − 12t + 9","t² − 12t + 9","3t² − 6t + 9","3t − 12","Velocity is the derivative of displacement with respect to time."]
]],
["Integration","integration-and-area",[
["The integral of 6x² with respect to x is","2x³ + C","18x + C","6x³ + C","3x² + C","Increase the power by one and divide by the new power."],
["The integral of 4 with respect to x is","4x + C","4 + C","x⁴ + C","0","The integral of a constant is the constant multiplied by x."],
["The integral of cos x is","sin x + C","−sin x + C","−cos x + C","tan x + C","The derivative of sine is cosine."],
["The integral of 1/x for x > 0 is","ln x + C","x⁻² + C","eˣ + C","1/x² + C","The antiderivative of 1/x is ln x."],
["The definite integral from 0 to 2 of 3x² dx is","8","4","12","6","An antiderivative is x³; evaluate 2³ − 0³ = 8."],
["The area between a curve and the x-axis is found using","a definite integral, taking account of sign","the derivative at the endpoint","the y-intercept only","the second derivative","Integration gives signed area; geometric area may require splitting at axis crossings."],
["The integral of e^(2x) is","½e^(2x) + C","2e^(2x) + C","e^(2x) + C","eˣ + C","Reverse the chain rule by dividing by the inner derivative, 2."],
["The integral of 2x + 3 is","x² + 3x + C","2x² + 3 + C","x² + 3 + C","2 + 3x + C","Integrate each term: x² + 3x."],
["If dy/dx = 4x³ and y = 2 when x = 0, then y is","x⁴ + 2","x⁴","4x⁴ + 2","x³ + 2","Integrating gives x⁴ + C; the initial condition gives C = 2."],
["The area under y = 2x between x = 1 and x = 3 is","8","6","4","9","Integrate 2x to get x²; evaluate 9 − 1 = 8."]
]],
["Statistics and probability","probability-and-distributions",[
["For mutually exclusive events A and B, P(A or B) is","P(A) + P(B)","P(A)P(B)","P(A) − P(B)","1 − P(A)P(B)","Mutually exclusive events cannot occur together, so their probabilities add."],
["For independent events A and B, P(A and B) is","P(A)P(B)","P(A) + P(B)","P(A)/P(B)","P(A) − P(B)","Independence means the joint probability is the product."],
["If P(A) = 0.3, then P(not A) is","0.7","0.3","1.3","0","Complementary probabilities sum to one."],
["The mean of the data 2, 4, 4, 6 is","4","3","4.5","5","The total is 16 and there are four values, so the mean is 4."],
["The variance is a measure of","spread around the mean","the central value only","the largest observation","the sample size","Variance measures the average squared deviation from the mean."],
["For a normal distribution, approximately 95% of values lie within","two standard deviations of the mean","one standard deviation of the mean","three standard deviations of the mean","four standard deviations of the mean","The empirical rule gives about 95% within ±2 standard deviations."],
["If X is binomial with n = 5 and p = 0.2, the mean is","1","0.2","5","4","The binomial mean is np = 5 × 0.2 = 1."],
["The variance of a binomial distribution is","np(1 − p)","np","n²p","p(1 − p)/n","The binomial variance is npq, where q = 1 − p."],
["A Type I error occurs when","a true null hypothesis is rejected","a false null hypothesis is not rejected","the sample mean equals the population mean","the significance level is zero","A Type I error is a false positive."],
["A 5% significance test uses a critical region with probability","at most 0.05 under the null hypothesis","exactly 0.5","at least 0.95","zero in every case","The significance level controls the probability of a Type I error."]
]],
["Mechanics","kinematics-and-forces",[
["For constant acceleration, v = u + at relates","final velocity, initial velocity, acceleration and time","force, mass, distance and energy","power, work and time","momentum, impulse and pressure","This is one of the constant-acceleration equations of motion."],
["A particle starts from rest and accelerates at 3 m s⁻² for 4 s. Its final speed is","12 m s⁻¹","7 m s⁻¹","24 m s⁻¹","3 m s⁻¹","v = 0 + 3 × 4 = 12."],
["Newton's second law for constant mass is","F = ma","F = mv","F = m/a","F = a/m","Resultant force equals mass multiplied by acceleration."],
["The weight of a 5 kg mass near Earth's surface is approximately","49 N","5 N","9.8 N","50 kg","Weight = mg = 5 × 9.8 = 49 N."],
["The momentum of a 2 kg object moving at 3 m s⁻¹ is","6 kg m s⁻¹","5 kg m s⁻¹","1.5 kg m s⁻¹","9 kg m s⁻¹","Momentum is mass multiplied by velocity."],
["A frictionless inclined plane has a component of weight down the slope equal to","mg sin θ","mg cos θ","mg tan θ","mg/ sin θ","Resolve weight parallel to the slope."],
["The work done by a 10 N force moving an object 3 m in the force direction is","30 J","13 J","7 J","3.3 J","Work = force × displacement in the direction of the force."],
["A particle moving in a circle at constant speed has","centripetal acceleration towards the centre","zero acceleration","constant velocity","acceleration away from the centre","The direction of velocity changes, requiring inward centripetal acceleration."],
["The centripetal acceleration is","v²/r","vr","r/v²","v/r²","For circular motion, a = v²/r."],
["If a resultant force is zero, a moving particle","continues with constant velocity","must come to rest","must move in a circle","must accelerate","Newton's first law states that zero resultant force means constant velocity."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const AQA_ALEVEL_MATHS_7357_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`AQA-7357-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Maths",examBoard:"AQA",specificationCode:"7357",specificationVersion:"AQA A-level Mathematics 7357",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply A-level mathematics to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`AQA 7357: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const AQA_ALEVEL_MATHS_7357_QUESTION_COUNT=AQA_ALEVEL_MATHS_7357_QUESTIONS.length;
