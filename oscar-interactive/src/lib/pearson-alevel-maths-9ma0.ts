import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Pure mathematics","algebra-and-functions",[
["Expand (2x − 3)(x + 4).","2x² + 5x − 12","2x² + 11x − 12","2x² + 5x + 12","2x² − 5x − 12","Multiply each term and collect like terms."],
["Factorise x² − 9x + 20.","(x − 4)(x − 5)","(x + 4)(x + 5)","(x − 2)(x − 10)","(x − 1)(x − 20)","The numbers negative four and negative five multiply to twenty and add to negative nine."],
["Solve 7x − 5 = 30.","5","4","6","25","Add five and divide by seven."],
["Evaluate f(−2) for f(x) = x² − 4x + 3.","15","7","3","−5","Substitute negative two: four plus eight plus three."],
["The discriminant of x² + 2x + 5 = 0 is","−16","16","−20","20","The discriminant is b squared minus four ac: four minus twenty."],
["The inverse of f(x) = 3x + 8 is","(x − 8)/3","(x + 8)/3","3x − 8","1/(3x + 8)","Rearrange y = 3x + 8 to make x the subject, then swap variables."],
["If g(x) = 2x² − 1, find g(3).","17","11","18","19","Substitute three: eighteen minus one."],
["The domain of y = √(2x − 6) is","x ≥ 3","x ≤ 3","x > 6","all real x","The expression under the square root must be non-negative."],
["Simplify (x² − 25)/(x − 5), where x ≠ 5.","x + 5","x − 5","x² − 5","x + 25","Factorise the numerator and cancel the common factor."],
["If f(x) = 2x + 1 and g(x) = x², find f(g(3)).","19","7","36","37","g(3) is nine, then f(9) equals nineteen."]
]],
["Pure mathematics","coordinate-geometry",[
["Find the gradient between (−1, 2) and (3, 14).","3","4","−3","2","Gradient is change in y divided by change in x: twelve over four."],
["A line with gradient 4 passes through (2, 1). Its equation is","y = 4x − 7","y = 4x + 7","y = 2x − 7","y = 4x − 1","Substitute the point into y = mx + c to obtain c = negative seven."],
["The midpoint of (−2, 5) and (6, −3) is","(2, 1)","(4, 2)","(−4, 8)","(2, −1)","Average the x-coordinates and y-coordinates."],
["The distance between (2, 1) and (8, 9) is","10","8","12","√52","Use the distance formula: square root of six squared plus eight squared."],
["A line perpendicular to y = −4x + 3 has gradient","1/4","−1/4","4","−4","Perpendicular gradients multiply to negative one."],
["The centre of x² + y² − 6x + 2y − 6 = 0 is","(3, −1)","(−3, 1)","(6, −2)","(−6, 2)","Complete the square in x and y to identify the centre."],
["The radius of (x + 2)² + (y − 3)² = 49 is","7","49","√7","14","The radius is the square root of forty-nine."],
["A tangent to a circle is perpendicular to","the radius at the point of contact","every chord","the diameter parallel to it","the x-axis","The radius to the contact point meets the tangent at right angles."],
["Two non-vertical parallel lines have","equal gradients","negative reciprocal gradients","equal y-intercepts only","equal x-intercepts only","Parallel lines have the same gradient."],
["The equation x² + y² = 36 represents","a circle centred at the origin with radius 6","a circle of radius 36","a straight line","a circle centred at (6, 6)","The standard circle equation has radius squared equal to thirty-six."]
]],
["Pure mathematics","sequences-and-series",[
["The sequence 5, 9, 13, 17, … has nth term","4n + 1","4n + 5","5n + 4","n + 4","The first term is five and the common difference is four."],
["The 5th term of a geometric sequence with first term 2 and ratio 3 is","162","54","81","486","The fifth term is two multiplied by three to the fourth power."],
["The sum of the first 12 terms of 1, 4, 7, 10, … is","210","204","198","216","Use n/2 times the sum of the first and twelfth terms."],
["A geometric series has first term 6 and ratio 1/3. Its sum to infinity is","9","6","12","18","The sum to infinity is a divided by one minus r."],
["A geometric series converges to a finite sum when","|r| < 1","r > 1","r = 1","r < −1","The common ratio must have absolute value less than one."],
["The common difference of a sequence with nth term 12 − 3n is","−3","3","12","9","The coefficient of n gives the common difference."],
["The sum of the first 20 positive integers is","210","200","190","220","Use n(n + 1)/2 with n equal to twenty."],
["A sequence has nth term 3n². Its fourth term is","48","36","12","64","Substitute n = 4 into three n squared."],
["A geometric sequence begins 64, 16, 4, 1. Its common ratio is","1/4","4","−1/4","1/16","Each term is one quarter of the previous term."],
["The sum of the first n terms of an arithmetic series is","n/2[2a + (n − 1)d]","a(rⁿ − 1)/(r − 1)","arⁿ","n(a + d)","This formula uses first term a and common difference d."]
]],
["Pure mathematics","trigonometry",[
["Convert 210 degrees into radians.","7π/6","5π/6","3π/2","4π/3","Multiply degrees by π/180."],
["The exact value of sin 30° is","1/2","√3/2","1/√2","1","Sine of thirty degrees equals one half."],
["The exact value of cos 45° is","1/√2","1/2","√3/2","1","Cosine of forty-five degrees equals root two over two."],
["The period of y = sin(3x) is","2π/3","3π","π/3","2π","The period is 2π divided by the coefficient of x."],
["The identity 1 − cos²x equals","sin²x","tan²x","1 + sin²x","cos²x","Rearrange sin squared plus cos squared equals one."],
["For 0 ≤ x < 2π, sin x = 0 at","0 and π","π/2 only","π and 3π/2","π/2 and 3π/2","Sine is zero at zero and pi in this interval."],
["The exact value of tan 45° is","1","√3","1/√3","0","Tangent of forty-five degrees equals one."],
["The sine rule relates","a/sin A, b/sin B and c/sin C","a cos A, b cos B and c cos C","the three angles only","area and perimeter only","Each side divided by the sine of its opposite angle is equal."],
["The area of a triangle with sides a and b and included angle C is","½ab sin C","ab cos C","½(a + b)sin C","ab sin C","The formula uses half the product of two sides and the sine of the included angle."],
["The cosine rule for side c is","c² = a² + b² − 2ab cos C","c² = a² + b² + 2ab cos C","c = a + b − cos C","c² = a² − b²","The cosine rule includes the negative twice-product cosine term."]
]],
["Pure mathematics","differentiation",[
["Differentiate 6x⁴ with respect to x.","24x³","6x³","24x⁴","x⁵","Apply the power rule: multiply by four and reduce the power by one."],
["Differentiate 3x² + 5x − 8.","6x + 5","3x + 5","6x² + 5","6x − 8","Differentiate each term and the constant becomes zero."],
["The gradient of y = 2x² − x at x = 3 is","11","12","5","13","The derivative is four x minus one, which equals eleven at x three."],
["A stationary point occurs when","dy/dx = 0","y = 0","d²y/dx² = 0 in every case","x = 0","The tangent at a stationary point is horizontal."],
["A positive second derivative at a stationary point indicates a local","minimum","maximum","point of inflection","cusp","A positive second derivative indicates a local minimum."],
["Differentiate cos(5x).","−5sin(5x)","5sin(5x)","−sin(5x)","5cos(5x)","Use the chain rule and multiply by five."],
["Differentiate ln(5x).","1/x","5/x","1/(5x)","ln 5","The derivative is five divided by five x."],
["Differentiate (2x + 1)⁴.","8(2x + 1)³","4(2x + 1)³","8(2x + 1)⁴","4x(2x + 1)³","Apply the chain rule to the outer power and inner linear function."],
["The derivative of s = 3t² − 4t + 7 is","6t − 4","3t − 4","6t² − 4","6t + 7","Differentiate displacement with respect to time to obtain velocity."],
["For y = 4e^(3x), dy/dx is","12e^(3x)","4e^(3x)","3e^(3x)","12xe^(3x)","Differentiate the exponential and multiply by the inner derivative."]
]],
["Pure mathematics","integration",[
["Integrate 9x² with respect to x.","3x³ + C","9x³ + C","18x + C","3x² + C","Increase the power by one and divide by three."],
["Integrate 4x³ + 2.","x⁴ + 2x + C","12x² + 2 + C","4x⁴ + 2x + C","x⁴ + 2 + C","Integrate each term separately."],
["The integral of cos x is","sin x + C","−sin x + C","cos x + C","tan x + C","The derivative of sine is cosine."],
["The integral of 1/(4x), for x > 0, is","¼ ln x + C","ln(4x) + C","4 ln x + C","1/(4x²) + C","Factor out one quarter from the integral of one over x."],
["Evaluate the definite integral of 3x² from 0 to 2.","8","6","12","4","An antiderivative is x cubed; evaluate two cubed minus zero."],
["Integrate e^(4x).","¼e^(4x) + C","4e^(4x) + C","e^(4x) + C","e^x + C","Reverse the chain rule by dividing by four."],
["If dy/dx = 8x and y = 5 when x = 0, y is","4x² + 5","8x² + 5","4x + 5","8x + 5","Integrate to get four x squared plus C, then apply the condition."],
["A definite integral gives","signed area between curve and axis","the gradient at a point","the y-intercept only","the second derivative","A definite integral gives signed area, so split intervals if necessary."],
["The integral of 2sin(2x) is","−cos(2x) + C","cos(2x) + C","−2cos(2x) + C","sin(2x) + C","The derivative of negative cosine two x is two sine two x."],
["Integrate 6/x for x > 0.","6 ln x + C","ln(6x) + C","6/x² + C","x⁶ + C","The constant factor six remains outside the logarithmic integral."]
]],
["Pure mathematics","exponentials-and-logarithms",[
["Evaluate log₃ 81.","4","3","5","27","Three to the fourth power is eighty-one."],
["The value of ln(e⁴) is","4","−4","e⁴","0","Natural logarithm and exponential functions are inverses."],
["The law logₐ(x/y) equals","logₐx − logₐy","logₐx + logₐy","logₐx × logₐy","logₐ(x − y)","The logarithm of a quotient is the difference of logarithms."],
["Solve 2ˣ = 64.","6","5","8","32","Two to the sixth power is sixty-four."],
["The graph y = 5ˣ crosses the y-axis at","1","0","5","−1","At x zero, five to the zero power equals one."],
["Differentiate e^(−3x).","−3e^(−3x)","3e^(−3x)","−e^(−3x)","e^(−3x)","Apply the chain rule with inner derivative negative three."],
["Solve ln(x + 2) = 0.","−1","0","2","e − 2","Exponentiating gives x plus two equals one."],
["The domain of y = ln(7 − x) is","x < 7","x > 7","x ≤ 7","all real x","The logarithm argument must be strictly positive."],
["If y = 9 ln x, dy/dx is","9/x","1/(9x)","9x","ln 9","Differentiate the logarithm and multiply by nine."],
["Solve e^(2x) = 7.","x = (ln 7)/2","x = 2 ln 7","x = ln 14","x = 7/2","Take natural logarithms and divide by two."]
]],
["Pure mathematics","vectors",[
["The magnitude of vector (5, 12) is","13","17","7","169","Magnitude is the square root of five squared plus twelve squared."],
["The vector from P(2, −1) to Q(7, 3) is","(5, 4)","(−5, −4)","(9, 2)","(7, 3)","Subtract the coordinates of P from those of Q."],
["Two vectors are parallel if","one is a scalar multiple of the other","their magnitudes are equal only","their dot product is zero","they point in opposite directions only","Parallel vectors have proportional components."],
["The dot product of (3, 2) and (1, 5) is","13","8","17","10","Calculate three times one plus two times five."],
["Two non-zero vectors with dot product zero are","perpendicular","parallel","equal","opposite","A zero scalar product indicates a right angle."],
["The unit vector in the direction of (8, 6) is","(4/5, 3/5)","(8, 6)","(3/5, 4/5)","(1/8, 1/6)","Divide each component by the magnitude, which is ten."],
["The position vector of the midpoint of points with vectors a and b is","½(a + b)","a + b","2(a + b)","½(a − b)","The midpoint position vector is the average of the endpoint vectors."],
["If a = (2, −3) and b = (−1, 4), a + b is","(1, 1)","(3, −7)","(−3, 7)","(−2, 12)","Add corresponding components."],
["The angle between vectors a and b is found using","a·b = |a||b|cos θ","a·b = |a| + |b|","a×b = |a||b|cos θ","|a| = |b|cos θ","The scalar product relates magnitudes and cosine of the included angle."],
["A vector equation of a line through point a with direction d is","r = a + λd","r = λa + d²","r = a − d","r = a·d","Points on the line are reached by scaling the direction vector from a fixed point."]
]],
["Statistics and mechanics","probability-statistics-and-forces",[
["If P(A) = 0.72, P(not A) is","0.28","0.72","1.72","0.18","The complement probability is one minus the event probability."],
["For independent events A and B, P(A ∩ B) is","P(A)P(B)","P(A) + P(B)","P(A) − P(B)","P(A)/P(B)","For independent events, joint probability is the product."],
["For mutually exclusive events A and B, P(A ∪ B) is","P(A) + P(B)","P(A)P(B)","P(A)P(not B)","1 − P(A)","Mutually exclusive events do not overlap, so their probabilities add."],
["The mean of 2, 6, 8 and 12 is","7","6","8","28","The total is twenty-eight and there are four observations."],
["The median of 1, 4, 7, 9, 13 is","7","4","9","6.8","The middle value of the ordered data is seven."],
["The variance measures","average squared deviation from the mean","middle observation","total of observations","largest minus smallest only","Variance quantifies spread using squared deviations from the mean."],
["A binomial model requires","a fixed number of independent trials with two outcomes and constant probability","a variable number of trials","dependent trials with changing probability","continuous measurements only","These are the assumptions of a binomial distribution."],
["For X ~ B(12, 0.25), the mean is","3","12","0.25","9","The binomial mean is np, which equals three."],
["The variance of X ~ B(n, p) is","np(1 − p)","np","n²p","p/n","The binomial variance is npq."],
["A Type I error occurs when","a true null hypothesis is rejected","a false null hypothesis is not rejected","the sample mean is calculated incorrectly","the significance level is zero","A Type I error is a false positive."]
]]
] as const;
for(const row of [
 ["A particle accelerates uniformly from 3 m s⁻¹ at 4 m s⁻² for 5 seconds. Its final speed is","23 m s⁻¹","20 m s⁻¹","12 m s⁻¹","35 m s⁻¹","Use v = u + at."],
 ["A 7 kg object experiences a resultant force of 21 N. Its acceleration is","3 m s⁻²","14 m s⁻²","28 m s⁻²","0.33 m s⁻²","Newton's second law gives acceleration as force divided by mass."],
 ["The weight of a 4 kg mass when g = 9.8 m s⁻² is","39.2 N","4 N","9.8 N","49 N","Weight equals mass multiplied by gravitational field strength."],
 ["The component of a weight mg down a smooth plane inclined at angle θ is","mg sin θ","mg cos θ","mg tan θ","mg/sin θ","Resolve weight parallel to the inclined plane."],
 ["A particle moves in a circle at constant speed. Its acceleration is directed","towards the centre","away from the centre","along its velocity","opposite gravity in every case","Centripetal acceleration is directed towards the centre."],
 ["The moment of a force is calculated using","force multiplied by perpendicular distance from pivot","force divided by distance","mass multiplied by acceleration","work divided by time","Moment equals force multiplied by perpendicular distance."],
 ["A particle is in equilibrium when","the resultant force is zero","its speed is constant only","its acceleration is maximum","its momentum is zero in every case","Equilibrium requires zero resultant force."],
 ["The coefficient of friction is the ratio of","limiting friction to normal reaction","normal reaction to weight","friction to mass","force to acceleration","The coefficient of friction is limiting friction divided by normal reaction."],
 ["A 2 kg object moving at 6 m s⁻¹ has kinetic energy","36 J","12 J","72 J","18 J","Kinetic energy is one half mass times speed squared."],
 ["The power delivered by a constant force F moving at speed v in its direction is","Fv","F/v","v/F","Fv²","Power is the rate of doing work, equal to force times velocity."]
])add("Statistics and mechanics","mechanics-and-kinematics",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`PEARSON-9MA0-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"Maths",examBoard:"Pearson Edexcel",specificationCode:"9MA0",specificationVersion:"Pearson Edexcel A-level Mathematics 9MA0",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply Pearson Edexcel A-level mathematics to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`Pearson Edexcel 9MA0: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const PEARSON_ALEVEL_MATHS_9MA0_QUESTION_COUNT=PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS.length;
