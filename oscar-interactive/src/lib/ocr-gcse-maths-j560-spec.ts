/**
 * Specification map for OCR GCSE Mathematics (9-1), J560.
 * Sources:
 * - OCR specification at a glance: https://www.ocr.org.uk/qualifications/gcse/mathematics-j560-from-2015/specification-at-a-glance/
 * - OCR Exploring our question papers, Version 4 (2023), page 8:
 *   https://www.ocr.org.uk/Images/599809-exploring-our-question-papers.pdf
 *
 * The OCR specification presents three cumulative content columns:
 * initial learning, Foundation tier and Higher tier. This map records the
 * twelve official topic areas and published content-weighting targets.
 */
export const OCR_GCSE_MATHS_J560_SPEC = {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "OCR",
  specificationCode: "J560",
  specificationTitle: "OCR GCSE (9–1) in Mathematics",
  tiers: ["Foundation", "Higher"],
  assessment: {
    papersPerTier: 3,
    marksPerPaper: 100,
    durationMinutes: 90,
    weightingPerPaperPercent: 100 / 3,
    foundationPapers: ["J560/01 calculator", "J560/02 non-calculator", "J560/03 calculator"],
    higherPapers: ["J560/04 calculator", "J560/05 non-calculator", "J560/06 calculator"],
    allTopicsCanAppearOnAnyPaper: true,
  },
  contentWeightings: {
    Foundation: {
      number: 25,
      algebra: 20,
      ratioProportionRates: 25,
      geometryMeasures: 15,
      statisticsAndProbabilityCombined: 15,
    },
    Higher: {
      number: 15,
      algebra: 30,
      ratioProportionRates: 20,
      geometryMeasures: 20,
      statisticsAndProbabilityCombined: 15,
    },
    tolerancePercentagePoints: 3,
  },
  topicAreas: [
    {
      id: "number-operations-integers",
      title: "Number operations and integers",
      contentAreas: ["Calculations with integers", "Whole number theory", "Combining arithmetic operations", "Inverse operations"],
    },
    {
      id: "fractions-decimals-percentages",
      title: "Fractions, decimals and percentages",
      contentAreas: ["Fractions", "Decimal fractions", "Percentages", "Ordering fractions, decimals and percentages"],
    },
    {
      id: "indices-surds",
      title: "Indices and surds",
      contentAreas: ["Powers and roots", "Standard form", "Exact calculations"],
    },
    {
      id: "approximation-estimation",
      title: "Approximation and estimation",
      contentAreas: ["Rounding", "Estimation", "Upper and lower bounds"],
    },
    {
      id: "ratio-proportion-rates",
      title: "Ratio, proportion and rates of change",
      contentAreas: ["Calculations with ratio", "Direct and inverse proportion", "Discrete growth and decay"],
    },
    {
      id: "algebra",
      title: "Algebra",
      contentAreas: ["Algebraic expressions", "Algebraic formulae", "Algebraic equations", "Algebraic inequalities", "Language of functions", "Sequences"],
    },
    {
      id: "graphs-equations-functions",
      title: "Graphs of equations and functions",
      contentAreas: ["Graphs of equations and functions", "Straight line graphs", "Transformations of curves and their equations", "Interpreting graphs"],
    },
    {
      id: "basic-geometry",
      title: "Basic geometry",
      contentAreas: ["Conventions, notation and terms", "Ruler and compass constructions", "Angles", "Properties of polygons", "Circles", "Three-dimensional shapes"],
    },
    {
      id: "congruence-similarity",
      title: "Congruence and similarity",
      contentAreas: ["Plane isometric transformations", "Congruence", "Plane vector geometry", "Similarity"],
    },
    {
      id: "mensuration",
      title: "Mensuration",
      contentAreas: ["Units and measurement", "Perimeter calculations", "Area calculations", "Volume and surface area calculations", "Triangle mensuration"],
    },
    {
      id: "probability",
      title: "Probability",
      contentAreas: ["Basic probability and experiments", "Combined events and probability diagrams"],
    },
    {
      id: "statistics",
      title: "Statistics",
      contentAreas: ["Sampling", "Interpreting and representing data", "Analysing data"],
    },
  ],
  sourceUrls: {
    specificationAtAGlance: "https://www.ocr.org.uk/qualifications/gcse/mathematics-j560-from-2015/specification-at-a-glance/",
    assessmentWeightings: "https://www.ocr.org.uk/Images/599809-exploring-our-question-papers.pdf",
  },
} as const;
