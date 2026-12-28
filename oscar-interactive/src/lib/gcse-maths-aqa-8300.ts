import type { ExamRaceQuestion } from "./exam-race-question-bank";

/**
 * Original AQA GCSE Mathematics (8300) practice questions.
 * The generators below create fixed, deterministic question records with
 * varied values. They are not copied from past papers or mark schemes.
 * Review the bank against the current specification before public release.
 */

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
  const unique = [...new Set(values)];
  let offset = 0;
  while (unique.length < 4) {
    const candidate = String(Number(draft.answer) + 17 + unique.length * 7 + offset);
    if (!unique.includes(candidate)) unique.push(candidate);
    offset += 1;
  }
  const unshuffled = unique.slice(0, 4);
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
    specificationVersion: "Current AQA GCSE Mathematics 8300 specification; verify before release",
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

for (let i = 0; i < 20; i += 1) {
  const a = 18 + i * 3;
  const b = 4 + (i % 7);
  const percent = 10 + (i % 8) * 5;
  const base = 80 + i * 10;
  const x = 2 + i;
  const y = 3 + i;
  const k = 2 + i;
  const n = 3 + i;
  const redSections = 1 + (i % (n - 1));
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
    difficulty: "Foundation", spec: "AQA 8300 section 3.1 Number: percentages",
    objective: "Calculate a percentage of an amount.",
    question: `What is ${percent}% of £${base}?`,
    answer: base * percent / 100,
    distractors: [base * (percent / 10), base - percent, base * percent / 10],
    explanation: `${percent}% = ${percent / 100}. Multiply ${base} by ${percent / 100} to get ${base * percent / 100}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "four-operations", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.1 Number: four operations",
    objective: "Use the four operations with positive and negative integers.",
    question: `Work out ${a} - (${b} × 2).`,
    answer: a - b * 2,
    distractors: [a - b, (a - b) * 2, a + b * 2],
    explanation: `Do the multiplication first: ${b} × 2 = ${b * 2}. Then ${a} − ${b * 2} = ${a - b * 2}.`,
  });
  drafts.push({
    topic: numberTopic, subtopic: "fractions", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.1 Number: fractions",
    objective: "Find a fraction of an amount.",
    question: `What is ${x}/${x + 2} of ${(x + 2) * m}?`,
    answer: x * m,
    distractors: [(x + 2) * m / x, x * (x + 2) * m, m],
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
    difficulty: "Foundation", spec: "AQA 8300 section 3.2 Algebra: solving equations",
    objective: "Solve a one-step linear equation.",
    question: `Solve ${x}x + ${x * 2} = ${x * 5}.`,
    answer: 3,
    distractors: [2, 4, 5],
    explanation: `Subtract ${x * 2} from both sides to get ${x}x = ${x * 3}; divide by ${x}, so x = 3.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "simplifying-expressions", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.2 Algebra: simplifying and expanding expressions",
    objective: "Collect like terms in an algebraic expression.",
    question: `Simplify ${x}a + ${y}a - ${b}a.`,
    answer: x + y - b,
    distractors: [x + y + b, x * y - b, x + y - 2 * b],
    explanation: `Collect the coefficients of a: ${x} + ${y} − ${b} = ${x + y - b}, so the expression is ${x + y - b}a.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "expanding-factorising", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.2 Algebra: expanding expressions",
    objective: "Expand a single bracket.",
    question: `Expand ${x}(p + ${y}).`,
    answer: `${x}p + ${x * y}`,
    distractors: [`${x}p + ${y}`, `${x + y}p`, `${x}p + ${x + y}`],
    explanation: `Multiply each term inside the bracket by ${x}: ${x}p + ${x * y}.`,
  });
  drafts.push({
    topic: algebraTopic, subtopic: "sequences", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.2 Algebra: sequences",
    objective: "Continue an arithmetic sequence.",
    question: `A sequence starts ${n}, ${n + 4}, ${n + 8}, ${n + 12}. What is the next term?`,
    answer: n + 16,
    distractors: [n + 14, n + 15, n + 20],
    explanation: `The sequence increases by 4 each time, so the next term is ${n + 12} + 4 = ${n + 16}.`,
  });

  // Ratio and proportion.
  drafts.push({
    topic: ratioTopic, subtopic: "ratio-sharing", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.3 Ratio, proportion and rates of change: ratio",
    objective: "Share an amount in a given ratio.",
    question: `£${(x + y) * 10} is shared in the ratio ${x}:${y}. How much is the first share?`,
    answer: x * 10,
    distractors: [y * 10, (x + y) * 10 / x, x * (x + y)],
    explanation: `There are ${x + y} parts. Each part is £10, so the first share is ${x} × £10 = £${x * 10}.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "best-buys", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.3 Ratio, proportion and rates of change: unit pricing and financial contexts",
    objective: "Calculate and compare unit prices.",
    question: `${m} identical notebooks cost £${m * 2}. What is the cost of one notebook?`,
    answer: 2,
    distractors: [m * 2, m, 2 / m],
    explanation: `Divide the total cost by the number of notebooks: £${m * 2} ÷ ${m} = £2.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "speed-density-pressure", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.3 Ratio, proportion and rates of change: compound measures",
    objective: "Use the relationship speed = distance ÷ time.",
    question: `A cyclist travels ${(i + 2) * 6} km in ${i + 2} hours. What is the average speed in km/h?`,
    answer: 6,
    distractors: [i + 2, (i + 2) * 6, 3],
    explanation: `Speed = distance ÷ time = ${(i + 2) * 6} ÷ ${i + 2} = 6 km/h.`,
  });
  drafts.push({
    topic: ratioTopic, subtopic: "proportion", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.3 Ratio, proportion and rates of change: direct proportion",
    objective: "Solve a direct proportion problem using a unitary method.",
    question: `If ${i + 2} identical notebooks cost £${(i + 2) * (i + 3)}, how much do ${i + 5} notebooks cost?`,
    answer: (i + 5) * (i + 3),
    distractors: [(i + 2) * (i + 5), (i + 5) + (i + 3), (i + 2) * (i + 3) + (i + 5)],
    explanation: `One notebook costs £${i + 3}. Multiply by ${i + 5}: ${i + 5} × £${i + 3} = £${(i + 5) * (i + 3)}.`,
  });

  // Geometry and measures.
  drafts.push({
    topic: geometryTopic, subtopic: "perimeter-area", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.4 Geometry and measures: area and volume",
    objective: "Calculate the area of a rectangle.",
    question: `A rectangle is ${x + 2} cm long and ${y + 2} cm wide. What is its area in cm²?`,
    answer: (x + 2) * (y + 2),
    distractors: [2 * (x + y + 4), x + y + 4, (x + 2) + (y + 2)],
    explanation: `Area = length × width = ${x + 2} × ${y + 2} = ${(x + 2) * (y + 2)} cm².`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "angles", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.4 Geometry and measures: angle facts",
    objective: "Use the angle sum of a triangle.",
    question: `Two angles in a triangle are ${30 + i}° and ${60 + (i % 10)}°. What is the third angle?`,
    answer: 180 - (30 + i) - (60 + (i % 10)),
    distractors: [90 - (30 + i), 180 - (30 + i), 180 - (60 + (i % 10))],
    explanation: `Angles in a triangle add to 180°. The missing angle is 180 − ${30 + i} − ${60 + (i % 10)} = ${180 - (30 + i) - (60 + (i % 10))}°.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "volume-surface-area", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.4 Geometry and measures: volume of cuboids",
    objective: "Calculate the volume of a cuboid.",
    question: `A cuboid measures ${x} cm by ${y} cm by ${k} cm. What is its volume?`,
    answer: x * y * k,
    distractors: [2 * (x * y + x * k + y * k), x + y + k, x * y + k],
    explanation: `Volume = length × width × height = ${x} × ${y} × ${k} = ${x * y * k} cm³.`,
  });
  drafts.push({
    topic: geometryTopic, subtopic: "pythagoras", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 G20: Pythagoras theorem (additional Foundation content; also assessable at Higher tier)",
    objective: "Use Pythagoras' theorem to find the hypotenuse.",
    question: `A right-angled triangle has shorter sides ${3 * (i + 1)} cm and ${4 * (i + 1)} cm. Find the hypotenuse.`,
    answer: 5 * (i + 1),
    distractors: [7 * (i + 1), 12 * (i + 1), 25 * (i + 1)],
    explanation: `By Pythagoras, c² = ${9 * (i + 1) ** 2} + ${16 * (i + 1) ** 2} = ${25 * (i + 1) ** 2}. Therefore c = ${5 * (i + 1)} cm.`,
  });

  // Probability and statistics.
  drafts.push({
    topic: probabilityTopic, subtopic: "basic-probability", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.5 Probability: basic probability",
    objective: "Calculate probability from equally likely outcomes.",
    question: `A fair ${n}-sided spinner has ${redSections} red sections. What is the probability of landing on red?`,
    answer: `${redSections}/${n}`,
    distractors: [`${n - redSections}/${n}`, "0", "1"],
    explanation: `Probability = favourable outcomes ÷ total outcomes = ${redSections}/${n}.`,
  });
  drafts.push({
    topic: probabilityTopic, subtopic: "relative-frequency", tier: "Foundation",
    difficulty: "Standard", spec: "AQA 8300 section 3.5 Probability: relative frequency",
    objective: "Estimate an outcome using relative frequency.",
    question: `A biased coin lands on heads ${12 + i} times in ${20 + i} throws. What is the relative frequency of heads? (Give your answer to 2 decimal places.)`,
    answer: ((12 + i) / (20 + i)).toFixed(2),
    distractors: [((8) / (20 + i)).toFixed(2), ((12 + i) / 20).toFixed(2), ((20 + i) / (12 + i)).toFixed(2)],
    explanation: `Relative frequency = number of heads ÷ number of throws = ${12 + i} ÷ ${20 + i} = ${((12 + i) / (20 + i)).toFixed(2)} to 2 decimal places.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "averages-spread", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.6 Statistics: averages",
    objective: "Calculate the mean of a small data set.",
    question: `Find the mean of ${2 + i}, ${4 + i}, ${6 + i} and ${8 + i}.`,
    answer: 5 + i,
    distractors: [6 + i, 4 + i, 20 + i],
    explanation: `Add the values and divide by 4: (${2 + i} + ${4 + i} + ${6 + i} + ${8 + i}) ÷ 4 = ${5 + i}.`,
  });
  drafts.push({
    topic: statisticsTopic, subtopic: "charts-diagrams", tier: "Foundation",
    difficulty: "Foundation", spec: "AQA 8300 section 3.6 Statistics: range and data",
    objective: "Find the range of a data set.",
    question: `A data set has a minimum of ${i + 2} and a maximum of ${i + 14}. What is its range?`,
    answer: 12,
    distractors: [i + 14, i + 2, 16],
    explanation: `Range = maximum − minimum = (${i + 14}) − (${i + 2}) = 12.`,
  });
}

export const AQA_GCSE_MATHS_QUESTIONS: ExamRaceQuestion[] = drafts.map(
  (draft, index) => makeQuestion(index + 1, draft),
);

export const AQA_GCSE_MATHS_QUESTION_COUNT =
  AQA_GCSE_MATHS_QUESTIONS.length;
