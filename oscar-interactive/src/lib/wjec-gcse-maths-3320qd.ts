import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Tier="Foundation"|"Higher";
type Draft={tier:Tier;topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(tier:Tier,topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({tier,topic,subtopic,reference,objective,question,answer,distractors,explanation});

const number=[
 ["Calculate 18% of 250.","45","40","50","55","0.18 × 250 = 45."],
 ["Write 0.00072 in standard form.","7.2 × 10⁻⁴","7.2 × 10⁴","72 × 10⁻⁴","0.72 × 10⁻³","Standard form is a number from 1 to 10 multiplied by a power of 10."],
 ["Simplify the fraction 42/56.","3/4","2/3","4/5","7/8","Divide numerator and denominator by their highest common factor, 14."],
 ["Find the highest common factor of 36 and 60.","12","6","18","24","The common factors include 1, 2, 3, 4, 6 and 12; the highest is 12."],
 ["Find the lowest common multiple of 8 and 12.","24","12","36","48","The first positive multiple common to both 8 and 12 is 24."],
 ["Evaluate 3² + 4².","25","49","14","35","3² + 4² = 9 + 16 = 25."],
 ["Round 0.07846 to 2 significant figures.","0.078","0.079","0.07","0.0785","The first two significant figures are 7 and 8; the next digit is 4, so the 8 stays unchanged."],
 ["A £80 jacket is reduced by 15%. Find the sale price.","£68","£65","£72","£75","15% of £80 is £12, so the sale price is £80 − £12 = £68."],
 ["Convert 3.6 km into metres.","3600 m","360 m","36 000 m","0.36 m","1 km = 1000 m, so 3.6 km = 3600 m."],
 ["Evaluate 5/6 − 1/4.","7/12","4/10","2/3","1/2","Use a common denominator of 12: 10/12 − 3/12 = 7/12."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=number[i];add("Foundation","Number","number-calculations-and-representation","WJEC 3320QD: number","Use number operations, fractions, percentages, powers and standard form.",q,a,[d1,d2,d3],why);}

const ratio=[
 ["Simplify the ratio 24:36.","2:3","3:2","4:5","6:9","Divide both parts by their highest common factor, 12."],
 ["A recipe uses 300 g of flour for 12 cakes. How much flour is needed for 20 cakes?","500 g","450 g","600 g","720 g","Flour per cake = 300 ÷ 12 = 25 g; 20 cakes need 500 g."],
 ["A map scale is 1:50 000. What real distance does 4 cm represent?","2 km","200 m","20 km","500 m","4 × 50 000 = 200 000 cm = 2 km."],
 ["A car travels 150 km in 2.5 hours. Find its average speed.","60 km/h","50 km/h","75 km/h","375 km/h","Average speed = distance ÷ time = 150 ÷ 2.5 = 60 km/h."],
 ["Share £84 in the ratio 3:4.","£36 and £48","£42 and £42","£28 and £56","£32 and £52","There are 7 parts; each part is £84 ÷ 7 = £12."],
 ["A quantity is directly proportional to 5 and equals 35 when the multiplier is 5. Find the constant of proportionality.","7","5","30","175","If y = kx, then k = 35 ÷ 5 = 7."],
 ["Convert 2.4 litres into millilitres.","2400 ml","240 ml","24 000 ml","0.24 ml","1 litre = 1000 ml, so 2.4 litres = 2400 ml."],
 ["A price rises from £40 to £46. Find the percentage increase.","15%","6%","12%","20%","The increase is £6; 6 ÷ 40 × 100 = 15%."],
 ["A 5 kg bag costs £7.50. Find the cost per kilogram.","£1.50","£2.50","£0.75","£3.75","£7.50 ÷ 5 = £1.50 per kilogram."],
 ["A cyclist travels 18 km in 45 minutes. Find the average speed in km/h.","24 km/h","18 km/h","30 km/h","40 km/h","45 minutes = 0.75 hours; 18 ÷ 0.75 = 24 km/h."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=ratio[i];add("Foundation","Ratio and proportion","ratio-rates-and-proportion","WJEC 3320QD: ratio, proportion and rates","Solve problems involving ratio, scale, rates and direct proportion.",q,a,[d1,d2,d3],why);}

const algebra=[
 ["Simplify 5x + 3x − 2x.","6x","10x","8x","6x²","Collect like terms: (5 + 3 − 2)x = 6x."],
 ["Expand 4(x + 3).","4x + 12","4x + 3","x + 12","7x","Multiply each term inside the bracket by 4."],
 ["Solve 3x + 7 = 25.","x = 6","x = 8","x = 4","x = 10","Subtract 7 to get 3x = 18, then divide by 3."],
 ["Factorise 6x + 18.","6(x + 3)","3(2x + 18)","6(x + 18)","x(6 + 18)","The highest common factor of both terms is 6."],
 ["Find the next term in the sequence 4, 7, 10, 13, ...","16","15","17","19","The sequence increases by 3 each time."],
 ["Solve 2(x − 4) = 10.","x = 9","x = 7","x = 5","x = 12","Divide by 2 to get x − 4 = 5, so x = 9."],
 ["If y = 3x − 2, find y when x = 5.","13","15","10","17","Substitute x = 5: y = 3(5) − 2 = 13."],
 ["Solve the inequality x + 4 < 11.","x < 7","x > 7","x < 15","x > 15","Subtract 4 from both sides to obtain x < 7."],
 ["Find the gradient of the line through (0, 2) and (4, 10).","2","3","4","8","Gradient = change in y ÷ change in x = (10 − 2) ÷ 4 = 2."],
 ["A straight line has equation y = 2x + 5. What is its y-intercept?","5","2","−5","−2","In y = mx + c, the y-intercept is c, which is 5."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=algebra[i];add("Foundation","Algebra","expressions-equations-and-sequences","WJEC 3320QD: algebra","Manipulate expressions, solve linear equations and interpret sequences and graphs.",q,a,[d1,d2,d3],why);}

const algebraHigher=[
 ["Solve x² − 5x + 6 = 0.","x = 2 or x = 3","x = −2 or x = −3","x = 1 or x = 6","x = −1 or x = −6","Factorise: (x − 2)(x − 3) = 0."],
 ["Rearrange v = u + at to make t the subject.","t = (v − u)/a","t = (v + u)/a","t = a(v − u)","t = (u − v)/a","Subtract u, then divide both sides by a."],
 ["Solve simultaneously: x + y = 11 and x − y = 3.","x = 7, y = 4","x = 4, y = 7","x = 8, y = 3","x = 6, y = 5","Add the equations to get 2x = 14, so x = 7 and y = 4."],
 ["Find the nth term of 5, 8, 11, 14, ...","3n + 2","3n + 5","5n + 3","n + 4","The common difference is 3; when n = 1, 3n + 2 = 5."],
 ["Solve 2x² − 8 = 0.","x = 2 or x = −2","x = 4 or x = −4","x = 2 only","x = −2 only","2x² = 8, so x² = 4 and x = ±2."],
 ["Simplify (3x²)(4x³).","12x⁵","7x⁵","12x⁶","12x","Multiply coefficients and add powers of x."],
 ["Solve 3/(x − 1) = 1.","x = 4","x = 2","x = 3","x = 1","Multiply both sides by x − 1: 3 = x − 1, so x = 4."],
 ["The function f(x) = x² + 1. Find f(−3).","10","−8","8","−10","f(−3) = (−3)² + 1 = 10."],
 ["Find the roots of x² + 2x − 8 = 0.","x = 2 or x = −4","x = −2 or x = 4","x = 4 or x = 8","x = −1 or x = 8","Factorise: (x + 4)(x − 2) = 0."],
 ["A quadratic graph has equation y = x² − 4x + 1. Find the x-coordinate of its turning point.","2","−2","4","−4","For y = ax² + bx + c, the turning point x-coordinate is −b/(2a) = 4/2 = 2."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=algebraHigher[i];add("Higher","Algebra","quadratics-simultaneous-equations-and-functions","WJEC 3320QD: higher algebra","Solve more complex algebraic equations and interpret functions and quadratics.",q,a,[d1,d2,d3],why);}

const geometry=[
 ["Two angles on a straight line are 128° and x°. Find x.","52°","62°","128°","232°","Angles on a straight line add to 180°; x = 180 − 128 = 52°."],
 ["The angles in a triangle are 45°, 65° and x°. Find x.","70°","60°","80°","90°","Angles in a triangle add to 180°; x = 70°."],
 ["Find the area of a rectangle with length 9 cm and width 4 cm.","36 cm²","26 cm²","13 cm²","72 cm²","Area = length × width = 9 × 4 = 36 cm²."],
 ["Find the perimeter of a square with side length 7 cm.","28 cm","14 cm","49 cm","21 cm","Perimeter = 4 × side length = 28 cm."],
 ["Find the area of a triangle with base 10 cm and height 6 cm.","30 cm²","60 cm²","16 cm²","36 cm²","Area = ½ × base × height = ½ × 10 × 6 = 30 cm²."],
 ["A circle has radius 5 cm. What is its diameter?","10 cm","5 cm","15 cm","25 cm","Diameter is twice the radius."],
 ["Find the volume of a cuboid measuring 4 cm by 3 cm by 5 cm.","60 cm³","12 cm³","30 cm³","120 cm³","Volume = length × width × height = 4 × 3 × 5 = 60 cm³."],
 ["An exterior angle of a regular hexagon is ...","60°","120°","90°","45°","Exterior angles of a polygon sum to 360°; 360 ÷ 6 = 60°."],
 ["Find the size of each interior angle of a regular pentagon.","108°","72°","120°","144°","Each interior angle = (5 − 2) × 180 ÷ 5 = 108°."],
 ["A right-angled triangle has shorter sides 6 cm and 8 cm. Find the hypotenuse.","10 cm","12 cm","14 cm","7 cm","Pythagoras: c² = 6² + 8² = 100, so c = 10 cm."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=geometry[i];add("Foundation","Geometry and measures","angles-area-volume-and-shape","WJEC 3320QD: geometry and measures","Use angle facts and calculate perimeter, area and volume.",q,a,[d1,d2,d3],why);}

const geometryHigher=[
 ["A right-angled triangle has opposite side 7 cm and hypotenuse 10 cm. Find angle θ to the nearest degree.","44°","35°","46°","70°","sin θ = 7/10, so θ = sin⁻¹(0.7) ≈ 44°."],
 ["A right-angled triangle has perpendicular sides 9 cm and 12 cm. Find the hypotenuse.","15 cm","18 cm","21 cm","13 cm","Pythagoras: c² = 9² + 12² = 225, so c = 15 cm."],
 ["A cylinder has radius 3 cm and height 10 cm. Find its volume in terms of π.","90π cm³","30π cm³","60π cm³","300π cm³","Volume = πr²h = π × 3² × 10 = 90π cm³."],
 ["A sector has angle 90° in a circle of radius 8 cm. Find its arc length.","4π cm","8π cm","2π cm","16π cm","Arc length = 90/360 × 2π × 8 = 4π cm."],
 ["The exterior angle of a regular polygon is 24°. How many sides does it have?","15","12","18","24","Number of sides = 360 ÷ 24 = 15."],
 ["A vector is (3, −2). What is its magnitude?","√13","5","1","13","Magnitude = √(3² + (−2)²) = √13."],
 ["A scale drawing uses 1:25. A length is 8 cm on the drawing. Find the actual length.","2 m","20 cm","25 m","200 m","8 × 25 = 200 cm = 2 m."],
 ["A cone has radius 3 cm and height 4 cm. Find its volume in terms of π.","12π cm³","36π cm³","9π cm³","4π cm³","Volume = ⅓πr²h = ⅓ × π × 9 × 4 = 12π cm³."],
 ["A bearing is measured ...","clockwise from north","anticlockwise from east","clockwise from south","from the nearest horizontal line","Bearings are measured clockwise from north and written using three figures."],
 ["A tangent meets a radius at the point of contact at ...","90°","45°","60°","180°","A tangent to a circle is perpendicular to the radius at the point of contact."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=geometryHigher[i];add("Higher","Geometry and measures","trigonometry-circle-theorems-and-vectors","WJEC 3320QD: higher geometry","Apply trigonometry, circle geometry, vectors and volume formulae.",q,a,[d1,d2,d3],why);}

const statistics=[
 ["Find the mean of 4, 6, 8 and 10.","7","6","8","9","Mean = (4 + 6 + 8 + 10) ÷ 4 = 7."],
 ["Find the median of 3, 9, 2, 7 and 5.","5","3","7","9","Order the values: 2, 3, 5, 7, 9; the middle value is 5."],
 ["Find the mode of 2, 4, 4, 5, 6, 4 and 7.","4","5","6","7","The mode is the value that occurs most frequently."],
 ["Find the range of 12, 18, 9, 21 and 15.","12","9","15","21","Range = maximum − minimum = 21 − 9 = 12."],
 ["Which average is most affected by an extreme value?","mean","median","mode","range is an average","The mean uses every value, so an unusually high or low value can change it substantially."],
 ["A scatter graph shows points close to a rising straight line. What correlation is shown?","strong positive correlation","strong negative correlation","no correlation","weak negative correlation","The points cluster closely around an upward trend, indicating strong positive correlation."],
 ["A sample is selected by choosing every tenth person on a list. Which method is this?","systematic sampling","simple random sampling","quota sampling","stratified sampling","Systematic sampling selects participants at a fixed interval from an ordered list."],
 ["A frequency table shows a value occurs 7 times out of 20. What is its relative frequency?","0.35","0.7","0.07","2.85","Relative frequency = frequency ÷ total = 7 ÷ 20 = 0.35."],
 ["A pie chart sector represents 25% of the data. Find its angle.","90°","45°","120°","180°","The sector angle is 25% of 360°, which is 90°."],
 ["A grouped frequency table gives class frequencies. What does the total frequency represent?","the total number of data values","the largest data value","the range of the data","the number of classes","The total frequency is the sum of all class frequencies and gives the number of observations."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=statistics[i];add("Foundation","Statistics","averages-data-presentation-and-sampling","WJEC 3320QD: statistics","Calculate averages and interpret data, graphs and sampling.",q,a,[d1,d2,d3],why);}

const probability=[
 ["A fair six-sided die is rolled. Find the probability of rolling a 5.","1/6","1/5","1/2","5/6"],
 ["A bag contains 3 red and 5 blue counters. Find the probability of selecting a red counter.","3/8","5/8","3/5","1/3"],
 ["The probability of rain is 0.3. Find the probability that it does not rain.","0.7","0.3","1.3","0.03"],
 ["A fair coin is tossed twice. Find the probability of two heads.","1/4","1/2","1/3","3/4"],
 ["A spinner has 8 equal sections, 3 are green. Find P(green).","3/8","5/8","3/5","1/8"],
 ["An event has probability 0. Which statement is true?","the event is impossible","the event is certain","the event is equally likely to occur or not","the event must occur twice"],
 ["A fair die is rolled. Find the probability of an even number.","1/2","1/3","2/3","1/6"],
 ["A bag has 4 yellow and 6 black counters. One counter is chosen. Find P(black).","3/5","2/5","1/6","4/6"],
 ["A probability is 1.2. What does this tell you?","the probability is invalid because it is greater than 1","the event is certain","the event is impossible","the event has a 12% chance"],
 ["A fair coin is tossed 100 times. What is the expected number of heads?","50","25","75","100"],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3]=probability[i];add("Foundation","Probability","probability-and-relative-frequency","WJEC 3320QD: probability","Calculate simple and combined probabilities and interpret relative frequency.",q,a,[d1,d2,d3],`The correct probability is ${a}; probabilities lie between 0 and 1 inclusive.`);}

const higherProblem=[
 ["Solve 2x² − 7x + 3 = 0.","x = 3 or x = 1/2","x = −3 or x = −1/2","x = 1 or x = 3","x = 7 or x = 3","Factorise: (2x − 1)(x − 3) = 0."],
 ["A quantity varies inversely with x. When x = 4, y = 6. Find y when x = 8.","3","12","6","24","For inverse proportion, xy is constant: 4 × 6 = 24, so y = 24 ÷ 8 = 3."],
 ["A length is 8.4 cm to 1 decimal place. What is its upper bound?","8.45 cm","8.5 cm","8.44 cm","8.35 cm","The upper bound is half a unit of the rounding interval above 8.4."],
 ["Simplify √50.","5√2","25√2","10√5","2√5","√50 = √(25 × 2) = 5√2."],
 ["Solve 5^(x) = 125.","x = 3","x = 2","x = 4","x = 5","125 = 5³, so x = 3."],
 ["A quadratic has roots −2 and 5. Which equation could represent it?","x² − 3x − 10 = 0","x² + 3x − 10 = 0","x² − 7x + 10 = 0","x² + 7x + 10 = 0","(x + 2)(x − 5) = x² − 3x − 10."],
 ["A regular polygon has an interior angle of 150°. How many sides does it have?","12","10","15","18","Exterior angle = 180 − 150 = 30°, so sides = 360 ÷ 30 = 12."],
 ["Solve 3x + 2y = 16 and x − y = 2.","x = 4, y = 2","x = 2, y = 4","x = 6, y = 1","x = 3, y = 5","From x − y = 2, x = y + 2; substitute to get 3(y + 2) + 2y = 16, so y = 2 and x = 4."],
 ["The nth term of a sequence is 2n² + 1. Find the 4th term.","33","17","25","49","Substitute n = 4: 2 × 16 + 1 = 33."],
 ["A curve is modelled by y = 3x² − 12x + 7. Find the x-coordinate of its turning point.","2","−2","4","−4","The turning point x-coordinate is −b/(2a) = 12/6 = 2."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=higherProblem[i];add("Higher","Algebra","multi-step-problem-solving","WJEC 3320QD: higher problem solving","Solve multi-step problems involving bounds, surds, quadratics and proportion.",q,a,[d1,d2,d3],why);}

const measurement=[
 ["Convert 4500 g into kilograms.","4.5 kg","45 kg","0.45 kg","450 kg","Divide grams by 1000 to convert to kilograms."],
 ["A circle has diameter 10 cm. Find its circumference in terms of π.","10π cm","5π cm","20π cm","100π cm","Circumference = π × diameter = 10π cm."],
 ["A parallelogram has base 12 cm and perpendicular height 5 cm. Find its area.","60 cm²","34 cm²","120 cm²","17 cm²","Area = base × perpendicular height = 12 × 5 = 60 cm²."],
 ["Find the surface area of a cuboid measuring 2 cm by 3 cm by 4 cm.","52 cm²","24 cm²","48 cm²","36 cm²","Surface area = 2(lw + lh + wh) = 2(6 + 8 + 12) = 52 cm²."],
 ["Convert 1.75 hours into minutes.","105 minutes","75 minutes","115 minutes","175 minutes","1.75 × 60 = 105 minutes."],
 ["Find the perimeter of a rectangle measuring 8 cm by 3 cm.","22 cm","24 cm","11 cm","48 cm","Perimeter = 2(8 + 3) = 22 cm."],
 ["A triangular prism has triangular cross-sectional area 6 cm² and length 10 cm. Find its volume.","60 cm³","16 cm³","30 cm³","120 cm³","Volume = cross-sectional area × length = 6 × 10 = 60 cm³."],
 ["A scale drawing uses 1:20. A length is 6 cm on the drawing. Find the actual length.","1.2 m","120 m","12 cm","3 m","6 × 20 = 120 cm = 1.2 m."],
 ["Convert 2.5 m² into cm².","25 000 cm²","250 cm²","2500 cm²","250 000 cm²","1 m² = 10 000 cm², so 2.5 m² = 25 000 cm²."],
 ["A trapezium has parallel sides 6 cm and 10 cm, with height 4 cm. Find its area.","32 cm²","64 cm²","40 cm²","16 cm²","Area = ½(a + b)h = ½(6 + 10) × 4 = 32 cm²."],
] as const;
for(let i=0;i<10;i++){const [q,a,d1,d2,d3,why]=measurement[i];add("Foundation","Geometry and measures","measurement-units-and-area","WJEC 3320QD: measurement and mensuration","Convert units and calculate perimeter, area, surface area and volume.",q,a,[d1,d2,d3],why);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`WJEC-3320QD-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"Maths",examBoard:"WJEC",specificationCode:"3320QD",specificationVersion:"WJEC GCSE Mathematics and Numeracy Double Award 3320QD",topic:draft.topic,subtopic:draft.subtopic,tier:draft.tier,difficulty:draft.tier==="Higher"?"Challenging":"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const WJEC_GCSE_MATHS_3320QD_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const WJEC_GCSE_MATHS_3320QD_QUESTION_COUNT=WJEC_GCSE_MATHS_3320QD_QUESTIONS.length;
