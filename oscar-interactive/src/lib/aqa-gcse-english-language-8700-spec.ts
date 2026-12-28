/**
 * AQA GCSE English Language (8700) specification map.
 * Official sources:
 * - https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification/specification-at-a-glance
 * - https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification/subject-content
 * - https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification/scheme-of-assessment
 */
export const AQA_GCSE_ENGLISH_LANGUAGE_8700_SPEC = {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "AQA",
  specificationCode: "8700",
  specificationTitle: "AQA GCSE English Language",
  specificationVersion: "Version 1.6, March 2026",
  assessments: {
    paper1: {
      title: "Explorations in Creative Reading and Writing",
      durationMinutes: 105,
      marks: 80,
      weightingPercent: 50,
      reading: {
        marks: 40,
        source: "One unseen 20th- or 21st-century literature fiction text",
        questions: [4, 8, 8, 20],
      },
      writing: {
        marks: 40,
        task: "Descriptive or narrative writing",
        contentMarks: 24,
        technicalAccuracyMarks: 16,
      },
    },
    paper2: {
      title: "Writers' Viewpoints and Perspectives",
      durationMinutes: 105,
      marks: 80,
      weightingPercent: 50,
      reading: {
        marks: 40,
        sources: [
          "One unseen 19th-century non-fiction or literary non-fiction text",
          "One unseen 20th- or 21st-century non-fiction or literary non-fiction text",
        ],
        questions: [4, 8, 12, 16],
      },
      writing: {
        marks: 40,
        task: "Writing to present a viewpoint",
        contentMarks: 24,
        technicalAccuracyMarks: 16,
      },
    },
    spokenLanguage: {
      assessment: "Non-examination assessment",
      endorsement: true,
      contributesToGcseGrade: false,
      assessmentObjectives: ["AO7", "AO8", "AO9"],
    },
  },
  assessmentObjectives: {
    reading: ["AO1", "AO2", "AO3", "AO4"],
    writing: ["AO5", "AO6"],
    spokenLanguage: ["AO7", "AO8", "AO9"],
  },
  subjectContent: [
    {
      id: "critical-reading-comprehension",
      title: "Critical reading and comprehension",
      skills: [
        "Identify and interpret explicit and implicit information and ideas",
        "Select and synthesise evidence",
        "Summarise ideas and information",
        "Evaluate writers' choices of vocabulary, form, grammar and structure",
        "Compare texts critically",
      ],
    },
    {
      id: "creative-reading-writing",
      title: "Explorations in creative reading and writing",
      skills: [
        "Analyse narrative and descriptive methods",
        "Analyse language and structure for effect",
        "Evaluate a fiction text critically",
        "Write descriptively and narratively for a specified purpose and audience",
      ],
    },
    {
      id: "viewpoints-perspectives",
      title: "Writers' viewpoints and perspectives",
      skills: [
        "Compare viewpoints and perspectives across linked sources",
        "Analyse how writers convey attitudes and influence readers",
        "Write to present a viewpoint for a specified audience, purpose and form",
      ],
    },
    {
      id: "writing-accuracy-impact",
      title: "Writing accuracy and impact",
      skills: [
        "Organise ideas coherently using structural and grammatical features",
        "Select vocabulary, tone, style and register for audience and purpose",
        "Use rhetorical devices and persuasive methods",
        "Use accurate spelling, punctuation and grammar",
      ],
    },
    {
      id: "spoken-language",
      title: "Spoken language endorsement",
      skills: [
        "Present information and ideas formally",
        "Respond appropriately to questions and feedback",
        "Use spoken Standard English effectively",
      ],
    },
  ],
  sourceUrls: {
    specificationAtAGlance: "https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification/specification-at-a-glance",
    subjectContent: "https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification/subject-content",
    schemeOfAssessment: "https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification/scheme-of-assessment",
  },
} as const;
