import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Item = Omit<OriginalMockQuestion,"id"|"title">;
const tariffs=[1,1,2,2,3,3,3,4,4,4,4,4,4,4,4,4,4,4,6,6,7,7,5,5,5];
const topics=["Number","Algebra","Ratio, proportion and rates of change","Geometry and measures","Probability","Statistics"];
function makeQuestions(prefix:string,items:Item[]):OriginalMockQuestion[]{
 if(items.length!==25||items.some((item,index)=>item.marks!==tariffs[index]))throw new Error("OCR GCSE Mathematics question tariff mismatch: "+prefix);
 return items.map((item,index)=>({...item,id:prefix+"-q"+String(index+1).padStart(2,"0"),title:"Question "+String(index+1).padStart(2,"0")}));
}
function paper(tier:"Foundation"|"Higher",paperNumber:1|2|3,items:Item[]):OriginalMockBlueprint{
 const code=tier==="Foundation"?paperNumber:paperNumber+3;
 const calculatorAllowed=paperNumber!==2;
 return {
  id:"ocr-gcse-maths-j560-"+code,
  title:"Mathematics · Paper "+paperNumber+" · "+tier+" Tier · "+(calculatorAllowed?"Calculator":"Non-Calculator"),
  qualification:"GCSE",board:"OCR",subject:"Mathematics",specificationCode:"J560/0"+code,
  specificationReferenceUrl:"https://www.ocr.org.uk/qualifications/gcse/mathematics-j560-from-2015/specification-at-a-glance/",
  paperNumber,tier,durationMinutes:90,maximumMarks:100,calculatorAllowed,
  topics,questionTypes:["Short-answer","Multi-step calculations","Problem-solving","Mathematical reasoning"],
  questions:makeQuestions("ocr-maths-"+tier.toLowerCase()+"-p"+paperNumber,items),
 };
}
const s=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"short",marks,prompt,guidance});
const c=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"calculation",marks,prompt,guidance});
const l=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"long",marks,prompt,guidance});

const f1:Item[]=[
s("Number",1,"Write 4,706 in words.","Four thousand seven hundred and six."),
c("Number",1,"Calculate 38 + 47.","85."),
s("Number",2,"Write 0.65 as a fraction in its simplest form.","65/100 = 13/20."),
c("Ratio, proportion and rates of change",2,"Share £42 in the ratio 2 : 4.","Total parts 6; each part £7; shares £14 and £28."),
s("Algebra",3,"Simplify 5a + 3b − 2a + 4b.","3a + 7b."),
c("Number",3,"Calculate 15% of £80.","0.15 × 80 = £12."),
l("Geometry and measures",3,"A rectangle has length 9 cm and width 4 cm. Calculate its area and perimeter.","Area 36 cm²; perimeter 26 cm."),
c("Algebra",4,"Solve 3x + 8 = 29.","3x=21, so x=7."),
s("Geometry and measures",4,"A triangle has angles 48° and 67°. Calculate the third angle.","180−48−67=65°."),
c("Ratio, proportion and rates of change",4,"A recipe for 6 people uses 450 g of rice. Calculate the amount needed for 10 people.","450÷6×10=750 g."),
l("Statistics",4,"Find the mean of 5, 7, 8, 10 and 15.","45÷5=9."),
c("Number",4,"A coat costs £64 and is reduced by 25%. Calculate the sale price.","25% of £64=£16; sale price £48."),
s("Algebra",4,"Find the next two terms in the sequence 7, 11, 15, 19, … and state the rule.","23, 27; add 4 each time."),
c("Geometry and measures",4,"A cuboid measures 5 cm by 3 cm by 8 cm. Calculate its volume.","5×3×8=120 cm³."),
l("Probability",4,"A fair six-sided dice is rolled. Find the probability of obtaining a factor of 6.","Factors 1,2,3,6; probability 4/6=2/3."),
c("Number",4,"Calculate 3/4 + 2/5. Give your answer as a simplified fraction.","15/20+8/20=23/20."),
s("Ratio, proportion and rates of change",4,"A map scale is 1 : 25,000. Two places are 8 cm apart on the map. Find the actual distance in kilometres.","8×25,000=200,000 cm=2 km."),
l("Algebra",4,"A number is multiplied by 4 and then 7 is subtracted. The result is 29. Form and solve an equation to find the number.","4x−7=29; 4x=36; x=9."),
c("Statistics",6,"The table shows the number of books read: 0 books: 3 students; 1 book: 5 students; 2 books: 4 students. Calculate the mean number of books read.","Total books 0×3+1×5+2×4=13; total students 12; mean=13/12≈1.08."),
l("Geometry and measures",6,"A rectangular garden is 12 m long and 7 m wide. A path 1 m wide runs around the outside. Calculate the area of the path.","Outer dimensions 14 m by 9 m; outer area 126 m²; garden 84 m²; path area 42 m²."),
l("Ratio, proportion and rates of change",7,"A car travels 156 km in 2 hours 24 minutes. Calculate its average speed in km/h. Show how you convert the time.","2 h 24 min=2.4 h; speed=156÷2.4=65 km/h."),
l("Algebra",7,"A taxi charges a fixed £3.50 plus £1.80 per mile. Write a formula for a journey of m miles and calculate the cost of a 12-mile journey.","C=3.50+1.80m; C=£25.10."),
c("Geometry and measures",5,"A circle has radius 4 cm. Calculate its circumference using π=3.142.","2×3.142×4=25.136 cm."),
c("Number",5,"A value of £240 is increased by 10% and then decreased by 10%. Calculate the final value.","240×1.1×0.9=£237.60."),
l("Statistics",5,"Explain why the median may be a better average than the mean when a data set contains one very large value.","The median is less affected by extreme values and may better represent a typical observation."),
];

const f2:Item[]=[
s("Number",1,"Write 0.4 as a percentage.","40%."),
c("Number",1,"Calculate 9 × 7 − 8.","55."),
s("Algebra",2,"Simplify 4x + 7 − x + 2.","3x+9."),
c("Geometry and measures",2,"Convert 2.35 metres into centimetres.","235 cm."),
s("Ratio, proportion and rates of change",3,"A drink is made using concentrate and water in the ratio 1:5. What fraction of the drink is concentrate?","1/6."),
c("Number",3,"Calculate 2.7 × 0.4.","1.08."),
l("Geometry and measures",3,"A rectangle has perimeter 34 cm and length 10 cm. Find its width.","2(10+w)=34; w=7 cm."),
c("Algebra",4,"Solve 5x−6=2x+12.","3x=18; x=6."),
s("Statistics",4,"Find the range of 12, 17, 8, 24, 19 and 11.","24−8=16."),
c("Number",4,"Calculate 5/6 − 1/4. Give your answer as a simplified fraction.","10/12−3/12=7/12."),
l("Geometry and measures",4,"A right-angled triangle has shorter sides 6 cm and 8 cm. Calculate the hypotenuse.","√(36+64)=10 cm."),
c("Ratio, proportion and rates of change",4,"A shop reduces a £90 item by 30%. Calculate the new price.","£90×0.70=£63."),
s("Algebra",4,"Expand 3(2x−5).","6x−15."),
c("Geometry and measures",4,"A cuboid has volume 180 cm³. Its base measures 6 cm by 5 cm. Find its height.","180÷30=6 cm."),
l("Probability",4,"A bag contains 5 red, 3 blue and 2 green counters. Find the probability of not choosing a red counter.","5/10=1/2."),
c("Number",4,"Round 0.006784 to 2 significant figures.","0.0068."),
s("Algebra",4,"The nth term of a sequence is 3n+2. Find the 10th term.","3×10+2=32."),
l("Statistics",4,"A data set has a mean of 12 for 8 values. Seven values total 77. Find the missing value.","Total=96; missing value=19."),
c("Geometry and measures",6,"A prism has cross-sectional area 18 cm² and length 7 cm. Calculate its volume.","18×7=126 cm³."),
l("Ratio, proportion and rates of change",6,"A cyclist travels 42 km in 1 hour 45 minutes. Calculate the average speed in km/h.","1 h 45 min=1.75 h; speed=42÷1.75=24 km/h."),
l("Algebra",7,"A number is multiplied by 3 and then 5 is added. The result is 32. Form and solve an equation to find the number.","3x+5=32; 3x=27; x=9."),
l("Geometry and measures",7,"A rectangular floor is 8 m by 6 m. Square tiles are 0.5 m by 0.5 m. Calculate the number of tiles needed to cover the floor.","Floor area 48 m²; tile area 0.25 m²; 48÷0.25=192 tiles."),
c("Number",5,"Calculate 35% of 240.","0.35×240=84."),
c("Statistics",5,"The mean of five numbers is 14. Four numbers are 9, 12, 16 and 18. Find the fifth number.","Total=70; known total=55; fifth=15."),
l("Probability",5,"A fair coin is tossed twice. List the possible outcomes and calculate the probability of exactly one head.","HH, HT, TH, TT; two of four outcomes; probability 1/2."),
];

const f3:Item[]=[
s("Number",1,"Write 3/10 as a decimal.","0.3."),
c("Number",1,"Calculate 125 ÷ 5.","25."),
s("Algebra",2,"Simplify 8y−3y+2.","5y+2."),
c("Ratio, proportion and rates of change",2,"Divide 72 in the ratio 5:4.","9 parts; one part 8; shares 40 and 32."),
s("Geometry and measures",3,"State the size of an angle on a straight line if the adjacent angle is 124°.","56°."),
c("Number",3,"Calculate 18% of 150.","27."),
l("Statistics",3,"Find the median of 4, 9, 2, 11, 7, 5 and 8.","Ordered: 2,4,5,7,8,9,11; median 7."),
c("Algebra",4,"Solve 2(x+5)=26.","2x+10=26; x=8."),
s("Geometry and measures",4,"A rectangle has area 72 cm² and width 8 cm. Find its length.","72÷8=9 cm."),
c("Number",4,"Calculate 1.2 + 3.45 − 0.8.","3.85."),
l("Ratio, proportion and rates of change",4,"A car uses 5 litres of fuel for every 60 km. How much fuel is needed for 210 km?","5×210÷60=17.5 litres."),
c("Geometry and measures",4,"A triangle has base 14 cm and perpendicular height 9 cm. Calculate its area.","½×14×9=63 cm²."),
s("Algebra",4,"Factorise 6x+18.","6(x+3)."),
c("Statistics",4,"A frequency table has frequencies 3, 7, 5 and 2. Find the total frequency.","17."),
l("Probability",4,"A spinner has 8 equal sections, 3 red and 5 blue. It is spun once. Find the probability of blue.","5/8."),
c("Number",4,"Calculate 0.75 ÷ 0.05.","15."),
s("Geometry and measures",4,"Convert 3.2 km into metres and centimetres.","3,200 m and 320,000 cm."),
l("Algebra",4,"A rectangle has length x+4 and width x. Write an expression for its perimeter.","2(x+4)+2x=4x+8."),
c("Geometry and measures",6,"A cylinder has radius 3 cm and height 10 cm. Calculate its volume using π=3.142.","πr²h=3.142×9×10=282.78 cm³."),
l("Statistics",6,"The mean of 6 values is 15. Five values are 9, 12, 14, 18 and 20. Find the sixth value.","Total=90; known total=73; missing=17."),
l("Ratio, proportion and rates of change",7,"A recipe uses 350 g of flour for 8 portions. The recipe is scaled to 14 portions. Calculate the flour required and explain the scale factor.","Scale factor 14/8=1.75; flour=350×1.75=612.5 g."),
l("Algebra",7,"A phone contract costs £12 per month plus £0.08 per text. Another costs £17 per month with unlimited texts. For how many texts do the plans cost the same?","12+0.08n=17; 0.08n=5; n=62.5. At 63 texts, compare which plan is cheaper; equality occurs at 62.5 texts."),
c("Number",5,"A jacket costing £80 is reduced by 15%. Calculate the sale price.","80×0.85=£68."),
l("Geometry and measures",5,"A regular hexagon has perimeter 54 cm. Find the length of one side.","54÷6=9 cm."),
l("Probability",5,"A bag has 4 red and 6 blue counters. Two counters are drawn without replacement. Find the probability both are red.","4/10×3/9=12/90=2/15."),
];

const h1:Item[]=[
s("Number",1,"Write 0.00072 in standard form.","7.2×10⁻⁴."),
c("Algebra",1,"Simplify 3a²×2a³.","6a⁵."),
s("Number",2,"Simplify √72.","6√2."),
c("Algebra",2,"Expand (x+4)(x−3).","x²+x−12."),
s("Algebra",3,"Factorise x²+7x+12.","(x+3)(x+4)."),
c("Ratio, proportion and rates of change",3,"y is directly proportional to x. y=18 when x=6. Find y when x=11.","k=3; y=33."),
l("Geometry and measures",3,"A right-angled triangle has hypotenuse 13 cm and one shorter side 5 cm. Find the other side.","√(169−25)=12 cm."),
c("Algebra",4,"Solve 3x−5=2x+9.","x=14."),
s("Number",4,"Write the error interval for a length of 6.4 cm rounded to the nearest 0.1 cm.","6.35≤length<6.45."),
c("Geometry and measures",4,"A circle has diameter 10 cm. Calculate its area using π=3.142.","Radius 5; area=3.142×25=78.55 cm²."),
l("Algebra",4,"Find the nth term of 4, 9, 14, 19, …","5n−1."),
c("Geometry and measures",4,"A prism has cross-sectional area 16 cm² and length 12 cm. Calculate its volume.","192 cm³."),
s("Statistics",4,"The lower quartile is 14 and upper quartile is 39. Find the interquartile range.","39−14=25."),
c("Probability",4,"Events A and B are independent. P(A)=0.3 and P(B)=0.6. Find P(A and B).","0.3×0.6=0.18."),
l("Algebra",4,"Solve simultaneously 2x+y=13 and x−y=2.","Add: 3x=15; x=5, y=3."),
c("Number",4,"A value increases by 8% to £270. Find its original value.","270÷1.08=£250."),
s("Geometry and measures",4,"A cyclic quadrilateral has one angle of 117°. Find the opposite angle.","180−117=63°."),
l("Algebra",4,"Given f(x)=3x−2, find f(5) and solve f(x)=19.","f(5)=13; 3x−2=19, x=7."),
c("Geometry and measures",6,"A sector has radius 9 cm and angle 80°. Calculate its area using π=3.142.","80/360×3.142×81=56.556 cm² (approx)."),
l("Algebra",6,"Solve x²−5x−14=0 by factorising.","(x−7)(x+2)=0; x=7 or −2."),
l("Geometry and measures",7,"A right-angled triangle has opposite side 8 cm and hypotenuse 13 cm. Calculate angle θ to one decimal place.","sinθ=8/13; θ≈37.9°."),
l("Algebra",7,"The sequence is 3, 8, 15, 24, 35. Find an expression for the nth term.","Differences 5,7,9,11; second difference 2; quadratic coefficient 1. Expression n²+2n."),
c("Statistics",5,"A data set has mean 18 for 10 values. Nine values total 155. Find the tenth value.","Total 180; missing value 25."),
l("Probability",5,"A bag contains 5 red and 4 blue counters. Two are selected without replacement. Find the probability of one red and one blue in any order.","5/9×4/8 + 4/9×5/8=40/72=5/9."),
c("Number",5,"A price rises from £80 to £92. Calculate the percentage increase.","Increase £12; percentage increase=12÷80×100=15%."),
];

const h2:Item[]=[
s("Number",1,"Simplify 2⁴×2³.","2⁷."),
c("Algebra",1,"Expand 4(2x−3).","8x−12."),
s("Number",2,"Rationalise the denominator of 3/√5.","3√5/5."),
c("Algebra",2,"Factorise 2x²+7x+3.","(2x+1)(x+3)."),
s("Algebra",3,"Rearrange y=5x−8 to make x the subject.","x=(y+8)/5."),
c("Geometry and measures",3,"A tangent touches a circle at T. State the angle between the tangent and radius OT.","90°."),
l("Geometry and measures",3,"Two similar shapes have length scale factor 3. State the area scale factor.","3²=9."),
c("Algebra",4,"Solve 2x²−7x+3=0.","(2x−1)(x−3)=0; x=1/2 or 3."),
s("Number",4,"Write 0.0000568 in standard form.","5.68×10⁻⁵."),
c("Geometry and measures",4,"A cone has radius 4 cm and height 9 cm. Calculate its volume using π=3.142.","⅓×3.142×16×9=150.816 cm³."),
l("Algebra",4,"Find the gradient of the line through (−2,7) and (4,−5).","(−5−7)/(4+2)=−12/6=−2."),
c("Probability",4,"A bag has 3 red, 4 blue and 5 green counters. Find the probability of not choosing green.","7/12."),
s("Geometry and measures",4,"Find the equation of a line with gradient 3 and y-intercept −4.","y=3x−4."),
c("Statistics",4,"A histogram class has frequency density 2.5 and class width 8. Find the frequency.","2.5×8=20."),
l("Algebra",4,"Complete the square for x²+8x+5.","(x+4)²−11."),
c("Number",4,"A car depreciates by 15% per year. Find its value after two years if it starts at £12,000.","12,000×0.85²=£8,670."),
s("Geometry and measures",4,"A vector a=(3,−2). State the vector 2a.","(6,−4)."),
l("Algebra",4,"Find the inverse of f(x)=4x+7.","y=4x+7; swap x,y and rearrange: f⁻¹(x)=(x−7)/4."),
c("Geometry and measures",6,"A sphere has radius 5 cm. Calculate its volume using π=3.142.","4/3×3.142×125≈523.67 cm³."),
l("Algebra",6,"Solve x²+2x−8=0 and show your factorisation.","(x+4)(x−2)=0; x=−4 or 2."),
l("Geometry and measures",7,"In a triangle, two sides are 7 cm and 10 cm with included angle 60°. Calculate the third side using the cosine rule.","c²=49+100−70=79; c=√79≈8.89 cm."),
l("Algebra",7,"A quadratic sequence begins 4, 11, 22, 37, 56. Find its nth term.","Second difference 4; coefficient 2; fit 2n²+n+1."),
c("Statistics",5,"The mean of 8 values is 12. Seven values total 79. Find the eighth value.","96−79=17."),
l("Probability",5,"Events A and B are independent, P(A)=0.4 and P(B)=0.5. Find P(A or B).","0.4+0.5−0.2=0.7."),
l("Ratio, proportion and rates of change",5,"A quantity y is inversely proportional to x. When x=4, y=15. Find y when x=10.","xy=60; y=60÷10=6."),
];

const h3:Item[]=[
s("Number",1,"Simplify √98.","7√2."),
c("Algebra",1,"Simplify (x⁵)³.","x¹⁵."),
s("Algebra",2,"Factorise x²−16.","(x−4)(x+4)."),
c("Number",2,"Write 3.6×10⁻³ as an ordinary decimal.","0.0036."),
s("Algebra",3,"Solve 4x+3<19.","4x<16; x<4."),
c("Geometry and measures",3,"A circle has radius 7 cm. Calculate its circumference using π=3.142.","2×3.142×7=43.988 cm."),
l("Algebra",3,"Find the gradient of the line y=−2x+5.","−2."),
c("Algebra",4,"Solve x²−9x+20=0.","(x−4)(x−5)=0; x=4 or 5."),
s("Geometry and measures",4,"A vector a=(2,−3) and b=(−1,4). Find a+b.","(1,1)."),
c("Geometry and measures",4,"A sector has radius 6 cm and angle 120°. Calculate its arc length using π=3.142.","120/360×2×3.142×6=12.568 cm."),
l("Algebra",4,"Find the turning point of y=x²−6x+4 by completing the square.","(x−3)²−5; turning point (3,−5)."),
c("Probability",4,"A spinner has probability 0.35 of landing on red. It is spun 240 times. Estimate the number of reds.","0.35×240=84."),
s("Number",4,"A number is rounded to 2 significant figures as 7.3. State the error interval.","7.25≤x<7.35."),
c("Statistics",4,"A histogram class interval is 10≤x<18 and has frequency 36. Find its frequency density.","36÷8=4.5."),
l("Geometry and measures",4,"A triangle has sides 5 cm, 7 cm and 9 cm. State whether it is right-angled, showing a check.","5²+7²=74, not 9²=81; not right-angled."),
c("Algebra",4,"Solve 3(2x−1)=4x+9.","6x−3=4x+9; x=6."),
s("Geometry and measures",4,"A rotation maps a point (2,−5) through 180° about the origin. Find its image.","(−2,5)."),
l("Algebra",4,"The line y=3x−7 crosses the x-axis at what coordinate?","Set y=0: 3x−7=0; x=7/3; (7/3,0)."),
c("Geometry and measures",6,"A cylinder has radius 4 cm and height 12 cm. Calculate its total surface area using π=3.142.","2πr²+2πrh=2π×16+2π×4×12=128π≈402.18 cm²."),
l("Probability",6,"A bag contains 4 red and 5 blue counters. Two are drawn without replacement. Find the probability of exactly one red.","4/9×5/8 + 5/9×4/8=40/72=5/9."),
l("Algebra",7,"The curve y=x²−8x+11. Find its turning point and the roots of the equation x²−8x+11=0 to 2 decimal places.","Turning point (4,−5); roots x=4±√5≈1.76 and 6.24."),
l("Geometry and measures",7,"A triangle has sides 8 cm and 11 cm with included angle 42°. Calculate its area to 1 decimal place.","Area=½×8×11×sin42°≈29.5 cm²."),
c("Statistics",5,"The lower quartile is 17 and upper quartile is 42. Find the interquartile range.","25."),
l("Ratio, proportion and rates of change",5,"A value y is inversely proportional to x. y=12 when x=5. Find y when x=8.","xy=k=60; y=60/8=7.5."),
c("Statistics",5,"The mean of 6 values is 14. Five values are 9, 11, 12, 16 and 18. Find the sixth value.","Total=84; known total=66; missing value=18."),
];

export const OCR_GCSE_MATHS_FULL_MOCKS:OriginalMockBlueprint[]=[
paper("Foundation",1,f1),paper("Foundation",2,f2),paper("Foundation",3,f3),
paper("Higher",1,h1),paper("Higher",2,h2),paper("Higher",3,h3),
];
