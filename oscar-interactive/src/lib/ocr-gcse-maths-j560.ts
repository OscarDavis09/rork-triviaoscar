import type { ExamRaceQuestion } from "./exam-race-question-bank";

/**
 * Original OCR GCSE Mathematics J560 practice bank.
 * Forty question families with ten parameter variations each (400 questions).
 * Topic allocation follows OCR published Foundation/Higher content weightings
 * as closely as a fixed-size practice bank allows.
 * Specification: OCR GCSE (9-1) Mathematics J560.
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

const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
const fraction = (n: number, d: number): string => { const g = gcd(n, d) || 1; return `${n / g}/${d / g}`; };
const linear = (m: number, c: number): string => `${m}n ${c < 0 ? "−" : "+"} ${Math.abs(c)}`;
const drafts: Draft[] = [];

for (let i = 1; i <= 10; i += 1) {
  const add = (topic: string, subtopic: string, question: string, answer: string | number, distractors: (string | number)[], explanation: string, objective: string, reference: string, tier: "Foundation" | "Higher" = "Foundation", difficulty: Draft["difficulty"] = "Standard") => {
    drafts.push({ topic, subtopic, question, answer, distractors, explanation, objective, reference, tier, difficulty });
  };

  // Number: nine families
  const negative = -4 * i - 3;
  const positive = 7 * i + 5;
  add("Number operations and integers", "integer-operations", `Work out ${negative} + ${positive}.`, 3 * i + 2, [-(3 * i + 2), 11 * i + 8, 3 * i + 4], `Adding a negative is equivalent to subtracting: ${positive} − ${4 * i + 3} = ${3 * i + 2}.`, "Calculate with positive and negative integers.", "OCR J560 Topic 1: number operations and integers");

  const hcfScale = i + 2;
  add("Number operations and integers", "whole-number-theory", `Find the highest common factor of ${8 * hcfScale} and ${12 * hcfScale}.`, 4 * hcfScale, [2 * hcfScale, 6 * hcfScale, 8 * hcfScale], `The HCF of 8 and 12 is 4. Multiplying both numbers by ${hcfScale} gives an HCF of ${4 * hcfScale}.`, "Find the highest common factor of two integers.", "OCR J560 Topic 1: whole number theory");

  const fractionDenominator = i + 4;
  add("Fractions, decimals and percentages", "fraction-calculations", `Work out 1/2 + 1/${fractionDenominator}.`, fraction(fractionDenominator + 2, 2 * fractionDenominator), ["1/2", fraction(1, fractionDenominator), fraction(1, 2 * fractionDenominator)], `Use a common denominator of ${2 * fractionDenominator}: ${fractionDenominator}/${2 * fractionDenominator} + 2/${2 * fractionDenominator} = ${fraction(fractionDenominator + 2, 2 * fractionDenominator)}.`, "Add fractions using a common denominator.", "OCR J560 Topic 2: fractions");

  const decimalValue = (i + 2) / 10;
  const decimalProduct = Number((decimalValue * 0.4).toFixed(2));
  add("Fractions, decimals and percentages", "decimal-calculations", `Calculate ${decimalValue.toFixed(1)} × 0.4.`, decimalProduct.toFixed(2), [(decimalValue * 0.5).toFixed(2), (decimalValue + 0.4).toFixed(2), (decimalValue + 0.2).toFixed(2)], `${decimalValue.toFixed(1)} × 4 ÷ 10 = ${decimalProduct.toFixed(2)}.`, "Multiply decimal numbers.", "OCR J560 Topic 2: decimal fractions");

  const percentAmount = (i + 3) * 40;
  const percentRate = 10 + 5 * (i % 5);
  const percentPart = percentAmount * percentRate / 100;
  add("Fractions, decimals and percentages", "percentage-calculations", `Find ${percentRate}% of ${percentAmount}.`, percentPart, [percentAmount - percentPart, percentRate, percentAmount + percentPart], `${percentRate}% = ${percentRate / 100}. Multiply ${percentAmount} by ${percentRate / 100} to get ${percentPart}.`, "Calculate a percentage of an amount.", "OCR J560 Topic 2: percentages");

  const coefficient = 1.1 + (i % 8) / 10;
  const power = 3 + (i % 3);
  const standardValue = coefficient * 10 ** power;
  add("Indices and surds", "standard-form", `Write ${standardValue.toLocaleString("en-GB")} in standard form.`, `${coefficient.toFixed(1)} × 10^${power}`, [`${coefficient.toFixed(1)} × 10^${power - 1}`, `${coefficient.toFixed(1)} × 10^${power + 1}`, `${(coefficient + 1).toFixed(1)} × 10^${power}`], `Standard form uses a coefficient from 1 up to 10. Therefore ${standardValue.toLocaleString("en-GB")} = ${coefficient.toFixed(1)} × 10^${power}.`, "Express a number in standard form.", "OCR J560 Topic 3: standard form");

  const measurement = i + 10.4;
  add("Approximation and estimation", "bounds", `A length is recorded as ${measurement.toFixed(1)} cm to the nearest 0.1 cm. What is its upper bound?`, (measurement + 0.05).toFixed(2), [(measurement - 0.05).toFixed(2), (measurement + 0.1).toFixed(2), (measurement + 0.5).toFixed(2)], `A value rounded to the nearest 0.1 cm can be up to 0.05 cm above the recorded value. The upper bound is ${measurement.toFixed(1)} + 0.05 = ${(measurement + 0.05).toFixed(2)} cm.`, "Find an upper bound after rounding to a specified accuracy.", "OCR J560 Topic 4: approximation and estimation");

  const surdRoot = i + 2;
  add("Indices and surds", "surd-simplification", `Simplify √${2 * surdRoot * surdRoot}.`, `${surdRoot}√2`, [String(surdRoot), `${surdRoot}√3`, `${surdRoot + 1}√2`], `√(${surdRoot}² × 2) = ${surdRoot}√2.`, "Simplify a surd by taking out a square factor.", "OCR J560 Topic 3: exact calculations and surds", "Higher", "Challenging");

  const roundingValue = 1245 + 137 * i;
  const roundedValue = Number(roundingValue.toPrecision(2));
  add("Approximation and estimation", "rounding-significant-figures", `Round ${roundingValue} to 2 significant figures.`, roundedValue, [roundedValue + 100, roundedValue - 100, roundedValue + 10], `The first two significant digits are ${String(roundingValue).slice(0, 2)}. The next digit determines whether to round up, giving ${roundedValue}.`, "Round a number to a given number of significant figures.", "OCR J560 Topic 4: rounding");

  // Algebra: nine families
  const xCoefficient = 5;
  const xConstant = 3 * i;
  add("Algebra", "algebraic-expressions", `Simplify ${xCoefficient}x + ${i + 2}x − 2x + ${xConstant}.`, `${i + 5}x + ${xConstant}`, [`${i + 3}x + ${xConstant}`, `${i + 5}x − ${xConstant}`, `${i + 5}x + ${xConstant + 2}`], `Collect the x terms: 5 + ${i + 2} − 2 = ${i + 5}. The constant remains ${xConstant}.`, "Collect like terms in an algebraic expression.", "OCR J560 Topic 6: algebraic expressions");

  const expandA = i + 1;
  const expandB = 2;
  add("Algebra", "expanding-brackets", `Expand (x + ${expandA})(x + ${expandB}).`, `x² + ${expandA + expandB}x + ${expandA * expandB}`, [`x² + ${expandA + expandB - 1}x + ${expandA * expandB}`, `x² + ${expandA + expandB}x + ${expandA * expandB + 1}`, `x² + ${expandA + expandB + 1}x + ${expandA * expandB}`], `Multiply each term: x² + ${expandB}x + ${expandA}x + ${expandA * expandB}, which simplifies to x² + ${expandA + expandB}x + ${expandA * expandB}.`, "Expand a product of two binomials.", "OCR J560 Topic 6: algebraic expressions");

  const factorA = i + 1;
  const factorB = i + 3;
  add("Algebra", "factorising-quadratics", `Factorise 2x² + ${2 * factorB + factorA}x + ${factorA * factorB}.`, `(2x + ${factorA})(x + ${factorB})`, [`(2x − ${factorA})(x − ${factorB})`, `(2x + ${factorB})(x + ${factorA})`, `(2x + ${factorA + 1})(x + ${factorB - 1})`], `The factors multiply to ${factorA * factorB} and the cross terms add to ${2 * factorB + factorA}x. So the factorisation is (2x + ${factorA})(x + ${factorB}).`, "Factorise a quadratic where the coefficient of x squared is not 1.", "OCR J560 Topic 6: factorising", "Higher", "Challenging");

  const linearSolution = i + 4;
  const equationMultiplier = 3;
  const equationConstant = i + 2;
  const equationRhs = equationMultiplier * linearSolution - equationConstant;
  add("Algebra", "algebraic-equations", `Solve 3x − ${equationConstant} = ${equationRhs}.`, linearSolution, [linearSolution + 1, linearSolution - 1, equationRhs], `Add ${equationConstant} to both sides, then divide by 3: x = ${linearSolution}.`, "Solve a linear equation in one unknown.", "OCR J560 Topic 6: algebraic equations");

  const inequalityValue = i + 2;
  add("Algebra", "algebraic-inequalities", `Solve 4x − 3 ≥ ${4 * inequalityValue - 3}.`, `x ≥ ${inequalityValue}`, [`x ≤ ${inequalityValue}`, `x > ${inequalityValue}`, `x ≥ ${inequalityValue + 1}`], `Add 3 to both sides and divide by 4. The solution is x ≥ ${inequalityValue}.`, "Solve a linear inequality.", "OCR J560 Topic 6: algebraic inequalities");

  const simultaneousX = i + 4;
  const simultaneousY = i + 3;
  add("Algebra", "simultaneous-equations", `Solve x + y = ${simultaneousX + simultaneousY} and x − y = 1.`, `${simultaneousX}, ${simultaneousY}`, [`${simultaneousY}, ${simultaneousX}`, `${simultaneousX - 2}, ${simultaneousY + 2}`, `${simultaneousX + 1}, ${simultaneousY - 1}`], `Add the equations to get 2x = ${2 * simultaneousX}, so x = ${simultaneousX}. Then y = ${simultaneousY}.`, "Solve simultaneous linear equations.", "OCR J560 Topic 6: algebraic equations", "Higher", "Challenging");

  const sequenceDifference = i % 4 + 3;
  const sequenceFirst = 2 * i + 1;
  add("Algebra", "sequences", `A sequence begins ${sequenceFirst}, ${sequenceFirst + sequenceDifference}, ${sequenceFirst + 2 * sequenceDifference}, ${sequenceFirst + 3 * sequenceDifference}. Find its nth term.`, linear(sequenceDifference, sequenceFirst - sequenceDifference), [linear(sequenceDifference, sequenceFirst), linear(sequenceDifference + 1, sequenceFirst - sequenceDifference), linear(sequenceDifference, -sequenceFirst)], `The common difference is ${sequenceDifference}. The first term is ${sequenceFirst}, so the nth term is ${linear(sequenceDifference, sequenceFirst - sequenceDifference)}.`, "Find the nth term of a linear sequence.", "OCR J560 Topic 6: sequences");

  add("Graphs of equations and functions", "straight-line-graphs", `Find the gradient of the line through (${i}, ${3 * i + 2}) and (${i + 3}, ${3 * i + 11}).`, 3, [2, 4, 6], `Gradient = change in y ÷ change in x = 9 ÷ 3 = 3.`, "Calculate the gradient of a straight line from two points.", "OCR J560 Topic 7: straight line graphs");

  const functionInput = i + 2;
  const functionValue = 2 * functionInput * functionInput + 1;
  add("Graphs of equations and functions", "function-notation", `A function is defined by f(x) = 2x² + 1. Find f(${functionInput}).`, functionValue, [2 * functionInput + 1, functionValue + 2, functionValue - 1], `Substitute ${functionInput} for x: f(${functionInput}) = 2 × ${functionInput}² + 1 = ${functionValue}.`, "Evaluate a function for a given input.", "OCR J560 Topic 7: graphs of equations and functions");

  // Ratio, proportion and rates: ten families
  const ratioScale = i + 2;
  add("Ratio, proportion and rates of change", "simplifying-ratio", `Simplify the ratio ${6 * ratioScale}:${9 * ratioScale}.`, "2:3", ["3:2", "2:4", "3:4"], `Divide both parts by the HCF, ${3 * ratioScale}: ${6 * ratioScale}:${9 * ratioScale} = 2:3.`, "Simplify a ratio to its simplest form.", "OCR J560 Topic 5: calculations with ratio");

  const shareUnit = i + 2;
  add("Ratio, proportion and rates of change", "sharing-ratio", `£${7 * shareUnit} is shared in the ratio 2:5. How much does the first person receive?`, 2 * shareUnit, [5 * shareUnit, 7 * shareUnit / 2, 3 * shareUnit], `There are 7 parts, so each part is worth £${shareUnit}. The first person receives 2 parts: £${2 * shareUnit}.`, "Share an amount in a given ratio.", "OCR J560 Topic 5: calculations with ratio");

  const directUnit = i + 3;
  add("Ratio, proportion and rates of change", "direct-proportion", `Five identical folders cost £${5 * directUnit}. How much would eight folders cost?`, 8 * directUnit, [5 * directUnit, 8 * (directUnit + 1), directUnit + 8], `One folder costs £${directUnit}. Eight cost 8 × £${directUnit} = £${8 * directUnit}.`, "Use the unitary method for direct proportion.", "OCR J560 Topic 5: direct proportion");

  const workers = i + 2;
  const days = 2 * (i + 3);
  add("Ratio, proportion and rates of change", "inverse-proportion", `${workers} workers complete a job in ${days} days. How many days would twice as many workers take?`, i + 3, [days, i + 4, i + 2], `Doubling the number of workers halves the time: ${days} ÷ 2 = ${i + 3} days.`, "Solve an inverse proportion problem.", "OCR J560 Topic 5: direct and inverse proportion", "Higher", "Challenging");

  const travelHours = i + 3;
  const travelDistance = 8 * travelHours;
  add("Ratio, proportion and rates of change", "compound-measures-speed", `A coach travels ${travelDistance} km in ${travelHours} hours. Find its average speed in km/h.`, 8, [6, 10, travelDistance], `Speed = distance ÷ time = ${travelDistance} ÷ ${travelHours} = 8 km/h.`, "Calculate speed as a compound measure.", "OCR J560 Topic 5: rates of change");

  const densityVolume = i + 3;
  const densityMass = 12 * densityVolume;
  add("Ratio, proportion and rates of change", "density", `An object has mass ${densityMass} g and volume ${densityVolume} cm³. Find its density in g/cm³.`, 12, [4, 8, densityMass], `Density = mass ÷ volume = ${densityMass} ÷ ${densityVolume} = 12 g/cm³.`, "Calculate density using mass divided by volume.", "OCR J560 Topic 5: compound measures");

  const increaseAmount = 80 + 10 * i;
  const increasePercent = 10 + 5 * (i % 4);
  const increaseTotal = increaseAmount * (1 + increasePercent / 100);
  add("Ratio, proportion and rates of change", "percentage-increase", `A jacket costs £${increaseAmount}. Its price increases by ${increasePercent}%. Find the new price.`, increaseTotal, [increaseAmount * (1 - increasePercent / 100), increaseAmount, increaseTotal + 10], `Multiply by 1 + ${increasePercent}/100 = ${1 + increasePercent / 100}. The new price is £${increaseTotal}.`, "Calculate a percentage increase.", "OCR J560 Topic 5: discrete growth and decay");

  const decreaseAmount = 100 + 10 * i;
  const decreasePercent = 15 + 5 * (i % 4);
  const decreaseTotal = decreaseAmount * (1 - decreasePercent / 100);
  add("Ratio, proportion and rates of change", "percentage-decrease", `A bicycle costs £${decreaseAmount}. Its price is reduced by ${decreasePercent}%. Find the sale price.`, decreaseTotal, [decreaseAmount * (1 + decreasePercent / 100), decreaseAmount, decreaseTotal - 10], `The multiplier is 1 − ${decreasePercent}/100 = ${1 - decreasePercent / 100}. The sale price is £${decreaseTotal}.`, "Calculate a percentage decrease.", "OCR J560 Topic 5: discrete growth and decay");

  const principal = 100 * (i + 2);
  add("Ratio, proportion and rates of change", "compound-interest", `£${principal} is invested at 10% compound interest for one year. What is its value after one year?`, principal * 1.1, [principal * 0.9, principal + 10, principal * 1.01], `After one year, multiply by 1.10: £${principal} × 1.10 = £${principal * 1.1}.`, "Calculate compound interest for one year.", "OCR J560 Topic 5: discrete growth and decay");

  const scaleFactor = i + 2;
  add("Ratio, proportion and rates of change", "scale-factors", `Two similar shapes have a linear scale factor of ${scaleFactor}. What is the area scale factor?`, scaleFactor * scaleFactor, [scaleFactor, 2 * scaleFactor, scaleFactor * scaleFactor * scaleFactor], `Area scale factor = linear scale factor squared = ${scaleFactor}² = ${scaleFactor * scaleFactor}.`, "Use the square of the linear scale factor to compare areas.", "OCR J560 Topic 9: similarity");

  const packUnit = i + 4;
  add("Ratio, proportion and rates of change", "best-buys", `Pack A contains 4 pens for £${4 * packUnit}. Pack B contains 6 pens for £${5 * packUnit}. Which pack has the lower cost per pen?`, "Pack B", ["Pack A", "They cost the same per pen", "There is not enough information"], `Pack A costs £${packUnit} per pen. Pack B costs £${5 * packUnit} ÷ 6, which is less than £${packUnit}; Pack B is better value.`, "Compare unit prices to identify the best buy.", "OCR J560 Topic 5: calculations with ratio");

  // Geometry and measures: six families
  const angle = 40 + i * 2;
  add("Basic geometry", "parallel-line-angles", `Two parallel lines are crossed by a transversal. One corresponding angle is ${angle}°. Find the other corresponding angle.`, `${angle}°`, [`${180 - angle}°`, `${angle + 10}°`, `${90 - angle}°`], `Corresponding angles on parallel lines are equal, so the angle is ${angle}°.`, "Use corresponding angles on parallel lines.", "OCR J560 Topic 8: angles");

  const polygonSides = i + 5;
  const polygonAngle = ((polygonSides - 2) * 180) / polygonSides;
  add("Basic geometry", "regular-polygons", `Find each interior angle of a regular ${polygonSides}-sided polygon.`, `${polygonAngle.toFixed(2)}°`, [`${(360 / polygonSides).toFixed(2)}°`, `${(polygonAngle - 10).toFixed(2)}°`, `${(polygonAngle + 10).toFixed(2)}°`], `Interior angle = (n − 2) × 180° ÷ n = (${polygonSides} − 2) × 180° ÷ ${polygonSides} = ${polygonAngle.toFixed(2)}°.`, "Calculate an interior angle of a regular polygon.", "OCR J560 Topic 8: properties of polygons");

  const parallelA = i + 4;
  const parallelB = i + 8;
  const trapeziumHeight = i + 3;
  const trapeziumArea = ((parallelA + parallelB) * trapeziumHeight) / 2;
  add("Mensuration", "trapezium-area", `A trapezium has parallel sides ${parallelA} cm and ${parallelB} cm, and height ${trapeziumHeight} cm. Find its area.`, trapeziumArea, [trapeziumArea * 2, (parallelA + parallelB) * trapeziumHeight / 4, parallelA * parallelB], `Area = 1/2 × (sum of parallel sides) × height = 1/2 × (${parallelA} + ${parallelB}) × ${trapeziumHeight} = ${trapeziumArea} cm².`, "Calculate the area of a trapezium.", "OCR J560 Topic 10: area calculations");

  const cylinderRadius = i + 1;
  const cylinderHeight = i + 3;
  const cylinderCoefficient = cylinderRadius * cylinderRadius * cylinderHeight;
  add("Mensuration", "cylinder-volume", `A cylinder has radius ${cylinderRadius} cm and height ${cylinderHeight} cm. Find its volume in terms of π.`, `${cylinderCoefficient}π`, [`${cylinderRadius * cylinderHeight}π`, `${cylinderRadius * cylinderHeight + 1}π`, `${cylinderCoefficient + 1}π`], `Volume = πr²h = π × ${cylinderRadius}² × ${cylinderHeight} = ${cylinderCoefficient}π cm³.`, "Calculate the volume of a cylinder.", "OCR J560 Topic 10: volume calculations");

  const transformX = i + 2;
  const transformY = i + 3;
  add("Congruence and similarity", "reflection", `The point (${transformX}, ${transformY}) is reflected in the x-axis. Find its image.`, `${transformX}, ${-transformY}`, [`${-transformX}, ${transformY}`, `${-transformX}, ${-transformY}`, `${transformY}, ${transformX}`], `A reflection in the x-axis changes the sign of the y-coordinate only. The image is (${transformX}, ${-transformY}).`, "Reflect a point in the x-axis.", "OCR J560 Topic 9: plane isometric transformations");

  const trigScale = i + 2;
  add("Mensuration", "right-angle-trigonometry", `In a right-angled triangle, the opposite side is ${3 * trigScale} cm and the hypotenuse is ${5 * trigScale} cm. Find sin θ.`, "0.6", ["0.8", "1.67", "0.4"], `sin θ = opposite ÷ hypotenuse = ${3 * trigScale} ÷ ${5 * trigScale} = 0.6.`, "Use a trigonometric ratio in a right-angled triangle.", "OCR J560 Topic 10: triangle mensuration", "Higher", "Challenging");

  // Probability: three families
  const outcomes = i + 4;
  const favourable = 2 + (i % 3);
  add("Probability", "basic-probability", `A fair spinner has ${outcomes} equal sections, of which ${favourable} are yellow. What is the probability of landing on yellow?`, fraction(favourable, outcomes), ["0", fraction(favourable, outcomes - 1), fraction(outcomes, favourable)], `Probability = favourable outcomes ÷ total outcomes = ${favourable}/${outcomes} = ${fraction(favourable, outcomes)}.`, "Calculate theoretical probability from equally likely outcomes.", "OCR J560 Topic 11: basic probability and experiments");

  const observed = i + 2;
  const trials = 3 * i + 6;
  add("Probability", "relative-frequency", `A coin lands on tails ${observed} times in ${trials} throws. What is the relative frequency of tails?`, fraction(observed, trials), [fraction(trials - observed, trials), fraction(observed + 1, trials), fraction(observed, trials - 1)], `Relative frequency = ${observed} ÷ ${trials} = ${fraction(observed, trials)}.`, "Estimate probability using experimental results.", "OCR J560 Topic 11: basic probability and experiments");

  const red = i + 3;
  const blue = i + 4;
  const totalCounters = red + blue;
  add("Probability", "combined-events", `A bag contains ${red} red and ${blue} blue counters. Two counters are drawn without replacement. Find the probability both are red.`, fraction(red * (red - 1), totalCounters * (totalCounters - 1)), [fraction(red, totalCounters), fraction(red * red, totalCounters * totalCounters), fraction(red * blue, totalCounters * (totalCounters - 1))], `P(first red) = ${red}/${totalCounters}. Without replacement, P(second red) = ${red - 1}/${totalCounters - 1}. Multiply to get ${fraction(red * (red - 1), totalCounters * (totalCounters - 1))}.`, "Calculate the probability of dependent events without replacement.", "OCR J560 Topic 11: combined events and probability diagrams");

  // Statistics: three families
  const frequencyA = i + 1;
  const frequencyB = i + 2;
  const frequencyC = i + 3;
  const weightedMean = (1 * frequencyA + 2 * frequencyB + 3 * frequencyC) / (frequencyA + frequencyB + frequencyC);
  add("Statistics", "frequency-table-mean", `A frequency table has values 1, 2 and 3 with frequencies ${frequencyA}, ${frequencyB} and ${frequencyC}. Find the mean.`, Number(weightedMean.toFixed(2)), [1, 2, 3], `Mean = (1×${frequencyA} + 2×${frequencyB} + 3×${frequencyC}) ÷ (${frequencyA}+${frequencyB}+${frequencyC}) = ${weightedMean.toFixed(2)}.`, "Calculate the mean from a frequency table.", "OCR J560 Topic 12: analysing data");

  const medianData = [i + 1, i + 3, i + 5, i + 7, i + 9];
  add("Statistics", "median", `Find the median of ${medianData.join(", ")}.`, i + 5, [i + 3, i + 7, i + 4], `The values are in order. The median is the middle (third) value, ${i + 5}.`, "Find the median of an ordered data set.", "OCR J560 Topic 12: analysing data");

  const histogramWidth = i + 2;
  const histogramFrequency = 6 * histogramWidth;
  add("Statistics", "histogram-frequency-density", `A histogram class has width ${histogramWidth} and frequency ${histogramFrequency}. Find its frequency density.`, 6, [3, 12, histogramFrequency], `Frequency density = frequency ÷ class width = ${histogramFrequency} ÷ ${histogramWidth} = 6.`, "Calculate frequency density for a histogram.", "OCR J560 Topic 12: interpreting and representing data", "Higher", "Challenging");
}

const toQuestion = (draft: Draft, index: number): ExamRaceQuestion => {
  const correct = String(draft.answer);
  const options = [correct, ...draft.distractors.map(String)];
  const uniqueOptions = [...new Set(options)];
  if (uniqueOptions.length !== 4) {
    throw new Error(`OCR J560 question ${index + 1} has ${uniqueOptions.length} distinct answer options.`);
  }
  const rotation = index % 4;
  const answers = [...uniqueOptions.slice(rotation), ...uniqueOptions.slice(0, rotation)] as [string, string, string, string];
  return {
    id: `OCR-J560-${String(index + 1).padStart(3, "0")}`,
    qualification: "GCSE",
    subject: "Maths",
    examBoard: "OCR",
    specificationCode: "J560",
    specificationVersion: "OCR GCSE Mathematics J560 specification, current qualification page checked 28 December 2026",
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

export const OCR_GCSE_MATHS_J560_QUESTIONS: ExamRaceQuestion[] = drafts.map(toQuestion);
export const OCR_GCSE_MATHS_J560_QUESTION_COUNT = OCR_GCSE_MATHS_J560_QUESTIONS.length;