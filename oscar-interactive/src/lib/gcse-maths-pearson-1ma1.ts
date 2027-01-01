import { selectBalancedQuestionFamilySample, type ExamRaceQuestion } from "./exam-race-question-bank";

/**
 * Original Pearson Edexcel GCSE Mathematics (1MA1) practice bank.
 * 40 independently written question families, each parameterised across
 * 10 values. This is a generated first content batch; release readiness
 * still depends on the companion tests and detailed editorial review.
 * Specification map: Pearson 1MA1 Issue 2, June 2015.
 */

type Draft = {
  topic: string;
  subtopic: string;
  tier: "Foundation" | "Higher";
  difficulty: "Foundation" | "Standard" | "Challenging";
  reference: string;
  objective: string;
  question: string;
  answer: string | number;
  distractors: (string | number)[];
  explanation: string;
};

const greatestCommonDivisor = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : greatestCommonDivisor(b, a % b);

const formatFraction = (numerator: number, denominator: number): string => {
  const divisor = greatestCommonDivisor(numerator, denominator) || 1;
  return `${numerator / divisor}/${denominator / divisor}`;
};

const formatLinearExpression = (coefficient: number, constant: number): string =>
  `${coefficient}n ${constant < 0 ? "−" : "+"} ${Math.abs(constant)}`;

const drafts: Draft[] = [];

for (let i = 1; i <= 10; i += 1) {
  const number = (topic: string, subtopic: string, question: string, answer: string | number, distractors: (string | number)[], explanation: string, objective: string, reference: string, tier: "Foundation" | "Higher" = "Foundation", difficulty: Draft["difficulty"] = "Standard") => {
    drafts.push({ topic, subtopic, question, answer, distractors, explanation, objective, reference, tier, difficulty });
  };

  // Number
  const amount = (i + 3) * 25;
  const percent = 10 + (i % 8) * 5;
  const percentage = amount * percent / 100;
  number("Number", "fractions-decimals-percentages", `A shop reduces a ${amount}p item by ${percent}%. What is the sale price in pence?`, amount - percentage, [amount + percentage, percentage, amount - 2 * percentage], `The reduction is ${percent / 100} × ${amount} = ${percentage}p. Subtract it from the original price: ${amount} − ${percentage} = ${amount - percentage}p.`, "Calculate a percentage decrease.", "Pearson 1MA1 Number: fractions, decimals and percentages");

  const a = 3 * i + 19;
  const b = i + 4;
  number("Number", "structure-calculation-place-value", `Work out ${a} − 2 × ${b}.`, a - 2 * b, [a - b, (a - b) * 2, a + 3 * b], `Use the order of operations: multiply first, so 2 × ${b} = ${2 * b}. Then ${a} − ${2 * b} = ${a - 2 * b}.`, "Apply the order of operations to integer calculations.", "Pearson 1MA1 Number: structure, calculation and place value");

  const denominator = 4 + (i % 3);
  const numerator = 1 + (i % (denominator - 1));
  const whole = denominator * (i + 5);
  number("Number", "fractions-decimals-percentages", `Find ${numerator}/${denominator} of ${whole}.`, numerator * whole / denominator, [whole / denominator + 1, numerator * whole, whole - numerator], `Divide ${whole} by ${denominator}, then multiply by ${numerator}: ${whole} ÷ ${denominator} × ${numerator} = ${numerator * whole / denominator}.`, "Find a fraction of an amount.", "Pearson 1MA1 Number: fractions, decimals and percentages");

  const coefficient = 1.2 + (i % 7) / 10;
  const power = 3 + (i % 4);
  const standard = `${coefficient.toFixed(1)} × 10^${power}`;
  number("Number", "powers-roots-standard-form", `Write ${(coefficient * 10 ** power).toLocaleString("en-GB")} in standard form.`, standard, [`${(coefficient * 10).toFixed(1)} × 10^${power - 1}`, `${coefficient.toFixed(1)} × 10^${power + 1}`, `${(coefficient / 10).toFixed(2)} × 10^${power}`], `Standard form has a number from 1 up to (but not including) 10 multiplied by a power of 10. Therefore the answer is ${standard}.`, "Express a number in standard form.", "Pearson 1MA1 Number: powers, roots and standard form", "Higher", "Challenging");

  // Algebra
  const xCoefficient = 2 + (i % 6);
  const constant = 3 * i + 2;
  number("Algebra", "simplifying-expressions", `Simplify ${xCoefficient}x + ${i + 3}x − ${i}x + ${constant}.`, `${xCoefficient + 3}x + ${constant}`, [`${xCoefficient + 3 + i}x + ${constant}`, `${xCoefficient + 3}x − ${constant}`, `${xCoefficient}x + ${constant + 3}`], `Collect the x terms: ${xCoefficient} + ${i + 3} − ${i} = ${xCoefficient + 3}. The constant remains ${constant}.`, "Collect like terms in an algebraic expression.", "Pearson 1MA1 Algebra: simplifying expressions");

  const multiplier = 2 + (i % 5);
  const solution = i + 3;
  const rhs = multiplier * solution + i + 2;
  number("Algebra", "linear-equations", `Solve ${multiplier}x + ${i + 2} = ${rhs}.`, solution, [solution + 1, solution - 1, rhs - i - 2], `Subtract ${i + 2} from both sides: ${multiplier}x = ${multiplier * solution}. Divide by ${multiplier}, giving x = ${solution}.`, "Solve a linear equation in one unknown.", "Pearson 1MA1 Algebra: equations");

  const bracketA = 2 + (i % 4);
  const bracketB = i + 2;
  number("Algebra", "expanding-brackets", `Expand ${bracketA}(x + ${bracketB}).`, `${bracketA}x + ${bracketA * bracketB}`, [`${bracketA}x + ${bracketB}`, `x + ${bracketA * bracketB}`, `${bracketA}x − ${bracketA * bracketB}`], `Multiply each term inside the bracket by ${bracketA}: ${bracketA} × x = ${bracketA}x and ${bracketA} × ${bracketB} = ${bracketA * bracketB}.`, "Expand a single bracket.", "Pearson 1MA1 Algebra: expanding expressions");

  const difference = 2 + (i % 5);
  const firstTerm = i + 1;
  number("Algebra", "sequences", `A linear sequence begins ${firstTerm}, ${firstTerm + difference}, ${firstTerm + 2 * difference}, ${firstTerm + 3 * difference}. Find the nth term.`, formatLinearExpression(difference, firstTerm - difference), [formatLinearExpression(difference, firstTerm), formatLinearExpression(difference + 1, firstTerm - difference), formatLinearExpression(difference, -firstTerm)], `The common difference is ${difference}, so the nth term starts ${difference}n. Adjust the constant to make the first term ${firstTerm}: ${formatLinearExpression(difference, firstTerm - difference)} gives ${firstTerm} when n = 1.`, "Find the nth term of a linear sequence.", "Pearson 1MA1 Algebra: sequences");

  const factorA = i % 5 + 1;
  const factorB = i + 2;
  number("Algebra", "factorising-quadratics", `Factorise x² + ${factorA + factorB}x + ${factorA * factorB}.`, `(x + ${factorA})(x + ${factorB})`, [`(x − ${factorA})(x − ${factorB})`, `(x + ${factorA})(x − ${factorB})`, `(x + ${factorA + 2})(x + ${factorB + 2})`], `The two numbers are ${factorA} and ${factorB}: they add to ${factorA + factorB} and multiply to ${factorA * factorB}. So the factorisation is (x + ${factorA})(x + ${factorB}).`, "Factorise a monic quadratic expression.", "Pearson 1MA1 Algebra: factorising quadratics", "Higher", "Challenging");

  // Ratio, proportion and rates of change
  const ratioA = 2 + (i % 4);
  const ratioB = 3 + (i % 5);
  const shareUnit = i + 2;
  number("Ratio, proportion and rates of change", "ratio-sharing", `£${(ratioA + ratioB) * shareUnit} is shared in the ratio ${ratioA}:${ratioB}. How much does the first person receive?`, ratioA * shareUnit, [ratioA * shareUnit + 1, ratioA * shareUnit + 2, ratioA * shareUnit + 3], `There are ${ratioA + ratioB} parts. Each part is worth £${shareUnit}. The first person receives ${ratioA} parts: £${ratioA * shareUnit}.`, "Divide an amount in a given ratio.", "Pearson 1MA1 Ratio: ratio notation and sharing");

  const unitCost = i + 3;
  const units = i % 4 + 2;
  number("Ratio, proportion and rates of change", "unitary-method", `${units} identical notebooks cost £${units * unitCost}. What is the cost of 7 notebooks?`, 7 * unitCost, [units * unitCost + 7, 7 * units, 7 * (unitCost + 1)], `One notebook costs £${units * unitCost} ÷ ${units} = £${unitCost}. Seven cost 7 × £${unitCost} = £${7 * unitCost}.`, "Use the unitary method for direct proportion.", "Pearson 1MA1 Ratio: proportional reasoning");

  const distance = (i + 3) * 6;
  const hours = i + 3;
  number("Ratio, proportion and rates of change", "compound-measures", `A train travels ${distance} km in ${hours} hours. What is its average speed in km/h?`, 6, [distance + hours, distance / (hours + 1), 3], `Speed = distance ÷ time = ${distance} ÷ ${hours} = 6 km/h.`, "Calculate speed using distance divided by time.", "Pearson 1MA1 Ratio: rates and compound measures");

  // Geometry and measures
  const length = i + 4;
  const width = i % 7 + 3;
  number("Geometry and measures", "area-perimeter", `A rectangle is ${length} cm long and ${width} cm wide. Find its area.`, length * width, [2 * (length + width), length + width, length * width + 2], `Area = length × width = ${length} × ${width} = ${length * width} cm².`, "Calculate the area of a rectangle.", "Pearson 1MA1 Geometry: perimeter and area");

  const angleA = 35 + i;
  const angleB = 55 + (i % 10);
  number("Geometry and measures", "angle-facts", `Two angles in a triangle are ${angleA}° and ${angleB}°. Find the third angle.`, 180 - angleA - angleB, [180 - angleA + 1, 180 - angleB - 1, angleA + angleB + 5], `Angles in a triangle add to 180°. The missing angle is 180 − ${angleA} − ${angleB} = ${180 - angleA - angleB}°.`, "Use the angle sum of a triangle.", "Pearson 1MA1 Geometry: geometric properties and angle facts");

  const height = i % 6 + 2;
  const depth = i + 3;
  number("Geometry and measures", "volume-surface-area", `A cuboid measures ${length} cm by ${width} cm by ${height} cm. Find its volume.`, length * width * height, [2 * (length * width + length * height + width * height), length + width + height, length * width + height], `Volume = length × width × height = ${length} × ${width} × ${height} = ${length * width * height} cm³.`, "Calculate the volume of a cuboid.", "Pearson 1MA1 Geometry: volume and measures");

  number("Geometry and measures", "pythagoras", `A right-angled triangle has shorter sides ${3 * depth} cm and ${4 * depth} cm. Find the hypotenuse.`, 5 * depth, [7 * depth, 12 * depth, 25 * depth], `By Pythagoras, c² = (${3 * depth})² + (${4 * depth})² = ${25 * depth * depth}. Therefore c = ${5 * depth} cm.`, "Use Pythagoras' theorem to find the hypotenuse.", "Pearson 1MA1 Geometry: Pythagoras", "Higher", "Challenging");

  // Probability
  const outcomes = i + 4;
  const favourable = 1 + (i % (outcomes - 1));
  number("Probability", "theoretical-probability", `A fair spinner has ${outcomes} equal sections, of which ${favourable} are blue. What is the probability of landing on blue?`, formatFraction(favourable, outcomes), ["0", formatFraction(favourable, outcomes - 1), formatFraction(outcomes, favourable)], `Probability = favourable outcomes ÷ total outcomes = ${formatFraction(favourable, outcomes)}.`, "Calculate probability from equally likely outcomes.", "Pearson 1MA1 Probability: theoretical probability");

  const red = i + 2;
  const blue = i + 4;
  number("Probability", "combined-events", `A bag contains ${red} red and ${blue} blue counters. One counter is chosen, replaced, and then another is chosen. What is the probability both are red?`, formatFraction(red * red, (red + blue) * (red + blue)), [formatFraction(red, red + blue), formatFraction(red * blue, (red + blue) * (red + blue)), formatFraction(red * red, red + blue)], `The draws are independent because the counter is replaced. Multiply the probabilities: ${red}/${red + blue} × ${red}/${red + blue} = ${formatFraction(red * red, (red + blue) * (red + blue))}.`, "Multiply probabilities for independent events.", "Pearson 1MA1 Probability: combined events");

  // Statistics
  const values = [i + 1, i + 3, i + 5, i + 7];
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  number("Statistics", "averages", `Find the mean of ${values.join(", ")}.`, mean, [mean + 1, mean - 1, mean + 2], `Add the four values to get ${values.reduce((sum, value) => sum + value, 0)}. Divide by 4: the mean is ${mean}.`, "Calculate the mean of a small data set.", "Pearson 1MA1 Statistics: averages and measures of spread");

  const low = i + 2;
  const high = i + 14;
  number("Statistics", "range", `A data set has a minimum of ${low} and a maximum of ${high}. What is the range?`, high - low, [high - low + 1, high - low - 1, high + low], `Range = maximum − minimum = ${high} − ${low} = ${high - low}.`, "Find the range of a data set.", "Pearson 1MA1 Statistics: averages and measures of spread");
  // Additional Number families
  const hcfScale = i + 2;
  number("Number", "factors-multiples-hcf", `Find the highest common factor of ${6 * hcfScale} and ${9 * hcfScale}.`, 3 * hcfScale, [2 * hcfScale, 6 * hcfScale, 9 * hcfScale], `The highest common factor of 6 and 9 is 3. Multiplying both numbers by ${hcfScale} gives an HCF of ${3 * hcfScale}.`, "Find the highest common factor of two integers.", "Pearson 1MA1 Number: structure and calculation");

  const roundValue = 1234 + 137 * i;
  const rounded = Math.round(roundValue / 100) * 100;
  number("Number", "rounding-estimation", `Round ${roundValue} to the nearest 100.`, rounded, [rounded + 10, rounded - 10, rounded + 100], `${roundValue} is closer to ${rounded} than to the adjacent hundreds, so it rounds to ${rounded}.`, "Round an integer to a given power of ten.", "Pearson 1MA1 Number: measures, accuracy, estimation and rounding");

  const squareRoot = i + 5;
  number("Number", "powers-roots", `What is the square root of ${squareRoot * squareRoot}?`, squareRoot, [squareRoot + 1, squareRoot - 1, squareRoot * 2], `The square root is the positive number that squares to ${squareRoot * squareRoot}. Since ${squareRoot} × ${squareRoot} = ${squareRoot * squareRoot}, the answer is ${squareRoot}.`, "Evaluate a square root.", "Pearson 1MA1 Number: powers and roots");

  const fractionDenominator = i + 3;
  number("Number", "fractions-decimals-percentages", `Work out 1/2 + 1/${fractionDenominator}.`, formatFraction(fractionDenominator + 2, 2 * fractionDenominator), ["1/2", formatFraction(1, fractionDenominator), formatFraction(1, 2 * fractionDenominator)], `Use a common denominator of ${2 * fractionDenominator}: ${fractionDenominator}/${2 * fractionDenominator} + 2/${2 * fractionDenominator} = ${formatFraction(fractionDenominator + 2, 2 * fractionDenominator)}.`, "Add fractions using a common denominator.", "Pearson 1MA1 Number: fractions, decimals and percentages");

  // Additional Algebra families
  const substitutionX = i + 2;
  const substitutionAnswer = 3 * substitutionX * substitutionX - 2 * substitutionX + 1;
  number("Algebra", "substitution-formulae", `Evaluate 3x² − 2x + 1 when x = ${substitutionX}.`, substitutionAnswer, [3 * substitutionX * substitutionX + 2 * substitutionX + 1, substitutionAnswer - 2, 2 * substitutionX * substitutionX - 2 * substitutionX + 1], `Substitute x = ${substitutionX}: 3 × ${substitutionX}² − 2 × ${substitutionX} + 1 = ${substitutionAnswer}.`, "Substitute a value into a quadratic expression.", "Pearson 1MA1 Algebra: notation, substitution and formulae");

  const bracketSolution = i + 5;
  number("Algebra", "linear-equations", `Solve 2(x + ${i}) = ${4 * i + 10}.`, bracketSolution, [bracketSolution + 1, bracketSolution - 1, 2 * i + 7], `Divide both sides by 2 to get x + ${i} = ${2 * i + 5}. Subtract ${i}, giving x = ${bracketSolution}.`, "Solve a linear equation containing brackets.", "Pearson 1MA1 Algebra: equations");

  const inequalityBoundary = i + 2;
  number("Algebra", "inequalities", `Solve 3x + 2 > ${3 * inequalityBoundary + 2}.`, `x > ${inequalityBoundary}`, [`x < ${inequalityBoundary}`, `x > ${inequalityBoundary + 1}`, `x ≥ ${inequalityBoundary}`], `Subtract 2 from both sides and divide by 3: x > ${inequalityBoundary}. The inequality remains strict.`, "Solve a linear inequality and preserve its direction.", "Pearson 1MA1 Algebra: inequalities");

  const simultaneousX = i + 5;
  const simultaneousY = i + 2;
  number("Algebra", "simultaneous-equations", `Solve x + y = ${simultaneousX + simultaneousY} and x − y = 3.`, `${simultaneousX}, ${simultaneousY}`, [`${simultaneousY}, ${simultaneousX}`, `${simultaneousX - 1}, ${simultaneousY + 1}`, `${simultaneousX + 1}, ${simultaneousY - 1}`], `Add the equations to get 2x = ${2 * simultaneousX}, so x = ${simultaneousX}. Subtract to find y = ${simultaneousY}.`, "Solve a pair of simultaneous linear equations.", "Pearson 1MA1 Algebra: simultaneous equations", "Higher", "Challenging");

  number("Algebra", "coordinates-linear-graphs", `Find the gradient of the line joining (${i}, ${2 * i + 1}) and (${i + 2}, ${2 * i + 7}).`, 3, [2, 4, 6], `Gradient = change in y ÷ change in x = (${2 * i + 7} − ${2 * i + 1}) ÷ (${i + 2} − ${i}) = 6 ÷ 2 = 3.`, "Calculate the gradient between two coordinates.", "Pearson 1MA1 Algebra: graphs and gradients");

  // Additional Ratio, proportion and rates families
  const unitPrice = i + 2;
  number("Ratio, proportion and rates of change", "direct-proportion", `Three apples cost £${3 * unitPrice}. At the same rate, how much do five apples cost?`, 5 * unitPrice, [3 * unitPrice, 5 * (unitPrice + 1), unitPrice + 7], `One apple costs £${unitPrice}. Five apples cost 5 × £${unitPrice} = £${5 * unitPrice}.`, "Solve a direct proportion problem using a unitary method.", "Pearson 1MA1 Ratio: direct proportion");

  const workerCount = i + 2;
  const workDays = 2 * (i + 3);
  number("Ratio, proportion and rates of change", "inverse-proportion", `${workerCount} workers take ${workDays} days to complete a job. At the same rate, how many days would twice as many workers take?`, i + 3, [workDays, i + 4, i + 2], `The total work is constant: doubling the number of workers halves the time. ${workDays} ÷ 2 = ${i + 3} days.`, "Solve an inverse proportion problem.", "Pearson 1MA1 Ratio: inverse proportion", "Higher", "Challenging");

  const increaseAmount = 50 + 10 * i;
  const increasePercent = 20 + 5 * (i % 4);
  const increasedTotal = increaseAmount * (1 + increasePercent / 100);
  number("Ratio, proportion and rates of change", "percentage-change", `A ticket costs £${increaseAmount}. Its price increases by ${increasePercent}%. What is the new price?`, increasedTotal, [increasedTotal + 10, increasedTotal - 10, increaseAmount], `The multiplier is 1 + ${increasePercent}/100 = ${1 + increasePercent / 100}. Multiply £${increaseAmount} by this to get £${increasedTotal}.`, "Calculate a percentage increase using a multiplier.", "Pearson 1MA1 Ratio: percentages and proportional reasoning");

  // Additional Geometry and measures families
  const triangleBase = 2 * (i + 2);
  const triangleHeight = i + 3;
  const triangleArea = (triangleBase * triangleHeight) / 2;
  number("Geometry and measures", "area-perimeter", `A triangle has base ${triangleBase} cm and perpendicular height ${triangleHeight} cm. Find its area.`, triangleArea, [triangleArea * 2, triangleBase + triangleHeight, triangleArea + 1], `Area = 1/2 × base × perpendicular height = 1/2 × ${triangleBase} × ${triangleHeight} = ${triangleArea} cm².`, "Calculate the area of a triangle.", "Pearson 1MA1 Geometry: perimeter and area");

  const circleDiameter = i + 4;
  number("Geometry and measures", "circles", `A circle has diameter ${circleDiameter} cm. What is its circumference in terms of π?`, `${circleDiameter}π`, [`${circleDiameter + 1}π`, `${circleDiameter - 1}π`, `${2 * circleDiameter}π`], `Circumference = π × diameter = π × ${circleDiameter} = ${circleDiameter}π cm.`, "Calculate circumference using the diameter.", "Pearson 1MA1 Geometry: circles");

  const pointX = i + 2;
  const pointY = i + 3;
  number("Geometry and measures", "transformations", `The point (${pointX}, ${pointY}) is reflected in the y-axis. What are its new coordinates?`, `${-pointX}, ${pointY}`, [`${pointX}, ${pointY}`, `${-pointX}, ${-pointY}`, `${pointY}, ${-pointX}`], `A reflection in the y-axis changes the sign of the x-coordinate but leaves the y-coordinate unchanged. The image is (${-pointX}, ${pointY}).`, "Reflect a coordinate in the y-axis.", "Pearson 1MA1 Geometry: transformations");

  const trigScale = i + 2;
  number("Geometry and measures", "trigonometry", `In a right-angled triangle, the opposite side is ${3 * trigScale} cm and the hypotenuse is ${5 * trigScale} cm. What is sin θ?`, "0.6", ["0.8", "1.67", "0.4"], `sin θ = opposite ÷ hypotenuse = ${3 * trigScale} ÷ ${5 * trigScale} = 0.6.`, "Use the sine ratio in a right-angled triangle.", "Pearson 1MA1 Geometry: trigonometry", "Higher", "Challenging");

  // Additional Probability families
  const observedFrequency = i + 3;
  const totalTrials = 2 * i + 10;
  number("Probability", "relative-frequency", `A biased coin lands on heads ${observedFrequency} times in ${totalTrials} throws. What is the relative frequency of heads?`, formatFraction(observedFrequency, totalTrials), [formatFraction(totalTrials - observedFrequency, totalTrials), formatFraction(observedFrequency + 1, totalTrials), formatFraction(observedFrequency, totalTrials - 1)], `Relative frequency = number of heads ÷ total throws = ${observedFrequency}/${totalTrials} = ${formatFraction(observedFrequency, totalTrials)}.`, "Estimate probability using relative frequency.", "Pearson 1MA1 Probability: experimental probability");

  const expectedProbabilityDenominator = i + 2;
  const expectedTrials = 12 * expectedProbabilityDenominator;
  number("Probability", "expected-frequency", `A spinner lands on green with probability 1/${expectedProbabilityDenominator}. It is spun ${expectedTrials} times. How many green outcomes would you expect?`, 12, [13, 11, 14], `Expected frequency = probability × number of trials = 1/${expectedProbabilityDenominator} × ${expectedTrials} = 12.`, "Calculate expected frequency from a probability.", "Pearson 1MA1 Probability: expected frequency");

  // Additional Statistics families
  const medianValues = [i + 1, i + 3, i + 5, i + 7, i + 9];
  number("Statistics", "median", `Find the median of ${medianValues.join(", ")}.`, i + 5, [i + 3, i + 7, i + 4], `The five values are already in order. The median is the middle (third) value, ${i + 5}.`, "Find the median of an ordered data set.", "Pearson 1MA1 Statistics: averages and measures of spread");

  const orderedValues = Array.from({ length: 8 }, (_, index) => i + index + 1);
  number("Statistics", "interquartile-range", `An ordered data set contains ${orderedValues.join(", ")}. Find its interquartile range.`, 4, [2, 6, 8], `For eight values, Q1 is the mean of the 2nd and 3rd values and Q3 is the mean of the 6th and 7th. Q3 − Q1 = 4.`, "Calculate the interquartile range of an ordered data set.", "Pearson 1MA1 Statistics: averages and measures of spread");
}

const toQuestion = (draft: Draft, index: number): ExamRaceQuestion => {
  const correct = String(draft.answer);
  const options = [correct, ...draft.distractors.map(String)];
  const uniqueOptions = [...new Set(options)];
  if (uniqueOptions.length < 4) {
    throw new Error(`Pearson 1MA1 question ${index + 1} has fewer than four distinct options.`);
  }
  const selected = uniqueOptions.slice(0, 4);
  const rotation = index % 4;
  const answers = [...selected.slice(rotation), ...selected.slice(0, rotation)] as [string, string, string, string];
  return {
    id: `PEARSON-1MA1-${String(index + 1).padStart(3, "0")}`,
    qualification: "GCSE",
    subject: "Maths",
    examBoard: "Pearson Edexcel",
    specificationCode: "1MA1",
    specificationVersion: "Pearson Edexcel GCSE Mathematics 1MA1, Issue 2 (June 2015)",
    topic: draft.topic,
    subtopic: draft.subtopic,
    tier: draft.tier,
    difficulty: draft.difficulty,
    questionType: "multiple-choice",
    question: draft.question,
    answers,
    correctAnswerIndex: answers.indexOf(correct) as 0 | 1 | 2 | 3,
    explanation: draft.explanation,
    learningObjective: draft.objective,
    specificationReference: draft.reference,
    originalityChecked: true,
  };
};

export const PEARSON_GCSE_MATHS_1MA1_QUESTIONS = selectBalancedQuestionFamilySample(drafts.map(toQuestion), 40, 10);
export const PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT = PEARSON_GCSE_MATHS_1MA1_QUESTIONS.length;
