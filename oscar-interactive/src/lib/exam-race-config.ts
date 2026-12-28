/**
 * Exam Race question-bank configuration.
 *
 * Question targets apply to each qualification + subject + exam-board
 * combination, not to individual topics. Topic tags organise and balance
 * the bank. Questions are original and specification-aligned; never label
 * general revision questions as board-specific.
 */

export type ExamBoard =
  | "AQA"
  | "Pearson Edexcel"
  | "OCR"
  | "WJEC"
  | "Eduqas"
  | "CCEA";

export const EXAM_RACE_QUESTION_TARGET_PER_BOARD_SUBJECT_QUALIFICATION = 400;

export type GcseMathsTopic = {
  id: string;
  name: string;
  subtopics: { id: string; name: string }[];
};

export const GCSE_MATHS_EXAM_BOARDS: ExamBoard[] = [
  "AQA",
  "Pearson Edexcel",
  "OCR",
  "WJEC",
  "Eduqas",
  "CCEA",
];

/**
 * Topic tags organise the 400-question bank for each board. They are not
 * separate 400-question targets. Foundation/Higher eligibility is tagged
 * on each question in the question data.
 */
export const GCSE_MATHS_TOPICS: GcseMathsTopic[] = [
  {
    id: "number",
    name: "Number",
    subtopics: [
      { id: "ordering-place-value", name: "Ordering numbers and place value" },
      { id: "four-operations", name: "Four operations and negative numbers" },
      { id: "factors-multiples-primes", name: "Factors, multiples, primes and HCF/LCM" },
      { id: "powers-roots", name: "Powers, roots and indices" },
      { id: "fractions", name: "Fractions" },
      { id: "decimals", name: "Decimals and recurring decimals" },
      { id: "percentages", name: "Percentages" },
      { id: "standard-form", name: "Standard form" },
      { id: "rounding-estimation", name: "Rounding, bounds and estimation" },
      { id: "surds", name: "Surds (Higher)" },
    ],
  },
  {
    id: "algebra",
    name: "Algebra",
    subtopics: [
      { id: "notation-substitution", name: "Notation and substitution" },
      { id: "simplifying-expressions", name: "Simplifying expressions" },
      { id: "expanding-factorising", name: "Expanding and factorising" },
      { id: "formulae-rearranging", name: "Formulae and rearranging" },
      { id: "linear-equations", name: "Linear equations" },
      { id: "inequalities", name: "Inequalities" },
      { id: "sequences", name: "Sequences" },
      { id: "coordinates-linear-graphs", name: "Coordinates and linear graphs" },
      { id: "quadratics", name: "Quadratic expressions, equations and graphs" },
      { id: "simultaneous-equations", name: "Simultaneous equations (Higher)" },
      { id: "functions-algebraic-fractions", name: "Functions and algebraic fractions (Higher)" },
    ],
  },
  {
    id: "ratio-proportion-rates",
    name: "Ratio, proportion and rates of change",
    subtopics: [
      { id: "ratio-sharing", name: "Ratio and sharing in a ratio" },
      { id: "proportion", name: "Direct and inverse proportion" },
      { id: "best-buys", name: "Best buys and unit pricing" },
      { id: "speed-density-pressure", name: "Speed, density and pressure" },
      { id: "percent-change", name: "Percentage change and compound measures" },
      { id: "growth-decay", name: "Growth and decay (Higher)" },
    ],
  },
  {
    id: "geometry-measures",
    name: "Geometry and measures",
    subtopics: [
      { id: "angles", name: "Angles and angle rules" },
      { id: "polygons", name: "Polygons and properties of shapes" },
      { id: "perimeter-area", name: "Perimeter and area" },
      { id: "circles", name: "Circles: circumference and area" },
      { id: "volume-surface-area", name: "Volume and surface area" },
      { id: "units-measure", name: "Units and measures" },
      { id: "transformations", name: "Transformations" },
      { id: "congruence-similarity", name: "Congruence and similarity" },
      { id: "pythagoras", name: "Pythagoras' theorem" },
      { id: "trigonometry", name: "Right-angled trigonometry" },
      { id: "bearings-constructions", name: "Bearings, constructions and loci" },
      { id: "vectors", name: "Vectors (Higher)" },
    ],
  },
  {
    id: "probability",
    name: "Probability",
    subtopics: [
      { id: "basic-probability", name: "Basic probability and expected outcomes" },
      { id: "relative-frequency", name: "Relative frequency and experiments" },
      { id: "combined-events", name: "Combined events and sample spaces" },
      { id: "tree-diagrams", name: "Tree diagrams" },
      { id: "conditional-probability", name: "Conditional probability (Higher)" },
    ],
  },
  {
    id: "statistics",
    name: "Statistics",
    subtopics: [
      { id: "sampling-data", name: "Sampling and types of data" },
      { id: "averages-spread", name: "Averages and spread" },
      { id: "charts-diagrams", name: "Charts and diagrams" },
      { id: "frequency-tables", name: "Frequency tables and grouped data" },
      { id: "scatter-graphs", name: "Scatter graphs and correlation" },
      { id: "cumulative-frequency", name: "Cumulative frequency and box plots (Higher)" },
      { id: "histograms", name: "Histograms (Higher)" },
    ],
  },
];

export const GCSE_MATHS_SPECIFICATION_REFERENCE = {
  sharedContent:
    "GCSE Mathematics subject content and assessment objectives (DfE), common to the main exam boards",
  aqa: "AQA GCSE Mathematics 8300",
  sourceUrl:
    "https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification/subject-content",
} as const;
