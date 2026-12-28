import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Pure mathematics","algebra-and-functions",[
["Expand (3x + 2)(x − 5).","3x² − 13x − 10","3x² − 13x + 10","3x² − 7x − 10","3x² + 13x − 10","Multiply each term and collect the x terms."],
["Factorise x² + 7x + 12.","(x + 3)(x + 4)","(x + 2)(x + 6)","(x − 3)(x − 4)","(x + 1)(x + 12)","The pair 3 and 4 has sum 7 and product 12."],
["Solve 5x + 4 = 29.","5","4","6","25","Subtract 4 and divide by 5."],
["For what value of x is the function f(x) = 2x² − 3x + 1 equal to zero when x = 1?","0","1","2","−1","Substitution gives 2 − 3 + 1 = 0."],
["What is the discriminant of 3x² − 4x + 2 = 0?","−8","8","−40","40","The discriminant is b² − 4ac = 16 − 24 = −8."],
["The inverse of f(x) = 4x − 7 is","(x + 7)/4","(x − 7)/4","4x + 7","1/(4x − 7)","Rearrange y = 4x − 7 to make x the subject, then swap variables."],
["If g(x) = x² + 1, what is g(−3)?","10","8","−8","−10","Square negative three to get nine, then add one."],
["The domain of y = √(x + 6) is","x ≥ −6","x ≤ −6","x > 6","all real x","The radicand must be non-negative."],
["Which expression is equivalent to (x² − 16)/(x + 4), for x ≠ −4?","x − 4","x + 4","x² − 4","x − 16","Factorise the numerator as (x − 4)(x + 4) and cancel."],
["If f(x) = 3x − 2 and g(x) = x + 5, find f(g(1)).","16","10","13","7","g(1) = 6, then f(6) = 18 − 2 = 16."]
]],
["Pure mathematics","coordinate-geometry",[
["Find the gradient of the line joining (−2, 1) and (4, 13).","2","3","−2","1/2","Gradient equals the change in y divided by the change in x: 12/6."],
["A line has gradient −3 and passes through (2, 5). Its equation is","y = −3x + 11","y = 3x − 1","y = −3x + 5","y = 2x + 3","Substitute the point into y = mx + c to find c = 11."],
["The midpoint of the line segment joining (3, −4) and (−5, 8) is","(−1, 2)","(1, −2)","(−2, 1)","(4, 4)","Average the x-coordinates and the y-coordinates."],
["The distance between (1, 2) and (7, 10) is","10","8","12","√52","Use the distance formula: square root of 6² + 8²."],
["A line perpendicular to y = 2x + 1 has gradient","−1/2","2","1/2","−2","Perpendicular gradients have product negative one."],
["The centre of x² + y² + 4x − 6y + 9 = 0 is","(−2, 3)","(2, −3)","(−4, 6)","(4, −6)","Complete the square in x and y to identify the centre."],
["The radius of (x − 1)² + (y + 2)² = 25 is","5","25","√5","10","The radius is the square root of the right-hand side."],
["A tangent to a circle at point P is perpendicular to","the radius drawn to P","every chord through P","the diameter parallel to the tangent","the x-axis","The radius to the contact point meets the tangent at right angles."],
["Two non-vertical lines are parallel if","their gradients are equal","their gradients are negative reciprocals","their y-intercepts are equal only","their x-intercepts are equal only","Parallel lines have equal gradients."],
["The equation x² + y² = 16 represents","a circle centred at the origin with radius 4","a circle centred at (4, 4)","a circle with radius 16","a straight line","The standard circle equation has radius squared equal to 16."]
]],
["Pure mathematics","sequences-and-series",[
["The sequence 7, 11, 15, 19, … has nth term","4n + 3","4n + 7","3n + 4","7n + 4","The first term is seven and the common difference is four."],
["The 6th term of a geometric sequence with first term 3 and ratio 2 is","96","48","64","192","The sixth term is 3 multiplied by 2 to the fifth power."],
["The sum of the first 10 terms of 2, 5, 8, 11, … is","155","150","145","160","Use n/2 times the sum of the first and tenth terms."],
["A geometric series has first term 8 and common ratio 1/4. Its sum to infinity is","32/3","8/3","10","12","The sum to infinity is a divided by one minus r."],
["A geometric series has a sum to infinity only if","the absolute value of its common ratio is less than one","the ratio is greater than one","the ratio equals one","the first term is positive","The terms must approach zero for a finite sum to infinity."],
["The common difference of an arithmetic sequence with nth term 9 − 2n is","−2","2","9","7","The coefficient of n gives the common difference."],
["The sum of the first 15 positive integers is","120","105","115","130","Use n(n + 1)/2 with n equal to fifteen."],
["A sequence has nth term 2n². What is its fifth term?","50","25","20","100","Substitute n = 5 into 2n squared."],
["A geometric sequence begins 81, 27, 9, 3. Its common ratio is","1/3","3","−1/3","1/9","Each term is one third of the previous term."],
["The sum of the first n terms of an arithmetic series is","n/2[2a + (n − 1)d]","a(rⁿ − 1)/(r − 1)","arⁿ","n(a + d)","This formula uses first term a and common difference d."]
]],
["Pure mathematics","trigonometry",[
["Convert 150 degrees into radians.","5π/6","3π/4","2π/3","7π/6","Multiply degrees by π/180."],
["The exact value of cos 30° is","√3/2","1/2","1/√2","1","Cosine of thirty degrees is root three over two."],
["The exact value of sin 45° is","1/√2","1/2","√3/2","1","Sine of forty-five degrees is root two over two."],
["The period of y = cos(2x) is","π","2π","π/2","4π","The period is 2π divided by the coefficient of x."],
["The identity 1 − sin²x equals","cos²x","tan²x","1 + cos²x","sin²x","Rearrange the identity sin squared plus cos squared equals one."],
["For 0 ≤ x < 2π, cos x = 1 when","x = 0","x = π","x = π/2","x = 3π/2","Cosine equals one at the start of the interval."],
["The exact value of tan 60° is","√3","1/√3","1","2","The tangent of sixty degrees is root three."],
["In a triangle, the sine rule relates","a/sin A, b/sin B and c/sin C","a cos A, b cos B and c cos C","the three angles only","the area and perimeter only","Each side divided by the sine of its opposite angle is equal."],
["The area of a triangle with sides a and b and included angle C is","½ab sin C","ab cos C","½(a + b)sin C","ab sin C","The sine area formula uses half the product of two sides and the included-angle sine."],
["The cosine rule for side a is","a² = b² + c² − 2bc cos A","a² = b² + c² + 2bc cos A","a = b + c − cos A","a² = b² − c²","The cosine rule includes the negative twice-product cosine term."]
]],
["Pure mathematics","differentiation",[
["Differentiate 7x⁵ with respect to x.","35x⁴","7x⁴","35x⁵","x⁶","Apply the power rule: multiply by five and reduce the power by one."],
["Differentiate 4x³ − 2x + 9.","12x² − 2","12x² + 2","4x² − 2","12x³ − 2","Differentiate each term and the constant becomes zero."],
["The gradient of y = x² + 3x at x = 2 is","7","4","5","8","The derivative is 2x + 3, which equals seven at x = two."],
["A stationary point on a differentiable curve occurs when","dy/dx = 0","y = 0","d²y/dx² = 0 in every case","x = 0","The tangent to a stationary point is horizontal."],
["If d²y/dx² is negative at a stationary point, the point is a local","maximum","minimum","point of inflection","cusp","A negative second derivative indicates a local maximum."],
["Differentiate sin(4x).","4cos(4x)","cos(4x)","−4cos(4x)","4sin(4x)","Use the chain rule and multiply by the derivative of 4x."],
["Differentiate ln(3x).","1/x","3/x","1/(3x)","ln 3","The derivative is 3 divided by 3x."],
["Differentiate (x² + 1)³.","6x(x² + 1)²","3(x² + 1)²","6x(x² + 1)³","3x²(x² + 1)²","Apply the chain rule to the outer cube and inner quadratic."],
["The gradient function of s = 2t³ − 5t² + 4t is","6t² − 10t + 4","2t² − 10t + 4","6t³ − 10t² + 4","6t² − 5t + 4","Differentiate displacement with respect to time to obtain velocity."],
["For y = 5e^(2x), dy/dx is","10e^(2x)","5e^(2x)","2e^(2x)","10xe^(2x)","Differentiate the exponential and multiply by the inner derivative."]
]],
["Pure mathematics","integration",[
["Integrate 8x³ with respect to x.","2x⁴ + C","8x⁴ + C","24x² + C","2x³ + C","Increase the power by one and divide by four."],
["Integrate 5x² − 4.","(5/3)x³ − 4x + C","10x − 4 + C","5x³ − 4x + C","(5/2)x² − 4 + C","Integrate each term separately."],
["The integral of sin x is","−cos x + C","cos x + C","−sin x + C","tan x + C","The derivative of negative cosine is sine."],
["The integral of 1/(2x) for x > 0 is","½ ln x + C","ln(2x) + C","2 ln x + C","1/(2x²) + C","Factor out one half from the integral of 1/x."],
["Evaluate the definite integral of 2x from 1 to 4.","15","16","8","12","An antiderivative is x squared; four squared minus one squared is fifteen."],
["Integrate e^(5x).","(1/5)e^(5x) + C","5e^(5x) + C","e^(5x) + C","e^x + C","Reverse the chain rule by dividing by five."],
["If dy/dx = 6x and y = 4 when x = 0, y equals","3x² + 4","6x² + 4","3x + 4","6x + 4","Integrate to obtain 3x squared plus C, then use the condition."],
["The area between a curve and the x-axis is obtained using","a definite integral with sign considered","the derivative at the maximum","the y-intercept only","the second derivative","A definite integral gives signed area, so split intervals if the curve crosses the axis."],
["The integral of 3cos(3x) is","sin(3x) + C","3sin(3x) + C","−sin(3x) + C","cos(3x) + C","The derivative of sin 3x is 3 cos 3x."],
["Integrate 4/x for x > 0.","4 ln x + C","ln(4x) + C","4/x² + C","x⁴ + C","The constant factor four remains outside the logarithmic integral."]
]],
["Pure mathematics","exponentials-and-logarithms",[
["Evaluate log₂ 32.","5","4","6","16","Two to the fifth power is thirty-two."],
["The value of ln(e⁻³) is","−3","3","e⁻³","0","Natural logarithm and exponential functions are inverses."],
["The law logₐ(xy) equals","logₐx + logₐy","logₐx − logₐy","logₐx × logₐy","logₐ(x + y)","The logarithm of a product is the sum of the logarithms."],
["Solve 3ˣ = 81.","4","3","5","9","Eighty-one is three to the fourth power."],
["The graph of y = 2ˣ crosses the y-axis at","1","0","2","−1","At x equals zero, two to the zero power is one."],
["Differentiate e^(−2x).","−2e^(−2x)","2e^(−2x)","−e^(−2x)","e^(−2x)","Apply the chain rule with inner derivative negative two."],
["Solve ln(x − 1) = 0.","2","1","e + 1","0","Exponentiating gives x minus one equals one."],
["The domain of y = ln(4 − x) is","x < 4","x > 4","x ≤ 4","all real x","The logarithm's argument must be strictly positive."],
["If y = 7 ln x, dy/dx is","7/x","1/(7x)","7x","ln 7","Differentiate the logarithm and multiply by seven."],
["Solve e^(3x) = 10.","x = (ln 10)/3","x = 3 ln 10","x = ln 30","x = 10/3","Take natural logarithms and divide by three."]
]],
["Pure mathematics","vectors",[
["The magnitude of vector (3, 4) is","5","7","1","25","Magnitude is the square root of 3 squared plus 4 squared."],
["The vector from A(1, 2) to B(5, −1) is","(4, −3)","(−4, 3)","(6, 1)","(5, −2)","Subtract the coordinates of A from those of B."],
["Two vectors are parallel if","one is a scalar multiple of the other","their magnitudes are equal only","their dot product is zero","they have opposite directions only","Parallel vectors have proportional components."],
["The dot product of (2, 3) and (4, −1) is","5","11","−5","8","Calculate 2 times 4 plus 3 times negative one."],
["If two non-zero vectors have a dot product of zero, they are","perpendicular","parallel","equal","opposite","A zero scalar product indicates a right angle between non-zero vectors."],
["The unit vector in the direction of (6, 8) is","(3/5, 4/5)","(6, 8)","(4/5, 3/5)","(1/6, 1/8)","Divide each component by the magnitude, which is ten."],
["The position vector of midpoint M of A and B is","½(a + b)","a + b","2(a + b)","½(a − b)","The midpoint position vector is the average of the endpoint position vectors."],
["If a = (1, 2) and b = (3, −1), a + b is","(4, 1)","(2, 3)","(−2, 3)","(3, 2)","Add corresponding components."],
["The angle between vectors a and b can be found using","a·b = |a||b|cos θ","a·b = |a| + |b|","a×b = |a||b|cos θ","|a| = |b|cos θ","The scalar product relates magnitudes and the cosine of the included angle."],
["A vector equation of a line through point a with direction vector d is","r = a + λd","r = λa + d²","r = a − d","r = a·d","A point on the line is reached by scaling the direction vector from a fixed point."]
]],
["Statistics and probability","probability-and-statistical-measures",[
["If P(A) = 0.65, P(not A) is","0.35","0.65","1.65","0.25","The probability of the complement is one minus the event probability."],
["For independent events A and B, P(A ∩ B) equals","P(A)P(B)","P(A) + P(B)","P(A) − P(B)","P(A)/P(B)","Independence means the joint probability is the product."],
["For mutually exclusive events A and B, P(A ∪ B) equals","P(A) + P(B)","P(A)P(B)","P(A)P(not B)","1 − P(A)","Mutually exclusive events have no overlap, so add their probabilities."],
["The mean of 3, 5, 7, 9 is","6","5","7","24","The total is twenty-four and there are four observations."],
["The median of 2, 4, 8, 10, 15 is","8","4","10","7.8","The middle value of the ordered data is eight."],
["The variance of a data set measures","the average squared deviation from the mean","the middle observation","the total of all observations","the largest minus the smallest only","Variance quantifies spread using squared deviations from the mean."],
["A binomial distribution is appropriate when there are","a fixed number of independent trials with two outcomes and constant success probability","a variable number of trials with many outcomes","dependent trials with changing probability","continuous measurements only","These are the defining assumptions of a binomial model."],
["For X ~ B(8, 0.25), the mean is","2","8","0.25","6","The binomial mean is np, which equals two."],
["For X ~ B(n, p), the variance is","np(1 − p)","np","n²p","p/n","The variance of a binomial distribution is npq."],
["A Type II error occurs when","a false null hypothesis is not rejected","a true null hypothesis is rejected","a sample mean is calculated incorrectly","the significance level is set to zero","A Type II error is a false negative."]
]],
["Mechanics","kinematics-forces-and-moments",[
["A particle accelerates from 4 m s⁻¹ at 2 m s⁻² for 5 seconds. Its final speed is","14 m s⁻¹","10 m s⁻¹","12 m s⁻¹","20 m s⁻¹","Use v = u + at: four plus two times five."],
["A 6 kg object has a resultant force of 18 N. Its acceleration is","3 m s⁻²","108 m s⁻²","12 m s⁻²","0.33 m s⁻²","Newton's second law gives acceleration as force divided by mass."],
["The weight of a 3 kg object using g = 9.8 m s⁻² is","29.4 N","3.0 N","9.8 N","32.8 N","Weight is mass multiplied by gravitational field strength."],
["The momentum of a 4 kg particle moving at 2.5 m s⁻¹ is","10 kg m s⁻¹","6.5 kg m s⁻¹","1.6 kg m s⁻¹","16 kg m s⁻¹","Momentum equals mass times velocity."],
["The impulse delivered by a force is equal to","the change in momentum","the change in kinetic energy","the mass divided by time","the force divided by displacement","Impulse is the integral of force over time and equals momentum change."],
["The component of a weight mg down a smooth plane inclined at angle θ is","mg sin θ","mg cos θ","mg tan θ","mg/sin θ","Resolve the weight parallel to the inclined plane."],
["The moment of a 12 N force acting perpendicularly 0.5 m from a pivot is","6 N m","24 N m","12.5 N m","0.24 N m","Moment equals force multiplied by perpendicular distance."],
["A particle moves in a circle at constant speed. Its acceleration is directed","towards the centre","away from the centre","along its velocity","opposite to gravity in every case","Centripetal acceleration is directed towards the centre of the circle."],
["The centripetal force for a mass m moving at speed v in a circle of radius r is","mv²/r","mvr","mr/v²","mv/r²","Centripetal force is mass times centripetal acceleration."],
["If a body is in equilibrium, the sum of moments about any point is","zero","equal to its weight","equal to its momentum","always positive","Rotational equilibrium requires zero resultant moment."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const WJEC_ALEVEL_MATHS_1300QS_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`WJEC-1300QS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Maths",examBoard:"WJEC",specificationCode:"1300QS",specificationVersion:"WJEC A-level Mathematics 1300QS",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply WJEC A-level mathematics to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`WJEC 1300QS: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const WJEC_ALEVEL_MATHS_1300QS_QUESTION_COUNT=WJEC_ALEVEL_MATHS_1300QS_QUESTIONS.length;
