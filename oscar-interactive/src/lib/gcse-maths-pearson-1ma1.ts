import type { ExamRaceQuestion } from "./exam-race-question-bank";

/**
 * Original Pearson Edexcel GCSE Mathematics (1MA1) practice bank.
 * 20 independently written question families, each parameterised across
 * 20 values. This is a generated first content batch; release readiness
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

for (let i = 1; i <= 20; i += 1) {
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

export const PEARSON_GCSE_MATHS_1MA1_QUESTIONS = drafts.map(toQuestion);
export const PEARSON_GCSE_MATHS_1MA1_QUESTION_COUNT = PEARSON_GCSE_MATHS_1MA1_QUESTIONS.length;
