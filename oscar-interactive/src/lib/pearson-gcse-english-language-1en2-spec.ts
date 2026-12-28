/**
 * Pearson Edexcel GCSE English Language 2.0 (1EN2) specification map.
 * Official sources:
 * - https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Language/2021/specification-and-sample-assessment/9781446966709-gcse-2021-l12-eng-lang-2-0.pdf
 * - https://qualifications.pearson.com/en/qualifications/edexcel-gcses/english-language-2021.html
 * - https://qualifications.pearson.com/en/news-policy/subject-updates/english/minor-updates-to-the-gcse-english-language-1en2-2-0-specification.html
 */
export const PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_SPEC = {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "Pearson Edexcel",
  specificationCode: "1EN2",
  specificationTitle: "Pearson Edexcel Level 1/Level 2 GCSE (9–1) English Language 2.0",
  specificationVersion: "Issue 3, October 2025",
  assessments: {
    paper1: {
      code: "1EN2/01",
      title: "Non-Fiction Texts",
      durationMinutes: 115,
      marks: 80,
      weightingPercent: 50,
      reading: {
        marks: 40,
        sources: ["Two thematically linked, unseen 19th-century non-fiction extracts"],
        assessmentObjectives: ["AO1", "AO2", "AO4"],
      },
      writing: {
        marks: 40,
        task: "One transactional writing task selected from two options",
        assessmentObjectives: ["AO5", "AO6"],
        permittedTextTypes: ["Article", "Blog", "Formal email", "Letter", "Report", "Review", "Text for a speech", "Section for a guide, textbook, leaflet or booklet"],
      },
    },
    paper2: {
      code: "1EN2/02",
      title: "Contemporary Texts",
      durationMinutes: 115,
      marks: 80,
      weightingPercent: 50,
      reading: {
        marks: 40,
        sources: ["Two thematically linked, unseen 20th- or 21st-century extracts: one fiction and one literary non-fiction"],
        assessmentObjectives: ["AO1", "AO2", "AO3"],
        includesSynthesisQuestion: true,
        includesComparisonQuestion: true,
      },
      writing: {
        marks: 40,
        task: "One imaginative writing task selected from two options",
        assessmentObjectives: ["AO5", "AO6"],
        promptsMayInclude: ["An opening line", "A visual stimulus"],
      },
    },
    spokenLanguage: {
      code: "1EN2/03",
      assessment: "Internally assessed under controlled conditions and externally monitored",
      endorsement: true,
      contributesToGcseGrade: false,
      grades: ["Pass", "Merit", "Distinction"],
      task: "Prepared presentation followed by questions and feedback",
      assessmentObjectives: ["AO7", "AO8", "AO9"],
    },
  },
  sourceUrls: {
    specification: "https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Language/2021/specification-and-sample-assessment/9781446966709-gcse-2021-l12-eng-lang-2-0.pdf",
    qualificationPage: "https://qualifications.pearson.com/en/qualifications/edexcel-gcses/english-language-2021.html",
    paper1TextTypes: "https://qualifications.pearson.com/en/news-policy/subject-updates/english/minor-updates-to-the-gcse-english-language-1en2-2-0-specification.html",
  },
} as const;
