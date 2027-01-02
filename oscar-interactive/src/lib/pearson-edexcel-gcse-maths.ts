import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Item = {
  topic: string;
  type: OriginalMockQuestion["type"];
  marks: number;
  prompt: string;
  guidance: string;
  options?: [string, string, string, string];
  correctAnswerIndex?: number;
};

const tariffs = [1,1,2,2,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6,5];

function questions(prefix: string, items: Item[]): OriginalMockQuestion[] {
  if (items.length !== 20 || items.some((item, index) => item.marks !== tariffs[index])) {
    throw new Error("Pearson Edexcel Mathematics mock question tariff mismatch: " + prefix);
  }
  return items.map((item, index) => ({
    id: prefix + "-q" + String(index + 1).padStart(2, "0"),
    title: "Question " + String(index + 1).padStart(2, "0"),
    topic: item.topic,
    type: item.type,
    marks: item.marks,
    prompt: item.prompt,
    guidance: item.guidance,
    options: item.options,
    correctAnswerIndex: item.correctAnswerIndex,
  }));
}

function paper(tier: "Foundation" | "Higher", paperNumber: 1 | 2 | 3, items: Item[]): OriginalMockBlueprint {
  const calculatorAllowed = paperNumber !== 1;
  const suffix = tier === "Foundation" ? "F" : "H";
  return {
    id: "pearson-edexcel-gcse-maths-1ma1-" + paperNumber + suffix.toLowerCase(),
    title: "Mathematics · Paper " + paperNumber + (calculatorAllowed ? " (Calculator)" : " (Non-Calculator)") + " · " + tier + " Tier",
    qualification: "GCSE",
    board: "Pearson Edexcel",
    subject: "Mathematics",
    specificationCode: "1MA1/" + paperNumber + suffix,
    specificationReferenceUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/mathematics/2015/specification-and-sample-assesment/gcse-maths-2015-specification.pdf",
    paperNumber,
    tier,
    durationMinutes: 90,
    maximumMarks: 80,
    calculatorAllowed,
    topics: ["Number", "Algebra", "Ratio, proportion and rates of change", "Geometry and measures", "Probability", "Statistics"],
    questionTypes: ["Multiple-choice", "Short-answer", "Multi-step calculations", "Problem-solving", "Mathematical reasoning"],
    questions: questions("edx-maths-" + tier.toLowerCase() + "-p" + paperNumber, items),
  };
}

const mcq = (topic: string, prompt: string, options: [string,string,string,string], correctAnswerIndex: number): Item =>
  ({topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance:"Award the mark for the single correct option."});
const short = (topic: string, marks: number, prompt: string, guidance: string): Item => ({topic,type:"short",marks,prompt,guidance});
const calc = (topic: string, marks: number, prompt: string, guidance: string): Item => ({topic,type:"calculation",marks,prompt,guidance});
const long = (topic: string, marks: number, prompt: string, guidance: string): Item => ({topic,type:"long",marks,prompt,guidance});

const f1: Item[] = [
  mcq("Number","Which of these numbers is a factor of 36?",["5","7","9","11"],2),
  short("Number",1,"Calculate 2.4 + 3.7.","6.1."),
  calc("Number",2,"Calculate three fifths of 45.","45 ÷ 5 × 3 = 27."),
  short("Ratio, proportion and rates of change",2,"Simplify the ratio 12 : 18.","Divide both parts by 6 to obtain 2 : 3."),
  calc("Number",3,"Find 20% of £45.","10% = £4.50; 20% = £9."),
  short("Algebra",3,"Solve x + 7 = 19.","Subtract 7 from both sides: x = 12."),
  calc("Geometry and measures",3,"A rectangle is 8 cm long and 5 cm wide. Calculate its perimeter.","2(8 + 5) = 26 cm."),
  short("Algebra",4,"Find the next two terms of 4, 7, 10, 13, … and describe the rule.","16 and 19; add 3 each time."),
  calc("Number",4,"Calculate 1/3 + 1/4. Give your answer as a simplified fraction.","Common denominator 12: 4/12 + 3/12 = 7/12."),
  short("Ratio, proportion and rates of change",4,"A map has scale 1 : 50 000. Two villages are 6 cm apart on the map. Find the actual distance in kilometres.","6 × 50,000 = 300,000 cm = 3 km."),
  calc("Geometry and measures",4,"A triangle has base 12 cm and perpendicular height 7 cm. Calculate its area.","Area = ½ × 12 × 7 = 42 cm²."),
  long("Statistics",5,"The numbers of books read by five students are 2, 4, 4, 5 and 10. Calculate the mean and explain why it differs from the median.","Mean = 25 ÷ 5 = 5; median = 4. The high value 10 raises the mean."),
  calc("Probability",5,"A fair six-sided dice is rolled once. Calculate the probability of rolling a factor of 6.","Factors are 1, 2, 3 and 6: probability 4/6 = 2/3."),
  long("Number",5,"A savings account contains £240 and earns simple interest at 3% per year. Calculate the interest after two years and the final balance.","Annual interest £7.20; two-year interest £14.40; final balance £254.40."),
  calc("Algebra",5,"When a = 4 and b = 3, calculate 2a² − 3b.","2 × 16 − 9 = 23."),
  long("Geometry and measures",6,"Angles on a straight line are (3x + 15)° and (2x + 10)°. Find x and both angles.","3x+15+2x+10=180; x=31; angles 108° and 72°."),
  calc("Statistics",6,"A data set has a maximum of 38 and a minimum of 12. Calculate the range and explain what it measures.","Range = 26; it is the difference between maximum and minimum."),
  long("Ratio, proportion and rates of change",6,"A recipe for 4 people uses 300 g of flour and 2 eggs. Work out the quantities needed for 10 people.","Scale factor 2.5; flour 750 g; eggs 5."),
  calc("Algebra",6,"Solve 4x − 7 = 2x + 9. Show your working.","2x=16, so x=8."),
  long("Geometry and measures",5,"A journey is 2.4 km. Convert this distance into metres and centimetres, explaining the conversions.","2,400 m and 240,000 cm; multiply km by 1,000 for metres and metres by 100 for centimetres.")
];

const f2: Item[] = [
  mcq("Geometry and measures","The angles in a triangle add up to:",["90°","180°","270°","360°"],1),
  short("Ratio, proportion and rates of change",1,"Share £42 in the ratio 2 : 4.","£14 and £28."),
  calc("Geometry and measures",2,"A circle has radius 5 cm. Calculate its circumference using π = 3.14.","2 × 3.14 × 5 = 31.4 cm."),
  short("Geometry and measures",2,"Convert 3.6 metres into centimetres.","360 cm."),
  calc("Geometry and measures",3,"A cuboid measures 4 cm by 5 cm by 8 cm. Calculate its volume.","4 × 5 × 8 = 160 cm³."),
  short("Statistics",3,"The range of a data set is 17 and its smallest value is 8. Find its largest value.","25."),
  calc("Ratio, proportion and rates of change",3,"A drink is made using 1 part concentrate to 4 parts water. How much concentrate is needed for 1.5 litres of drink?","One fifth of 1.5 litres = 0.3 litres."),
  short("Geometry and measures",4,"Two parallel lines are crossed by a transversal. One acute angle is 68°. State the size of the corresponding angle and explain why.","68°; corresponding angles are equal on parallel lines."),
  calc("Algebra",4,"Solve 5(x − 2) = 3x + 8.","5x−10=3x+8; 2x=18; x=9."),
  short("Measures",4,"A car travels 150 km in 2.5 hours. Calculate its average speed.","60 km/h."),
  calc("Geometry and measures",4,"A compound shape is made from rectangles measuring 8 cm × 4 cm and 3 cm × 2 cm. They do not overlap. Find the total area.","32 + 6 = 38 cm²."),
  long("Statistics",5,"The mean score of six tests is 14. Five scores total 66. Find the sixth score and explain your method.","Total = 6 × 14 = 84; sixth score = 84 − 66 = 18."),
  calc("Number",5,"Increase £80 by 15%.","80 × 1.15 = £92."),
  long("Geometry and measures",5,"A right-angled triangle has shorter sides 6 cm and 8 cm. Calculate the hypotenuse and explain the theorem used.","√(6²+8²)=√100=10 cm; Pythagoras' theorem."),
  calc("Probability",5,"A bag contains 3 red, 5 blue and 2 green counters. One counter is chosen at random. Find the probability it is not blue.","5/10 = 1/2."),
  long("Algebra",6,"Rearrange y = 3x + 7 to make x the subject, then calculate x when y = 31.","x=(y−7)/3; x=8."),
  calc("Geometry and measures",6,"A circle has diameter 12 cm. Calculate its area using π = 3.14.","Radius 6 cm; area = 3.14 × 36 = 113.04 cm²."),
  long("Statistics",6,"Two classes have the same median test score. Explain why comparing their ranges can still be useful.","Range compares spread; a larger range indicates more variation, though it is affected by extreme values."),
  calc("Measures",6,"A metal block has mass 540 g and volume 200 cm³. Calculate its density.","540 ÷ 200 = 2.7 g/cm³."),
  long("Algebra",5,"A phone plan costs £8 per month plus £0.05 per text. Write a formula for the cost of n texts and calculate the cost of 60 texts.","C=8+0.05n; for 60 texts C=£11.")
];

const f3: Item[] = [
  mcq("Probability","A fair coin is tossed. What is the probability of tails?",["0","1/4","1/2","1"],2),
  short("Statistics",1,"Find the median of 3, 5, 7, 9 and 12.","7."),
  calc("Number",2,"A jacket costs £60 and is reduced by 25%. Find the sale price.","25% of £60 = £15; sale price £45."),
  short("Algebra",2,"Solve 3x < 15.","x < 5."),
  calc("Probability",3,"A bag contains 4 red and 6 blue counters. Find the probability of choosing a red counter and then a blue counter without replacement.","4/10 × 6/9 = 4/15."),
  short("Statistics",3,"A frequency table has frequencies 2, 5 and 3. Find the total frequency.","10."),
  calc("Geometry and measures",3,"A prism has cross-sectional area 12 cm² and length 9 cm. Find its volume.","12 × 9 = 108 cm³."),
  short("Algebra",4,"Find the gradient of the line joining (1, 3) and (5, 11).","(11−3)/(5−1) = 2."),
  calc("Measures",4,"A cyclist travels 18 km in 45 minutes. Calculate the average speed in km/h.","45 minutes = 0.75 hours; speed = 24 km/h."),
  short("Geometry and measures",4,"Describe the single transformation that maps a shape to an identical shape turned half a revolution about the origin.","Rotation of 180° about the origin."),
  calc("Probability",4,"A survey finds that 18 out of 60 students walk to school. Estimate how many of 250 students would walk to school.","18/60 × 250 = 75."),
  long("Statistics",5,"A scatter graph shows a positive correlation between hours revised and test score. Explain what this means and why it does not prove revision is the only cause.","As revision time increases, scores tend to increase; correlation does not prove causation because other variables may affect results."),
  calc("Ratio, proportion and rates of change",5,"A scale drawing uses 1 cm to represent 2.5 m. A room is 4.8 cm long on the drawing. Find its actual length.","4.8 × 2.5 = 12 m."),
  long("Algebra",5,"The line y = 2x + 1 crosses the y-axis at 1. Find the coordinates where it crosses the x-axis and explain the method.","Set y=0: 0=2x+1, x=−0.5; coordinate (−0.5,0)."),
  calc("Geometry and measures",5,"A circle has radius 4 cm. Calculate its area and circumference using π = 3.14.","Area 50.24 cm²; circumference 25.12 cm."),
  long("Number",6,"A population of 8,000 increases by 5% and then decreases by 5%. Calculate the final population and explain why it is not 8,000.","8,000×1.05×0.95=7,980; percentage changes apply to different bases."),
  calc("Geometry and measures",6,"A cuboid measures 7 cm × 4 cm × 3 cm. Calculate its total surface area.","2(28+21+12)=122 cm²."),
  long("Statistics",6,"Compare two data sets with the same mean but different interquartile ranges. Explain what this tells you about consistency.","The same mean indicates the same average; the smaller IQR means the middle half is less spread and more consistent."),
  calc("Algebra",6,"When x = −2, calculate 3x² − 4x + 1.","3×4 + 8 + 1 = 21."),
  long("Probability",5,"A game pays £5 for a win and £0 for a loss. The probability of winning is 0.2. Calculate the expected payout per game and interpret it.","Expected payout = 5×0.2 = £1; long-run average payout per game.")
];

const h1: Item[] = [
  mcq("Number","Which is the simplest form of √72?",["6√2","8√2","3√8","12√2"],0),
  short("Number",1,"Write 0.00056 in standard form.","5.6 × 10⁻⁴."),
  calc("Algebra",2,"Expand and simplify (x + 3)(x − 5).","x² − 2x − 15."),
  short("Algebra",2,"Simplify 6a²b ÷ 3ab.","2a."),
  calc("Algebra",3,"Factorise x² + 7x + 12.","(x+3)(x+4)."),
  short("Ratio, proportion and rates of change",3,"A quantity is shared in the ratio 3 : 5. The smaller share is 24. Find the larger share.","3 parts =24, one part=8, larger share=40."),
  calc("Algebra",3,"Find the gradient of the line through (−2, 5) and (4, −7).","(−7−5)/(4−(−2)) = −12/6 = −2."),
  short("Geometry and measures",4,"A cyclic quadrilateral has one angle of 112°. Find the opposite angle and state the theorem.","68°; opposite angles in a cyclic quadrilateral sum to 180°."),
  calc("Algebra",4,"Solve simultaneously: 2x + y = 11 and x − y = 1.","Add equations: 3x=12, x=4, y=3."),
  short("Number",4,"A length is given as 8.4 cm to the nearest 0.1 cm. Write the error interval.","8.35 ≤ length < 8.45 cm."),
  calc("Statistics",4,"The lower quartile is 18 and the upper quartile is 43. Find the interquartile range.","43 − 18 = 25."),
  long("Geometry and measures",5,"A right-angled triangle has shorter sides 7 cm and 24 cm. Find the hypotenuse, then write the exact values of sin θ, cos θ and tan θ where θ is opposite the 7 cm side.","Hypotenuse 25 cm by Pythagoras; sin θ=7/25, cos θ=24/25, tan θ=7/24."),
  calc("Probability",5,"Events A and B are independent. P(A)=0.4 and P(B)=0.7. Find P(A and B) and P(A or B).","Intersection 0.28; union 0.4+0.7−0.28=0.82."),
  long("Algebra",5,"A quadratic sequence begins 5, 12, 23, 38. Find an expression for the nth term.","Second difference 4, so coefficient of n² is 2; expression 2n²+n+2."),
  calc("Geometry and measures",5,"A vector a=(3,−2) and b=(−1,4). Find 2a−b.","2a=(6,−4); subtract b gives (7,−8)."),
  long("Algebra",6,"Prove that the sum of three consecutive integers is divisible by 3.","Let integers be n−1,n,n+1; sum=3n, divisible by 3."),
  calc("Measures",6,"A car accelerates uniformly from 8 m/s to 20 m/s in 4 seconds. Calculate its acceleration.","(20−8)/4 = 3 m/s²."),
  long("Geometry and measures",6,"Describe the effect of a reflection in y=x on the coordinates of a point (a,b). Apply it to (−3,5).","Coordinates swap: (a,b) maps to (b,a); image is (5,−3)."),
  calc("Algebra",6,"Given f(x)=2x−3 and g(x)=x², calculate gf(2).","f(2)=1; g(1)=1."),
  long("Algebra",5,"Use the iteration xₙ₊₁=(xₙ+6)/2 starting with x₀=2. Calculate x₁ and x₂, then describe what happens to the values.","x₁=4 and x₂=5; the values move towards the fixed point 6.")
];

const h2: Item[] = [
  mcq("Geometry and measures","For a right-angled triangle, which ratio is opposite ÷ hypotenuse?",["sin","cos","tan","Pythagoras"],0),
  short("Algebra",1,"Simplify 2⁵ × 2³.","2⁸."),
  calc("Algebra",2,"Solve 3x + 2y = 13 and x − y = 1.","x=3, y=2."),
  short("Geometry and measures",2,"A tangent touches a circle at T. State the angle between the tangent and radius OT.","90°."),
  calc("Geometry and measures",3,"A sphere has radius 3 cm. Calculate its volume using π = 3.14.","(4/3)π(27)=113.04 cm³."),
  short("Geometry and measures",3,"Two similar shapes have corresponding lengths in ratio 2 : 5. State the area scale factor.","4 : 25."),
  calc("Geometry and measures",3,"In a right-angled triangle, the hypotenuse is 13 cm and one shorter side is 5 cm. Find the other side.","√(169−25)=12 cm."),
  short("Geometry and measures",4,"A vector AB is (4,−3). State the vector BA.","(−4,3)."),
  calc("Algebra",4,"Solve x² − 5x + 6 = 0.","(x−2)(x−3)=0; x=2 or 3."),
  short("Number",4,"A number x is rounded to 2 significant figures as 4.7. Write the error interval.","4.65 ≤ x < 4.75."),
  calc("Geometry and measures",4,"A cone has radius 3 cm and height 8 cm. Calculate its volume using π = 3.14.","⅓×3.14×9×8 = 75.36 cm³."),
  long("Algebra",5,"Prove that the product of two consecutive even integers is divisible by 4.","Let integers be 2n and 2n+2; product=4n(n+1), divisible by 4."),
  calc("Statistics",5,"A histogram class has frequency density 3.5 and class width 8. Find its frequency.","3.5 × 8 = 28."),
  long("Probability",5,"A bag contains 4 red and 6 blue counters. Two are drawn without replacement. Find the probability both are red and explain the calculation.","4/10 × 3/9 = 2/15."),
  calc("Number",5,"A value decreases by 12% each year. Find the multiplier and the value after two years if it starts at 500.","Multiplier 0.88; 500×0.88² = 387.2."),
  long("Algebra",6,"Show that (n+1)² − n² is always odd for integer n.","Difference = 2n+1, which is odd for integer n."),
  calc("Geometry and measures",6,"Find the equation of the circle with centre (2,−1) and radius 5.","(x−2)²+(y+1)²=25."),
  long("Geometry and measures",6,"Vectors OA=a and OB=b. M is the midpoint of AB. Express OM in terms of a and b and justify.","OM=(a+b)/2 by the midpoint position vector result."),
  calc("Geometry and measures",6,"In a triangle, sides a=7, b=9 and included angle C=60°. Calculate side c using the cosine rule.","c²=49+81−2×7×9×0.5=67; c≈8.19."),
  long("Algebra",5,"The function f(x)=3x+4. Find f⁻¹(x) and state how you obtained it.","Write y=3x+4, swap x and y, rearrange: f⁻¹(x)=(x−4)/3.")
];

const h3: Item[] = [
  mcq("Probability","If P(A)=0.3, what is P(not A)?",["0.3","0.6","0.7","1.3"],2),
  short("Number",1,"Simplify √50.","5√2."),
  calc("Algebra",2,"Solve 4 − 3x ≥ 16.","−3x≥12, so x≤−4."),
  short("Statistics",2,"The lower quartile is 12 and the upper quartile is 31. Find the interquartile range.","19."),
  calc("Geometry and measures",3,"In a right-angled triangle, the opposite side is 9 cm and the adjacent side is 12 cm. Find tan θ.","9/12 = 3/4."),
  short("Algebra",3,"Find the nth term of the linear sequence 7, 11, 15, 19.","4n + 3."),
  calc("Geometry and measures",3,"A radius meets a tangent at point T. The radius is 6 cm and the tangent segment is 8 cm. Find the distance from the centre to the tangent endpoint.","√(6²+8²)=10 cm."),
  short("Ratio, proportion and rates of change",4,"A value is inversely proportional to x. When x=3, the value is 20. Find the value when x=12.","k=60; value=5."),
  calc("Geometry and measures",4,"A vector a=(2,5) and b=(−3,1). Calculate 3a+2b.","(6,15)+(−6,2)=(0,17)."),
  short("Number",4,"Write 7.2 × 10⁵ as an ordinary number.","720,000."),
  calc("Probability",4,"A spinner has probability 0.4 of landing on red. It is spun 150 times. Estimate the number of reds.","0.4×150=60."),
  long("Algebra",5,"Prove that the sum of four consecutive integers is always even.","Let n,n+1,n+2,n+3; sum=4n+6=2(2n+3), even."),
  calc("Algebra",5,"Use the iteration xₙ₊₁=√(12+xₙ) with x₀=3 to calculate x₂ to 3 decimal places.","x₁=√15≈3.873; x₂=√(15.873)≈3.984."),
  long("Algebra",5,"The curve y=x²−4x+1. Find its turning point by completing the square.","(x−2)²−3; turning point (2,−3)."),
  calc("Geometry and measures",5,"A sector has radius 6 cm and angle 80°. Calculate its arc length using π = 3.14.","(80/360)×2×3.14×6 ≈ 8.38 cm."),
  long("Geometry and measures",6,"A triangle has sides 8 cm and 11 cm with included angle 42°. Calculate its area.","½×8×11×sin42° ≈ 29.45 cm²."),
  calc("Algebra",6,"Solve 2x² − 5x − 3 = 0.","(2x+1)(x−3)=0; x=3 or −0.5."),
  long("Geometry and measures",6,"Describe a sequence of transformations that maps a shape through a rotation followed by an enlargement. Explain what information is needed to define each transformation.","Rotation requires centre and angle; enlargement requires centre and scale factor; order matters."),
  calc("Statistics",6,"A histogram has a class interval 20≤x<30 with frequency 45. Find its frequency density.","45 ÷ 10 = 4.5."),
  long("Probability",5,"A test has sensitivity and specificity represented in a two-way table. Explain how conditional probability differs from the probability of both events occurring.","Conditional probability restricts the sample space to the condition; joint probability is the intersection of both events.")
];

export const PEARSON_EDX_GCSE_MATHS_FULL_MOCKS: OriginalMockBlueprint[] = [
  paper("Foundation",1,f1), paper("Foundation",2,f2), paper("Foundation",3,f3),
  paper("Higher",1,h1), paper("Higher",2,h2), paper("Higher",3,h3),
];
