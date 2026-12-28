import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Tier="Foundation"|"Higher";
type Draft={tier:Tier;topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(tier:Tier,topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({tier,topic,subtopic,reference,objective,question,answer,distractors,explanation});
const number=[
 ["Calculate 12% of 350.","42","35","48","52","0.12 × 350 = 42."],
 ["Write 0.0048 in standard form.","4.8 × 10⁻³","4.8 × 10³","48 × 10⁻³","0.48 × 10⁻²","Standard form uses a number from 1 to 10 multiplied by a power of 10."],
 ["Simplify 45/60.","3/4","2/3","4/5","5/6","Divide numerator and denominator by 15."],
 ["Find the highest common factor of 48 and 72.","24","12","18","36","The highest number that divides both 48 and 72 is 24."],
 ["Find the lowest common multiple of 9 and 12.","36","18","24","72","The first positive multiple common to both 9 and 12 is 36."],
 ["Evaluate 7² − 5².","24","14","49","74","49 − 25 = 24."],
 ["Round 3.846 to 2 decimal places.","3.85","3.84","3.8","3.846","The third decimal digit is 6, so the second decimal digit rounds up."],
 ["A £120 bicycle is reduced by 20%. Find the sale price.","£96","£100","£24","£108","20% of £120 is £24; £120 − £24 = £96."],
 ["Convert 5.2 km into metres.","5200 m","520 m","52 000 m","0.52 m","Multiply kilometres by 1000."],
 ["Evaluate 3/4 + 2/5.","23/20","5/9","17/20","6/20","Use denominator 20: 15/20 + 8/20 = 23/20."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=number[i];add("Foundation","Number","number-and-calculation","Eduqas C300QS: number","Use number operations, fractions, percentages, powers and standard form.",q,a,[d1,d2,d3],why);}
const ratio=[
 ["Simplify 35:49.","5:7","7:5","3:4","5:9","Divide both parts by 7."],
 ["A recipe uses 240 g of rice for 6 people. How much is needed for 10 people?","400 g","360 g","480 g","600 g","240 ÷ 6 = 40 g per person; 40 × 10 = 400 g."],
 ["A map scale is 1:25 000. What real distance does 8 cm represent?","2 km","200 m","20 km","500 m","8 × 25 000 = 200 000 cm = 2 km."],
 ["A train travels 210 km in 3 hours. Find its average speed.","70 km/h","60 km/h","90 km/h","630 km/h","Speed = distance ÷ time = 210 ÷ 3 = 70 km/h."],
 ["Share £96 in the ratio 5:3.","£60 and £36","£48 and £48","£56 and £40","£64 and £32","There are 8 parts; each part is £12."],
 ["A quantity is directly proportional to x. When x = 4, y = 28. Find y when x = 7.","49","35","42","56","The constant is 28 ÷ 4 = 7; y = 7 × 7 = 49."],
 ["Convert 3.25 litres into millilitres.","3250 ml","325 ml","32 500 ml","0.325 ml","1 litre = 1000 ml, so 3.25 litres = 3250 ml."],
 ["A price increases from £50 to £57.50. Find the percentage increase.","15%","7.5%","12.5%","17.5%","The increase is £7.50; 7.5 ÷ 50 × 100 = 15%."],
 ["A 4 kg bag costs £9.20. Find the cost per kilogram.","£2.30","£2.20","£3.20","£4.60","£9.20 ÷ 4 = £2.30 per kilogram."],
 ["A runner covers 12 km in 40 minutes. Find the average speed in km/h.","18 km/h","12 km/h","16 km/h","20 km/h","40 minutes = 2/3 hour; 12 ÷ (2/3) = 18 km/h."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=ratio[i];add("Foundation","Ratio and proportion","ratio-proportion-and-rates","Eduqas C300QS: ratio and proportion","Solve problems involving ratio, scale, rates and direct proportion.",q,a,[d1,d2,d3],why);}
const algebra=[
 ["Simplify 7a − 2a + 4a.","9a","9a²","13a","5a","Collect like terms: 7 − 2 + 4 = 9."],
 ["Expand 5(x − 2).","5x − 10","5x − 2","x − 10","5x + 10","Multiply both terms inside the bracket by 5."],
 ["Solve 4x + 3 = 27.","x = 6","x = 7.5","x = 5","x = 8","Subtract 3 to get 4x = 24, then divide by 4."],
 ["Factorise 8y + 24.","8(y + 3)","4(2y + 24)","8(y + 24)","y(8 + 24)","The highest common factor is 8."],
 ["Find the next term in 2, 6, 10, 14, ...","18","16","20","22","The sequence increases by 4."],
 ["Solve 3(x + 2) = 21.","x = 5","x = 7","x = 3","x = 9","Divide by 3 to get x + 2 = 7, so x = 5."],
 ["If y = 4x + 1, find y when x = 6.","25","24","20","29","Substitute x = 6: y = 24 + 1 = 25."],
 ["Solve the inequality 2x < 14.","x < 7","x > 7","x < 12","x > 12","Divide both sides by 2."],
 ["Find the gradient through (0, 3) and (2, 9).","3","2","6","12","Gradient = (9 − 3) ÷ (2 − 0) = 3."],
 ["The line y = 5x − 4 crosses the y-axis at ...","−4","5","4","−5","In y = mx + c, the y-intercept is c = −4."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=algebra[i];add("Foundation","Algebra","expressions-equations-and-sequences","Eduqas C300QS: algebra","Manipulate expressions, solve linear equations and interpret sequences and graphs.",q,a,[d1,d2,d3],why);}
const algebraHigher=[
 ["Solve x² − 7x + 12 = 0.","x = 3 or x = 4","x = −3 or x = −4","x = 2 or x = 6","x = −2 or x = −6","Factorise: (x − 3)(x − 4) = 0."],
 ["Rearrange s = ut + ½at² to make a the subject.","a = 2(s − ut)/t²","a = (s − ut)/2t²","a = 2s − ut/t²","a = (ut − s)/2t²","Subtract ut, then multiply by 2 and divide by t²."],
 ["Solve simultaneously: 2x + y = 13 and x − y = 2.","x = 5, y = 3","x = 3, y = 5","x = 4, y = 5","x = 6, y = 1","Add the equations to get 3x = 15, so x = 5 and y = 3."],
 ["Find the nth term of 7, 11, 15, 19, ...","4n + 3","4n + 7","7n + 4","n + 6","The difference is 4 and the first term is 7, giving 4n + 3."],
 ["Solve 3x² − 27 = 0.","x = 3 or x = −3","x = 9 or x = −9","x = 3 only","x = −3 only","3x² = 27, so x² = 9 and x = ±3."],
 ["Simplify (5x³)(2x²).","10x⁵","7x⁵","10x⁶","10x","Multiply coefficients and add powers."],
 ["Solve 4/(x + 2) = 2.","x = 0","x = 2","x = −2","x = 4","Multiply by x + 2: 4 = 2x + 4, so x = 0."],
 ["The function f(x) = 2x² − 3. Find f(−2).","5","−11","11","1","f(−2) = 2 × 4 − 3 = 5."],
 ["Find the roots of x² − x − 12 = 0.","x = 4 or x = −3","x = −4 or x = 3","x = 6 or x = −2","x = 12 or x = −1","Factorise: (x − 4)(x + 3) = 0."],
 ["A quadratic graph has equation y = x² + 6x + 2. Find the x-coordinate of its turning point.","−3","3","−6","−2","The turning point x-coordinate is −b/(2a) = −6/2 = −3."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=algebraHigher[i];add("Higher","Algebra","quadratics-simultaneous-equations-and-functions","Eduqas C300QS: higher algebra","Solve more complex algebraic equations and interpret functions and quadratics.",q,a,[d1,d2,d3],why);}
const geometry=[
 ["Two angles on a straight line are 143° and x°. Find x.","37°","47°","143°","217°","Angles on a straight line add to 180°."],
 ["The angles in a triangle are 52°, 68° and x°. Find x.","60°","50°","70°","80°","Angles in a triangle add to 180°."],
 ["Find the area of a rectangle with length 11 cm and width 5 cm.","55 cm²","32 cm²","16 cm²","110 cm²","Area = length × width = 11 × 5 = 55 cm²."],
 ["Find the perimeter of a square with side length 9 cm.","36 cm","18 cm","81 cm","27 cm","Perimeter = 4 × 9 = 36 cm."],
 ["Find the area of a triangle with base 12 cm and height 7 cm.","42 cm²","84 cm²","19 cm²","38 cm²","Area = ½ × 12 × 7 = 42 cm²."],
 ["A circle has radius 6 cm. What is its diameter?","12 cm","6 cm","18 cm","36 cm","Diameter is twice the radius."],
 ["Find the volume of a cuboid measuring 5 cm by 4 cm by 3 cm.","60 cm³","20 cm³","40 cm³","120 cm³","Volume = 5 × 4 × 3 = 60 cm³."],
 ["An exterior angle of a regular octagon is ...","45°","60°","90°","135°","Exterior angles sum to 360°; 360 ÷ 8 = 45°."],
 ["Find each interior angle of a regular hexagon.","120°","60°","108°","135°","Each interior angle = (6 − 2) × 180 ÷ 6 = 120°."],
 ["A right-angled triangle has shorter sides 5 cm and 12 cm. Find the hypotenuse.","13 cm","15 cm","17 cm","10 cm","Pythagoras: c² = 25 + 144 = 169, so c = 13 cm."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=geometry[i];add("Foundation","Geometry and measures","angles-area-volume-and-shape","Eduqas C300QS: geometry and measures","Use angle facts and calculate perimeter, area and volume.",q,a,[d1,d2,d3],why);}
const geometryHigher=[
 ["A right-angled triangle has opposite side 8 cm and hypotenuse 10 cm. Find angle θ to the nearest degree.","53°","37°","45°","60°","sin θ = 8/10, so θ = sin⁻¹(0.8) ≈ 53°."],
 ["A right-angled triangle has perpendicular sides 5 cm and 12 cm. Find the hypotenuse.","13 cm","15 cm","17 cm","10 cm","Pythagoras gives √(25 + 144) = 13 cm."],
 ["A cylinder has radius 4 cm and height 6 cm. Find its volume in terms of π.","96π cm³","48π cm³","24π cm³","192π cm³","Volume = πr²h = π × 16 × 6 = 96π cm³."],
 ["A sector has angle 60° in a circle of radius 9 cm. Find its arc length.","3π cm","6π cm","9π cm","18π cm","Arc length = 60/360 × 2π × 9 = 3π cm."],
 ["The exterior angle of a regular polygon is 18°. How many sides does it have?","20","18","15","24","Number of sides = 360 ÷ 18 = 20."],
 ["A vector is (−4, 3). What is its magnitude?","5","7","1","25","Magnitude = √(16 + 9) = 5."],
 ["A scale drawing uses 1:40. A length is 5 cm on the drawing. Find the actual length.","2 m","20 cm","40 m","200 m","5 × 40 = 200 cm = 2 m."],
 ["A cone has radius 3 cm and height 9 cm. Find its volume in terms of π.","27π cm³","81π cm³","9π cm³","54π cm³","Volume = ⅓π × 3² × 9 = 27π cm³."],
 ["A bearing is measured ...","clockwise from north","anticlockwise from east","clockwise from south","from the nearest horizontal line","Bearings are measured clockwise from north using three figures."],
 ["A tangent meets a radius at the point of contact at ...","90°","45°","60°","180°","A tangent is perpendicular to the radius at the point of contact."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=geometryHigher[i];add("Higher","Geometry and measures","trigonometry-circle-theorems-and-vectors","Eduqas C300QS: higher geometry","Apply trigonometry, circle geometry, vectors and volume formulae.",q,a,[d1,d2,d3],why);}
const statistics=[
 ["Find the mean of 5, 7, 9 and 11.","8","7","9","10","Mean = (5 + 7 + 9 + 11) ÷ 4 = 8."],
 ["Find the median of 4, 10, 3, 8 and 6.","6","4","8","10","Order the values: 3, 4, 6, 8, 10; the middle value is 6."],
 ["Find the mode of 1, 3, 3, 4, 5, 3 and 6.","3","4","5","6","The mode is the value that occurs most frequently."],
 ["Find the range of 17, 12, 25, 19 and 14.","13","11","14","25","Range = 25 − 12 = 13."],
 ["Which average is most affected by an extreme value?","mean","median","mode","range is an average","The mean uses every value, so an unusually high or low value can change it."],
 ["A scatter graph shows points close to a falling straight line. What correlation is shown?","strong negative correlation","strong positive correlation","no correlation","weak positive correlation","The points cluster closely around a downward trend."],
 ["A sample is selected by choosing every fifth person on a list. Which method is this?","systematic sampling","simple random sampling","quota sampling","stratified sampling","Systematic sampling selects participants at a fixed interval."],
 ["A value occurs 9 times out of 30. Find its relative frequency.","0.3","0.9","0.03","3","Relative frequency = 9 ÷ 30 = 0.3."],
 ["A pie chart sector represents 40% of the data. Find its angle.","144°","40°","120°","160°","40% of 360° = 144°."],
 ["What does the total frequency in a grouped table represent?","the total number of observations","the largest data value","the range","the number of classes","The total frequency is the sum of all class frequencies."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=statistics[i];add("Foundation","Statistics","averages-data-presentation-and-sampling","Eduqas C300QS: statistics","Calculate averages and interpret data, graphs and sampling.",q,a,[d1,d2,d3],why);}
const probability=[
 ["A fair six-sided die is rolled. Find the probability of rolling a 2.","1/6","1/2","1/3","2/6"],
 ["A bag contains 4 green and 6 red counters. Find P(green).","2/5","3/5","4/5","1/4"],
 ["The probability of a bus being late is 0.2. Find the probability it is not late.","0.8","0.2","1.2","0.02"],
 ["A fair coin is tossed twice. Find the probability of one head and one tail.","1/2","1/4","3/4","1/3"],
 ["A spinner has 10 equal sections, 4 are blue. Find P(blue).","2/5","4/5","1/10","3/5"],
 ["An event has probability 1. Which statement is true?","the event is certain","the event is impossible","the event is equally likely to happen or not","the event cannot happen twice"],
 ["A fair die is rolled. Find the probability of rolling a number greater than 4.","1/3","1/2","2/3","1/6"],
 ["A box contains 7 white and 3 black balls. Find P(black).","3/10","7/10","1/3","3/7"],
 ["A probability is −0.1. What does this tell you?","the probability is invalid because it is below 0","the event is impossible","the event is certain","the event has a 10% chance"],
 ["A fair coin is tossed 80 times. What is the expected number of tails?","40","20","60","80"],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3]=probability[i];add("Foundation","Probability","probability-and-relative-frequency","Eduqas C300QS: probability","Calculate simple and combined probabilities and interpret relative frequency.",q,a,[d1,d2,d3],"The correct probability is "+a+"; probabilities lie between 0 and 1 inclusive.");}
const measurement=[
 ["Convert 6200 g into kilograms.","6.2 kg","62 kg","0.62 kg","620 kg","Divide grams by 1000."],
 ["A circle has diameter 14 cm. Find its circumference in terms of π.","14π cm","7π cm","28π cm","196π cm","Circumference = π × diameter."],
 ["A parallelogram has base 9 cm and height 8 cm. Find its area.","72 cm²","36 cm²","17 cm²","144 cm²","Area = base × perpendicular height = 9 × 8."],
 ["Find the surface area of a cuboid measuring 3 cm by 4 cm by 5 cm.","94 cm²","60 cm²","47 cm²","120 cm²","Surface area = 2(12 + 15 + 20) = 94 cm²."],
 ["Convert 2.25 hours into minutes.","135 minutes","125 minutes","145 minutes","225 minutes","2.25 × 60 = 135 minutes."],
 ["Find the perimeter of a rectangle measuring 10 cm by 6 cm.","32 cm","60 cm","16 cm","26 cm","Perimeter = 2(10 + 6) = 32 cm."],
 ["A prism has cross-sectional area 8 cm² and length 7 cm. Find its volume.","56 cm³","15 cm³","28 cm³","64 cm³","Volume = cross-sectional area × length = 8 × 7 = 56 cm³."],
 ["A scale drawing uses 1:30. A length is 7 cm on the drawing. Find the actual length.","2.1 m","21 cm","210 m","3 m","7 × 30 = 210 cm = 2.1 m."],
 ["Convert 3.2 m² into cm².","32 000 cm²","320 cm²","3200 cm²","320 000 cm²","1 m² = 10 000 cm²."],
 ["A trapezium has parallel sides 5 cm and 13 cm, with height 6 cm. Find its area.","54 cm²","108 cm²","36 cm²","18 cm²","Area = ½(5 + 13) × 6 = 54 cm²."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=measurement[i];add("Foundation","Geometry and measures","measurement-units-and-area","Eduqas C300QS: measurement and mensuration","Convert units and calculate perimeter, area, surface area and volume.",q,a,[d1,d2,d3],why);}
const higherProblem=[
 ["Solve 2x² − 9x + 4 = 0.","x = 4 or x = 1/2","x = −4 or x = −1/2","x = 2 or x = 4","x = 1 or x = 8","Factorise: (2x − 1)(x − 4) = 0."],
 ["A quantity varies inversely with x. When x = 3, y = 10. Find y when x = 6.","5","20","10","15","For inverse proportion, xy is constant: 3 × 10 = 30, so y = 30 ÷ 6 = 5."],
 ["A length is 6.7 cm to 1 decimal place. What is its upper bound?","6.75 cm","6.8 cm","6.74 cm","6.65 cm","The upper bound is half the rounding interval above 6.7."],
 ["Simplify √72.","6√2","8√2","3√8","12√2","√72 = √(36 × 2) = 6√2."],
 ["Solve 2^x = 32.","x = 5","x = 4","x = 6","x = 8","32 = 2⁵, so x = 5."],
 ["A quadratic has roots −3 and 4. Which equation represents it?","x² − x − 12 = 0","x² + x − 12 = 0","x² − 7x + 12 = 0","x² + 7x + 12 = 0","(x + 3)(x − 4) = x² − x − 12."],
 ["A regular polygon has an interior angle of 160°. How many sides does it have?","18","16","20","12","Exterior angle = 20°, so sides = 360 ÷ 20 = 18."],
 ["Solve 2x + 3y = 13 and x − y = 1.","x = 4, y = 3","x = 3, y = 4","x = 5, y = 2","x = 2, y = 5","x = y + 1; substitute to get 2(y + 1) + 3y = 13, so y = 3 and x = 4."],
 ["The nth term of a sequence is 3n² − 2. Find the 3rd term.","25","21","27","19","3 × 9 − 2 = 25."],
 ["A curve is modelled by y = 2x² − 8x + 5. Find the x-coordinate of its turning point.","2","−2","4","−4","x = −b/(2a) = 8/4 = 2."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=higherProblem[i];add("Higher","Algebra","multi-step-problem-solving","Eduqas C300QS: higher problem solving","Solve multi-step problems involving bounds, surds, quadratics and proportion.",q,a,[d1,d2,d3],why);}
const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`EDUQAS-C300QS-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Maths",examBoard:"Eduqas",specificationCode:"C300QS",specificationVersion:"Eduqas GCSE Mathematics C300QS",topic:draft.topic,subtopic:draft.subtopic,tier:draft.tier,difficulty:draft.tier==="Higher"?"Challenging":"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const EDUQAS_GCSE_MATHS_C300QS_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const EDUQAS_GCSE_MATHS_C300QS_QUESTION_COUNT=EDUQAS_GCSE_MATHS_C300QS_QUESTIONS.length;
