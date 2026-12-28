/**
 * Specification map for Pearson Edexcel GCSE Mathematics (1MA1).
 * Source: Pearson specification, Issue 2 (June 2015), pages 3-4 and 13.
 * Official PDF: https://qualifications.pearson.com/content/dam/pdf/GCSE/mathematics/2015/specification-and-sample-assesment/gcse-maths-2015-specification.pdf
 *
 * This map is a planning/validation aid, not a question bank. Foundation and
 * Higher question eligibility must be checked against the detailed statements
 * in the specification before questions are marked release-ready.
 */
export const PEARSON_GCSE_MATHS_1MA1_SPEC = {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "Pearson Edexcel",
  specificationCode: "1MA1",
  specificationTitle: "Pearson Edexcel Level 1/Level 2 GCSE (9-1) in Mathematics",
  specificationIssue: "Issue 2, June 2015",
  firstTeaching: "September 2015",
  firstAssessment: "May/June 2017",
  tiers: ["Foundation", "Higher"],
  assessment: {
    papers: 3,
    durationMinutes: 90,
    marksPerPaper: 80,
    weightingPerPaperPercent: 100 / 3,
    paper1: "Non-calculator",
    paper2: "Calculator",
    paper3: "Calculator",
    allContentCanAppearOnAllPapers: true,
  },
  topicAreas: [
    {
      id: "number",
      title: "Number",
      foundationWeightingPercent: [22, 28],
      higherWeightingPercent: [12, 18],
      contentAreas: [
        "Structure, calculation and place value",
        "Fractions, decimals and percentages",
        "Measures, accuracy, estimation and rounding",
        "Powers, roots and standard form",
      ],
    },
    {
      id: "algebra",
      title: "Algebra",
      foundationWeightingPercent: [17, 23],
      higherWeightingPercent: [27, 33],
      contentAreas: [
        "Notation, expressions, substitution and formulae",
        "Simplifying, expanding and factorising",
        "Equations, inequalities and simultaneous equations",
        "Sequences, functions and graphs",
      ],
    },
    {
      id: "ratio-proportion-rates",
      title: "Ratio, proportion and rates of change",
      foundationWeightingPercent: [22, 28],
      higherWeightingPercent: [17, 23],
      contentAreas: [
        "Ratio notation and sharing in a ratio",
        "Fractions, percentages and proportional reasoning",
        "Direct and inverse proportion",
        "Scale factors, rates and compound measures",
      ],
    },
    {
      id: "geometry-measures",
      title: "Geometry and measures",
      foundationWeightingPercent: [12, 18],
      higherWeightingPercent: [17, 23],
      contentAreas: [
        "Geometric properties, angle facts and constructions",
        "Perimeter, area, volume and measures",
        "Transformations, congruence and similarity",
        "Pythagoras, trigonometry, vectors and circle theorems",
      ],
    },
    {
      id: "probability",
      title: "Probability",
      weightingGroup: "Statistics and Probability",
      foundationWeightingPercent: [12, 18],
      higherWeightingPercent: [12, 18],
      contentAreas: [
        "Theoretical and experimental probability",
        "Combined events and probability diagrams",
      ],
    },
    {
      id: "statistics",
      title: "Statistics",
      weightingGroup: "Statistics and Probability",
      foundationWeightingPercent: [12, 18],
      higherWeightingPercent: [12, 18],
      contentAreas: [
        "Data collection, sampling and representation",
        "Averages and measures of spread",
      ],
    },
  ],
  sourceUrl:
    "https://qualifications.pearson.com/content/dam/pdf/GCSE/mathematics/2015/specification-and-sample-assesment/gcse-maths-2015-specification.pdf",
} as const;
