/**
 * Exam Race question-bank configuration.
 *
 * GCSE Mathematics subject content is common across the main awarding
 * organisations in England, Wales and Northern Ireland. Questions still
 * carry a board/specification tag where board-specific wording, tiering or
 * coverage matters. Never label a general question as board-specific.
 */

export type ExamBoard =
  | "AQA"
  | "Pearson Edexcel"
  | "OCR"
  | "WJEC / Eduqas"
  | "CCEA";

export type GcseMathsTopic = {
  id: string;
  name: string;
  subtopics: { id: string; name: string }[];
};

export const GCSE_MATHS_EXAM_BOARDS: ExamBoard[] = [
  "AQA",
  "Pearson Edexcel",
  "OCR",
  "WJEC / Eduqas",
  "CCEA",
];

/**
 * Detailed topic units are the level at which the 200-question target applies.
 * The six parent areas follow the shared GCSE Mathematics subject content.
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

export const GCSE_MATHS_QUESTION_TARGET_PER_SUBTOPIC = 200;

export const GCSE_MATHS_SPECIFICATION_REFERENCE = {
  sharedContent:
    "GCSE Mathematics subject content and assessment objectives (DfE), common to the main exam boards",
  aqa: "AQA GCSE Mathematics 8300",
  sourceUrl:
    "https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification/subject-content",
} as const;
