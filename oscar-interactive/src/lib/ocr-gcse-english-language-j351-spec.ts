/**
 * OCR GCSE English Language J351 specification map.
 * Official sources:
 * - https://www.ocr.org.uk/qualifications/gcse/english-language-j351-from-2015/specification-at-a-glance/
 * - https://www.ocr.org.uk/qualifications/gcse/english-language-j351-from-2015/assessment/
 * - https://www.ocr.org.uk/Images/628022-assessment-story-exploring-our-question-papers.pdf
 */
export const OCR_GCSE_ENGLISH_LANGUAGE_J351_SPEC = {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "OCR",
  specificationCode: "J351",
  specificationTitle: "OCR GCSE English Language (9–1)",
  assessments: {
    component01: {
      title: "Communicating information and ideas",
      durationMinutes: 120,
      marks: 80,
      weightingPercent: 50,
      reading: {
        marks: 40,
        sourcePeriods: ["19th-century non-fiction", "20th- or 21st-century non-fiction"],
        skills: ["Identify and interpret information", "Synthesise ideas", "Analyse language and structure", "Compare and evaluate writers"],
      },
      writing: {
        marks: 40,
        task: "One original piece of non-fiction writing chosen from two tasks",
        formAudiencePurposeSpecified: true,
        possiblePurposes: ["Describe", "Explain", "Inform", "Instruct", "Argue", "Persuade"],
      },
    },
    component02: {
      title: "Exploring effects and impact",
      durationMinutes: 120,
      marks: 80,
      weightingPercent: 50,
      reading: {
        marks: 40,
        sourcePeriods: ["20th- or 21st-century prose or literary non-fiction"],
        skills: ["Identify and interpret information", "Analyse language and structure in both texts", "Compare and evaluate writers"],
      },
      writing: {
        marks: 40,
        task: "One original creative writing task chosen from two tasks",
        possibleForms: ["Narrative", "Descriptive", "Autobiographical"],
      },
    },
    spokenLanguage: {
      components: ["03", "04"],
      assessment: "Non-examination assessment",
      endorsement: true,
      contributesToGcseGrade: false,
      grades: ["Pass", "Merit", "Distinction", "Not Classified"],
      task: "A presentation followed by questions and feedback",
    },
  },
  assessmentObjectives: {
    AO1: { weightingPercent: 8.75, focus: "Identify and interpret explicit and implicit information; select and synthesise evidence." },
    AO2: { weightingPercent: 18.75, focus: "Analyse how language and structure create effects and influence readers." },
    AO3: { weightingPercent: 7.5, focus: "Compare writers' ideas, perspectives and methods." },
    AO4: { weightingPercent: 15, focus: "Evaluate texts critically using appropriate textual references." },
    AO5: { weightingPercent: 30, focus: "Communicate clearly, effectively and imaginatively for form, purpose and audience; organise ideas." },
    AO6: { weightingPercent: 20, focus: "Use vocabulary and sentence structures accurately, with accurate spelling and punctuation." },
  },
  paperLayoutChanges: {
    effectiveFrom: "June 2026",
    component01: "Relevant extract sections are printed alongside questions 1 and 3.",
    component02: "Relevant extract sections are printed alongside questions 1 to 3.",
  },
  sourceUrls: {
    specificationAtAGlance: "https://www.ocr.org.uk/qualifications/gcse/english-language-j351-from-2015/specification-at-a-glance/",
    assessment: "https://www.ocr.org.uk/qualifications/gcse/english-language-j351-from-2015/assessment/",
    assessmentStory: "https://www.ocr.org.uk/Images/628022-assessment-story-exploring-our-question-papers.pdf",
  },
} as const;
