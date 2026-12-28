/**
 * Pearson Edexcel GCSE English Language 1EN0 specification map.
 * Official source: Pearson specification, Issue 6 (August 2024).
 * https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Language/2015/specification-and-sample-assesment/gcse-2015-englang-spec.pdf
 * Text-type clarification:
 * https://qualifications.pearson.com/en/news-policy/subject-updates/english/minor-updates-to-the-gcse-english-language-1en0-specification.html
 */
export const PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_SPEC = {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "Pearson Edexcel",
  specificationCode: "1EN0",
  specificationTitle: "Pearson Edexcel Level 1/Level 2 GCSE (9–1) in English Language",
  specificationVersion: "Issue 6, August 2024",
  assessments: {
    paper1: {
      code: "1EN0/01",
      title: "Fiction and Imaginative Writing",
      durationMinutes: 105,
      marks: 64,
      weightingPercent: 40,
      reading: {
        marks: 24,
        source: "One unseen 19th-century fiction extract of approximately 650 words",
        questionMarks: [1, 2, 6, 15],
        assessmentObjectives: ["AO1", "AO2", "AO4"],
      },
      writing: {
        marks: 40,
        task: "One imaginative writing task selected from two options",
        linkedToReadingTheme: true,
        imageStimulusMayBeProvided: true,
        assessmentObjectives: ["AO5", "AO6"],
      },
    },
    paper2: {
      code: "1EN0/02",
      title: "Non-fiction and Transactional Writing",
      durationMinutes: 125,
      marks: 96,
      weightingPercent: 60,
      reading: {
        marks: 56,
        sources: ["Two thematically linked, unseen 20th- or 21st-century non-fiction texts, including literary non-fiction"],
        questionMarks: [2, 2, 15, 1, 1, 15, 6, 14],
        assessmentObjectives: ["AO1", "AO2", "AO3", "AO4"],
      },
      writing: {
        marks: 40,
        task: "One transactional writing task selected from two options",
        linkedToReadingTheme: true,
        permittedTextTypes: ["Article", "Letter", "Review", "Text for a speech", "Section for a guide, textbook, leaflet or booklet"],
        assessmentObjectives: ["AO5", "AO6"],
      },
    },
    spokenLanguage: {
      code: "1EN0/03",
      assessment: "Internally assessed under controlled conditions and externally monitored",
      weightingPercent: 0,
      endorsement: true,
      contributesToGcseGrade: false,
      grades: ["Pass", "Merit", "Distinction", "Not Classified"],
      task: "Prepared presentation followed by questions and feedback",
      maximumDurationMinutes: 10,
      assessmentObjectives: ["AO7", "AO8", "AO9"],
    },
  },
  assessmentObjectives: {
    AO1: { weightingPercent: 9.4, focus: "Identify and interpret explicit and implicit information; select and synthesise evidence." },
    AO2: { weightingPercent: 13.1, focus: "Analyse how writers use language and structure to achieve effects." },
    AO3: { weightingPercent: 8.8, focus: "Compare writers' ideas and perspectives and how they are conveyed." },
    AO4: { weightingPercent: 18.8, focus: "Evaluate texts critically using appropriate textual references." },
    AO5: { weightingPercent: 30, focus: "Communicate clearly, effectively and imaginatively; organise information and ideas." },
    AO6: { weightingPercent: 20, focus: "Use vocabulary and sentence structures effectively, with accurate spelling and punctuation." },
  },
  paper2TransactionalTextTypes: ["Article", "Letter", "Review", "Text for a speech", "Section for a guide, textbook, leaflet or booklet"],
  sourceUrls: {
    specification: "https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Language/2015/specification-and-sample-assesment/gcse-2015-englang-spec.pdf",
    paper2TextTypes: "https://qualifications.pearson.com/en/news-policy/subject-updates/english/minor-updates-to-the-gcse-english-language-1en0-specification.html",
  },
} as const;
