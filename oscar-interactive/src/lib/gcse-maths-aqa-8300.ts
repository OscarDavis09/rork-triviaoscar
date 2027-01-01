import { selectBalancedQuestionFamilySample, type ExamRaceQuestion } from "./exam-race-question-bank";

/**
 * Original AQA GCSE Mathematics (8300) practice questions.
 * The generators below create fixed, deterministic question records with
 * varied values. They are not copied from past papers or mark schemes.
 * Specification references checked against AQA's online subject-content pages
 * on 28 December 2026. The specification is available at:
 * https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification
 * Review the bank against the current specification before public release.
 */

const greatestCommonDivisor = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : greatestCommonDivisor(b, a % b);

const formatFraction = (numerator: number, denominator: number): string => {
  const divisor = greatestCommonDivisor(numerator, denominator) || 1;
  const sign = denominator < 0 ? -1 : 1;
  return `${(numerator / divisor) * sign}/${Math.abs(denominator / divisor)}`;
};

const formatDecimal = (value: number): string => Number(value.toFixed(2)).toString();

type Draft = {
  topic: string;
  subtopic: string;
  tier: "Foundation" | "Higher" | "Not applicable";
  difficulty: "Foundation" | "Standard" | "Challenging";
  spec: string;
  objective: string;
  question: string;
  answer: string | number;
  distractors: (string | number)[];
  explanation: string;
};

const makeQuestion = (
  id: number,
  draft: Draft,
): ExamRaceQuestion => {
  const values = [draft.answer, ...draft.distractors].map(String);
  // Keep the authored options intact. The bank-readiness check and unit tests
  // reject duplicate options without crashing the entire Exam Race module.
  const unshuffled = values.slice(0, 4);
  // Rotate options deterministically so the correct answer is not always A.
  const rotation = id % 4;
  const rotated = [...unshuffled.slice(rotation), ...unshuffled.slice(0, rotation)];
  const answers = rotated as [string, string, string, string];
  const correctAnswerIndex = answers.indexOf(String(draft.answer)) as 0 | 1 | 2 | 3;
  return {
    id: `AQA-8300-${String(id).padStart(3, "0")}`,
    qualification: "GCSE",
    subject: "Maths",
    examBoard: "AQA",
    specificationCode: "8300",
    specificationVersion: "AQA GCSE Mathematics 8300 online specification; checked 28 December 2026",
    topic: draft.topic,
    subtopic: draft.subtopic,
    tier: draft.tier,
    difficulty: draft.difficulty,
    questionType: "multiple-choice",
    question: draft.question,
    answers,
    correctAnswerIndex,
    explanation: draft.explanation,
    learningObjective: draft.objective,
    specificationReference: draft.spec,
    originalityChecked: true,
  };
};

const drafts: Draft[] = [];

for (let i = 0; i < 10; i += 1) {
  const a = 18 + i * 3;
  const b = 4 + (i % 7);
  const percent = 10 + (i % 8) * 5;
  const base = 80 + i * 10;
  const x = 2 + i;
  const y = 3 + i;
  const k = 2 + i;
  const n = 3 + i;
  const rawRedSections = 1 + (i % (n - 1));
  const redSections = rawRedSections * 2 === n ? rawRedSections - 1 : rawRedSections;
  const m = 5 + i;
  const numberTopic = "Number";
  const algebraTopic = "Algebra";
  const ratioTopic = "Ratio, proportion and rates of change";
  const geometryTopic = "Geometry and measures";
  const probabilityTopic = "Probability";
  const statisticsTopic = "Statistics";

  // Number: percentages, operations, fractions and powers.
  drafts.push({
    topic: numberTopic, subtopic: "percentages", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 N12 and R9: percentages as operators",
    objective: "Calculate a percentage of an amount.",
    question: `What is ${percent}% of £${base}?`,
    answer: base * percent / 100,
    distractors: [base * (100 - percent) / 100, base * percent / 10, base - 5],
    explanation: `${percent}% = ${percent / 100}. Multiply ${base} by ${percent / 100} to get ${base * percent / 100}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "four-operations", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 N2: four operations with integers",
    objective: "Use the four operations with positive and negative integers.",
    question: `Work out ${a} - (${b} × 2).`,
    answer: a - b * 2,
    distractors: [a - b, (a - b) * 2, a + b + 1],
    explanation: `Do the multiplication first: ${b} × 2 = ${b * 2}. Then ${a} − ${b * 2} = ${a - b * 2}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "fractions", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 N12: fractions as operators",
    objective: "Find a fraction of an amount.",
    question: `What is ${x}/${x + 2} of ${(x + 2) * m}?`,
    answer: x * m,
    distractors: [m + 1, x * (x + 2) * m, m],
    explanation: `Divide ${(x + 2) * m} by ${x + 2}, then multiply by ${x}: the answer is ${x * m}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "powers-roots", tier: "Higher",
    difficulty: "Challenging", spec: "AQA 8300 N7: calculate with fractional indices (Higher only)",
    objective: "Apply the index law for multiplying powers with the same base.",
    question: `Simplify ${k}^(1/2) × ${k}^(3/2).`,
    answer: `${k}²`,
    distractors: [`${k}³`, `${k}`, `${k}⁴`],
    explanation: `When multiplying powers with the same base, add the indices: 1/2 + 3/2 = 2, so the result is ${k}².`,
  });

  // Algebra: substitution, simplifying, equations and sequences.
  drafts.push({
    topic: algebraTopic, subtopic: "linear-equations", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 A17: solving linear equations",
    objective: "Solve a one-step linear equation.",
    question: `Solve ${x}x + ${x * 2} = ${x * 5}.`,
    answer: 3,
    distractors: [2, 4, 5],
    explanation: `Subtract ${x * 2} from both sides to get ${x}x = ${x * 3}; divide by ${x}, so x = 3.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "simplifying-expressions", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 A4: simplifying algebraic expressions",
    objective: "Collect like terms in an algebraic expression.",
    question: `Simplify ${x}a + ${y}a - ${b}a.`,
    answer: x + y - b,
    distractors: [x + y + b, x * y - b, x + y - 2 * b],
    explanation: `Collect the coefficients of a: ${x} + ${y} − ${b} = ${x + y - b}, so the expression is ${x + y - b}a.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "expanding-factorising", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 A4: expanding a single term over a bracket",
    objective: "Expand a single bracket.",
    question: `Expand ${x}(p + ${y}).`,
    answer: `${x}p + ${x * y}`,
    distractors: [`${x}p + ${y}`, `${x + y}p`, `${x}p + ${x + y}`],
    explanation: `Multiply each term inside the bracket by ${x}: ${x}p + ${x * y}.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "sequences", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 A23 and A24: arithmetic sequences",
    objective: "Continue an arithmetic sequence.",
    question: `A sequence starts ${n}, ${n + 4}, ${n + 8}, ${n + 12}. What is the next term?`,
    answer: n + 16,
    distractors: [n + 14, n + 15, n + 20],
    explanation: `The sequence increases by 4 each time, so the next term is ${n + 12} + 4 = ${n + 16}.`,
  });

  // Ratio and proportion.
  drafts.push({
    topic: ratioTopic, subtopic: "ratio-sharing", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 R5: dividing a quantity in a given ratio",
    objective: "Share an amount in a given ratio.",
    question: `£${(x + y) * 10} is shared in the ratio ${x}:${y}. How much is the first share?`,
    answer: x * 10,
    distractors: [y * 10, (x + y) * 10 / x, x * (x + y)],
    explanation: `There are ${x + y} parts. Each part is £10, so the first share is ${x} × £10 = £${x * 10}.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "best-buys", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 R5 and R11: unit pricing and best buys",
    objective: "Calculate and compare unit prices.",
    question: `${m} identical notebooks cost £${m * 2}. What is the cost of one notebook?`,
    answer: 2,
    distractors: [m * 2, m, 2 / m],
    explanation: `Divide the total cost by the number of notebooks: £${m * 2} ÷ ${m} = £2.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "speed-density-pressure", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 R11: speed as a compound measure",
    objective: "Use the relationship speed = distance ÷ time.",
    question: `A cyclist travels ${(i + 2) * 6} km in ${i + 2} hours. What is the average speed in km/h?`,
    answer: 6,
    distractors: [i + 9, (i + 2) * 6, 3],
    explanation: `Speed = distance ÷ time = ${(i + 2) * 6} ÷ ${i + 2} = 6 km/h.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "proportion", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 R10: direct proportion",
    objective: "Solve a direct proportion problem using a unitary method.",
    question: `If ${i + 2} identical notebooks cost £${(i + 2) * (i + 3)}, how much do ${i + 5} notebooks cost?`,
    answer: (i + 5) * (i + 3),
    distractors: [(i + 2) * (i + 5), (i + 5) + (i + 3), (i + 2) * (i + 3) + 7],
    explanation: `One notebook costs £${i + 3}. Multiply by ${i + 5}: ${i + 5} × £${i + 3} = £${(i + 5) * (i + 3)}.`,
  });

  // Geometry and measures.
  drafts.push({
    topic: geometryTopic, subtopic: "perimeter-area", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 G16: area and volume formulae",
    objective: "Calculate the area of a rectangle.",
    question: `A rectangle is ${x + 2} cm long and ${y + 2} cm wide. What is its area in cm²?`,
    answer: (x + 2) * (y + 2),
    distractors: [2 * (x + y + 4), x + y + 4, ((x + 2) * (y + 2)) / 2],
    explanation: `Area = length × width = ${x + 2} × ${y + 2} = ${(x + 2) * (y + 2)} cm².`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "angles", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 G3: angle facts and the angle sum of a triangle",
    objective: "Use the angle sum of a triangle.",
    question: `Two angles in a triangle are ${30 + i}° and ${60 + (i % 10)}°. What is the third angle?`,
    answer: 180 - (30 + i) - (60 + (i % 10)),
    distractors: [90 - (30 + i), 180 - (30 + i), 180 - (60 + (i % 10))],
    explanation: `Angles in a triangle add to 180°. The missing angle is 180 − ${30 + i} − ${60 + (i % 10)} = ${180 - (30 + i) - (60 + (i % 10))}°.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "volume-surface-area", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 G16: volume of cuboids",
    objective: "Calculate the volume of a cuboid.",
    question: `A cuboid measures ${x} cm by ${y} cm by ${k} cm. What is its volume?`,
    answer: x * y * k,
    distractors: [2 * (x * y + x * k + y * k), x + y + k, x * y + k],
    explanation: `Volume = length × width × height = ${x} × ${y} × ${k} = ${x * y * k} cm³.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "pythagoras", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 G20: Pythagoras' theorem (additional Foundation content; also assessable at Higher tier)",
    objective: "Use Pythagoras' theorem to find the hypotenuse.",
    question: `A right-angled triangle has shorter sides ${3 * (i + 1)} cm and ${4 * (i + 1)} cm. Find the hypotenuse.`,
    answer: 5 * (i + 1),
    distractors: [7 * (i + 1), 12 * (i + 1), 25 * (i + 1)],
    explanation: `By Pythagoras, c² = ${9 * (i + 1) ** 2} + ${16 * (i + 1) ** 2} = ${25 * (i + 1) ** 2}. Therefore c = ${5 * (i + 1)} cm.`,
  });

  // Probability and statistics.
  drafts.push({
    topic: probabilityTopic, subtopic: "basic-probability", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 P7: theoretical probability for equally likely outcomes",
    objective: "Calculate probability from equally likely outcomes.",
    question: `A fair ${n}-sided spinner has ${redSections} red section${redSections === 1 ? "" : "s"}. What is the probability of landing on red?`,
    answer: formatFraction(redSections, n),
    distractors: [formatFraction(n - redSections, n), "0", "1"],
    explanation: `Probability = favourable outcomes ÷ total outcomes = ${formatFraction(redSections, n)}.`,
  });
  drafts.push({
    topic: probabilityTopic, subtopic: "relative-frequency", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 P3: relative frequency and theoretical probability",
    objective: "Estimate an outcome using relative frequency.",
    question: `A biased coin lands on heads ${12 + i} times in ${20 + i} throws. What is the relative frequency of heads? (Give your answer to 2 decimal places.)`,
    answer: ((12 + i) / (20 + i)).toFixed(2),
    distractors: [((8) / (20 + i)).toFixed(2), "0.00", "1.00"],
    explanation: `Relative frequency = number of heads ÷ number of throws = ${12 + i} ÷ ${20 + i} = ${((12 + i) / (20 + i)).toFixed(2)} to 2 decimal places.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "averages-spread", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 S4: measures of central tendency",
    objective: "Calculate the mean of a small data set.",
    question: `Find the mean of ${2 + i}, ${4 + i}, ${6 + i} and ${8 + i}.`,
    answer: 5 + i,
    distractors: [6 + i, 4 + i, 20 + i],
    explanation: `Add the values and divide by 4: (${2 + i} + ${4 + i} + ${6 + i} + ${8 + i}) ÷ 4 = ${5 + i}.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "charts-diagrams", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 S4: measures of spread and range",
    objective: "Find the range of a data set.",
    question: `A data set has a minimum of ${i + 2} and a maximum of ${i + 14}. What is its range?`,
    answer: 12,
    distractors: [10, 14, 24],
    explanation: `Range = maximum − minimum = (${i + 14}) − (${i + 2}) = 12.`,
  });

  // Further coverage: accuracy, number, algebra, geometry, probability and statistics.
  drafts.push({
    topic: numberTopic, subtopic: "rounding-estimation", tier: "Higher",
    difficulty: "Challenging", spec: "AQA 8300 N16: upper and lower bounds (Higher only)",
    objective: "Find the lower bound of a value rounded to the nearest whole number.",
    question: `A length is recorded as ${30 + i} cm to the nearest centimetre. What is its lower bound?`,
    answer: (30 + i) - 0.5,
    distractors: [(30 + i) + 0.5, (30 + i) - 1, (30 + i) - 0.05],
    explanation: `Rounding to the nearest centimetre means the true value is within 0.5 cm of ${30 + i}. The lower bound is ${30 + i} − 0.5 = ${(30 + i) - 0.5} cm.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "factors-multiples-primes", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 N4: highest common factor",
    objective: "Find the highest common factor of two integers.",
    question: `Find the highest common factor of ${12 * (i + 1)} and ${18 * (i + 1)}.`,
    answer: 6 * (i + 1),
    distractors: [3 * (i + 1), 12 * (i + 1), 18 * (i + 1)],
    explanation: `The HCF of 12 and 18 is 6. Multiplying both numbers by ${i + 1} multiplies their HCF by the same factor, giving ${6 * (i + 1)}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "standard-form", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 N9: standard form",
    objective: "Express a number in standard form.",
    question: `Write ${((i % 8) + 2) * 10 ** (i + 2)} in standard form.`,
    answer: `${(i % 8) + 2} × 10^${i + 2}`,
    distractors: [`${(i % 8) + 3} × 10^${i + 2}`, `${(i % 8) + 2} × 10^${i + 3}`, `${(i % 8) + 1} × 10^${i + 2}`],
    explanation: `Standard form is A × 10ⁿ, where 1 ≤ A < 10. Here A = ${(i % 8) + 2} and n = ${i + 2}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "decimals", tier: "Higher",
    difficulty: "Challenging", spec: "AQA 8300 N10: recurring decimals and fractions (Higher only)",
    objective: "Convert a recurring decimal with a two-digit recurring block into a fraction.",
    question: `Convert the recurring decimal 0.(${i + 10}) into a fraction. The two digits in brackets repeat.`,
    answer: `${i + 10}/99`,
    distractors: [`${i + 10}/100`, `${i + 10}/9`, `99/${i + 10}`],
    explanation: `A two-digit recurring block over and over has denominator 99, so 0.(${i + 10}) = ${i + 10}/99.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "compound-growth-decay", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 R16: compound percentage growth and decay",
    objective: "Calculate compound percentage growth over two periods.",
    question: `An investment of £${100 + 10 * i} increases by 10% each year. What is its value after two years?`,
    answer: ((100 + 10 * i) * 1.21).toFixed(2),
    distractors: [((100 + 10 * i) * 1.2).toFixed(2), ((100 + 10 * i) * 1.1).toFixed(2), ((100 + 10 * i) * 1.21 + 10).toFixed(2)],
    explanation: `Apply the 1.10 multiplier twice: £${100 + 10 * i} × 1.1 × 1.1 = £${((100 + 10 * i) * 1.21).toFixed(2)}.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "simultaneous-equations", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 A19: simultaneous linear equations (additional Foundation content)",
    objective: "Solve two simultaneous linear equations by elimination.",
    question: `Find the ordered pair (x, y) if x + y = ${10 + 2 * i} and x − y = 2.`,
    answer: `${i + 6}, ${i + 4}`,
    distractors: [`${i + 4}, ${i + 6}`, `${i + 5}, ${i + 5}`, `${i + 6}, ${i + 6}`],
    explanation: `Add the equations to get 2x = ${12 + 2 * i}, so x = ${i + 6}. Then y = ${10 + 2 * i} − ${i + 6} = ${i + 4}.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "quadratics", tier: "Higher",
    difficulty: "Challenging", spec: "AQA 8300 A4: factorising quadratic expressions with a non-unit coefficient (Higher)",
    objective: "Factorise a quadratic expression of the form ax² + bx + c.",
    question: `Factorise 2x² + ${2 * (2 * i + 5)}x + ${2 * (i + 2) * (i + 3)}.`,
    answer: `2(x + ${i + 2})(x + ${i + 3})`,
    distractors: [`2(x - ${i + 2})(x - ${i + 3})`, `(2x + ${i + 2})(x + ${i + 3})`, `2(x + ${i + 1})(x + ${i + 4})`],
    explanation: `The two numbers add to ${2 * i + 5} and multiply to ${(i + 2) * (i + 3)}. Therefore the expression is 2(x + ${i + 2})(x + ${i + 3}).`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "inequalities", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 A22: solving linear inequalities in one variable",
    objective: "Solve a linear inequality and express the solution using an inequality sign.",
    question: `Solve 3x − 2 > ${3 * (i + 2) - 2}.`,
    answer: `x > ${i + 2}`,
    distractors: [`x < ${i + 2}`, `x > ${3 * (i + 2)}`, `x ≥ ${i + 2}`],
    explanation: `Add 2 to both sides, then divide by 3: 3x > ${3 * (i + 2)}, so x > ${i + 2}.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "sequences", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 A25: nth term of a linear sequence",
    objective: "Find the nth term of an arithmetic sequence.",
    question: `A sequence begins ${i + 2}, ${i + 6}, ${i + 10}, ${i + 14}. Find its nth term.`,
    answer: `4n + ${i - 2}`,
    distractors: [`4n + ${i + 2}`, `3n + ${i - 1}`, `4n + ${i - 3}`],
    explanation: `The common difference is 4, so the nth term begins 4n. The first term is ${i + 2}, giving 4n + ${i - 2}.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "proportion", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 R10 and R13: inverse proportion",
    objective: "Solve a simple inverse proportion problem.",
    question: `y is inversely proportional to x. When x = ${i + 2}, y = 6. What is y when x = ${2 * (i + 2)}?`,
    answer: 3,
    distractors: [6, 12, 1.5],
    explanation: `For inverse proportion, xy is constant. Doubling x halves y, so y changes from 6 to 3.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "circles", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 G17: circumference of a circle",
    objective: "Calculate the circumference of a circle using its diameter.",
    question: `A circle has diameter ${i + 2} cm. What is its circumference in terms of π?`,
    answer: `${i + 2}π`,
    distractors: [`${i + 3}π`, `${i + 1}π`, `${2 * (i + 2)}π`],
    explanation: `Circumference = π × diameter = π × ${i + 2} = ${i + 2}π cm.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "perimeter-area", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 G16: area of a triangle",
    objective: "Calculate the area of a triangle using its base and perpendicular height.",
    question: `A triangle has base ${2 * (i + 2)} cm and perpendicular height ${i + 3} cm. Find its area.`,
    answer: (i + 2) * (i + 3),
    distractors: [2 * (i + 2) * (i + 3), (i + 2) + (i + 3), (i + 2) * (i + 3) + 10],
    explanation: `Area = ½ × base × height = ½ × ${2 * (i + 2)} × ${i + 3} = ${(i + 2) * (i + 3)} cm².`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "congruence-similarity", tier: "Higher",
    difficulty: "Challenging", spec: "AQA 8300 G19: area scale factors in similar shapes (Higher)",
    objective: "Use the square of a linear scale factor to find an area scale factor.",
    question: `Two shapes are similar with linear scale factor ${i + 2}. What is the area scale factor?`,
    answer: (i + 2) ** 2,
    distractors: [i + 2, 2 * (i + 2) + 1, (i + 2) ** 3],
    explanation: `Area scale factor = (linear scale factor)² = ${i + 2}² = ${(i + 2) ** 2}.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "trigonometry", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 G20: trigonometric ratios in right-angled triangles",
    objective: "Calculate a sine ratio using opposite and hypotenuse lengths.",
    question: `In a right-angled triangle, the opposite side is ${3 * (i + 1)} cm and the hypotenuse is ${5 * (i + 1)} cm. What is sin θ?`,
    answer: "0.6",
    distractors: ["0.8", "1.67", "0.4"],
    explanation: `sin θ = opposite ÷ hypotenuse = ${3 * (i + 1)} ÷ ${5 * (i + 1)} = 0.6.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "polygons", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 G3: interior angles of regular polygons",
    objective: "Calculate the interior angle of a regular polygon.",
    question: `Find each interior angle of a regular ${i + 5}-sided polygon. Give your answer to 2 decimal places where necessary.`,
    answer: `${formatDecimal((180 * (i + 3)) / (i + 5))}°`,
    distractors: [`${formatDecimal(360 / (i + 5))}°`, `${formatDecimal((180 * (i + 4)) / (i + 5))}°`, `${formatDecimal((180 * (i + 3)) / (i + 6))}°`],
    explanation: `Each interior angle = (n − 2) × 180° ÷ n = (${i + 5} − 2) × 180° ÷ ${i + 5} = ${formatDecimal((180 * (i + 3)) / (i + 5))}°.`,
  });
  drafts.push({
    topic: probabilityTopic, subtopic: "dependent-events", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 P8: dependent combined events, including tree diagrams (additional Foundation content)",
    objective: "Calculate the probability of two events without replacement.",
    question: `A bag contains ${i + 2} red counters and ${i + 3} blue counters. Two counters are taken without replacement. What is the probability both are red?`,
    answer: formatFraction((i + 2) * (i + 1), (2 * i + 5) * (2 * i + 4)),
    distractors: [
      formatFraction((i + 2) ** 2, (2 * i + 5) ** 2),
      formatFraction((i + 3) * (i + 2), (2 * i + 5) * (2 * i + 4)),
      formatFraction(i + 2, 2 * i + 5),
    ],
    explanation: `P(first red) = ${i + 2}/${2 * i + 5}. Then ${i + 1} red counters remain out of ${2 * i + 4}, so multiply the probabilities.`,
  });
  drafts.push({
    topic: probabilityTopic, subtopic: "tree-diagrams", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 P8: combined independent events",
    objective: "Multiply probabilities for two independent events.",
    question: `A spinner lands on green with probability 1/${i + 2}. A coin lands on heads with probability 1/3. What is the probability of green and heads?`,
    answer: `1/${3 * (i + 2)}`,
    distractors: [`1/${i + 2}`, `1/${i + 3}`, `1/${2 * (i + 2)}`],
    explanation: `For independent events, multiply: 1/${i + 2} × 1/3 = 1/${3 * (i + 2)}.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "averages-spread", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 S4: median",
    objective: "Find the median of an ordered data set.",
    question: `Find the median of ${i + 1}, ${i + 4}, ${i + 6}, ${i + 8}, ${i + 10}.`,
    answer: i + 6,
    distractors: [i + 4, i + 8, i + 5,],
    explanation: `There are five ordered values, so the median is the middle (third) value: ${i + 6}.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "histograms", tier: "Higher",
    difficulty: "Standard", spec: "AQA 8300 S3: histograms and frequency density (Higher-only content)",
    objective: "Calculate frequency density from frequency and class width.",
    question: `A histogram class has width ${i + 2} and frequency ${4 * (i + 2)}. What is its frequency density?`,
    answer: 4,
    distractors: [3, 5, 10],
    explanation: `Frequency density = frequency ÷ class width = ${4 * (i + 2)} ÷ ${i + 2} = 4.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "averages-spread", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 S4: quartiles and interquartile range",
    objective: "Calculate the interquartile range from an ordered data set.",
    question: `An ordered data set is ${Array.from({ length: 8 }, (_, j) => i + j + 1).join(", ")}. What is its interquartile range?`,
    answer: 4,
    distractors: [2, 6, 8],
    explanation: `For eight ordered values, Q1 is the mean of the 2nd and 3rd values and Q3 is the mean of the 6th and 7th. Their difference is 4.`,
  });
}

export const AQA_GCSE_MATHS_QUESTIONS: ExamRaceQuestion[] = selectBalancedQuestionFamilySample(drafts.map((draft, index) => makeQuestion(index + 1, draft)), 40, 10);

export const AQA_GCSE_MATHS_QUESTION_COUNT =
  AQA_GCSE_MATHS_QUESTIONS.length;
