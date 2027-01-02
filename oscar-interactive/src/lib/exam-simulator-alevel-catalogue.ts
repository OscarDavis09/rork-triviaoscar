import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";
import { AQA_ALEVEL_ECONOMICS_FULL_MOCKS } from "./aqa-alevel-economics-7136-mocks";
import { AQA_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./aqa-alevel-maths-7357-mocks";
import { AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS } from "./aqa-alevel-psychology-7182-mocks";
import { AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS } from "./aqa-alevel-sociology-7192-mocks";
import { AQA_ALEVEL_SCIENCE_FULL_MOCKS } from "./aqa-alevel-science-mocks";
import { AQA_ALEVEL_ENGLISH_FULL_MOCKS } from "./aqa-alevel-english-mocks";
import { AQA_ALEVEL_BUSINESS_FULL_MOCKS } from "./aqa-alevel-business-7132-mocks";
import { AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS } from "./aqa-alevel-geography-7037-mocks";
import { AQA_ALEVEL_HISTORY_FULL_MOCKS } from "./aqa-alevel-history-7042-mocks";
import { AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS } from "./aqa-alevel-religious-studies-7062-mocks";
import { AQA_ALEVEL_POLITICS_FULL_MOCKS } from "./aqa-alevel-politics-7152-mocks";
import { AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS } from "./aqa-alevel-computer-science-7517-mocks";
import { CCEA_ALEVEL_BUSINESS_MOCKS } from "./ccea-alevel-business-studies-3210-mocks";
import { CCEA_ALEVEL_BIOLOGY_MOCKS } from "./ccea-alevel-biology-mocks";
import { CCEA_ALEVEL_CHEMISTRY_MOCKS } from "./ccea-alevel-chemistry-mocks";
import { CCEA_ALEVEL_ECONOMICS_MOCKS } from "./ccea-alevel-economics-4410-mocks";
import { CCEA_ALEVEL_MATHEMATICS_MOCKS } from "./ccea-alevel-mathematics-2210-mocks";
import { CCEA_ALEVEL_HISTORY_2019_MOCKS } from "./ccea-alevel-history-2019-mocks";
import { CCEA_ALEVEL_PHYSICS_MOCKS } from "./ccea-alevel-physics-1210-mocks";
import { PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS } from "./pearson-alevel-economics-9ec0-mocks";
import { PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS } from "./pearson-alevel-psychology-9ps0-mocks";
import { PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./pearson-alevel-maths-9ma0-mocks";
import { PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS } from "./pearson-alevel-biology-9bi0-mocks";
import { PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS } from "./pearson-alevel-chemistry-physics-mocks";
import { PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./pearson-alevel-english-language-9en0-mocks";
import { PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS } from "./pearson-alevel-english-literature-9et0-mocks";
import { PEARSON_ALEVEL_BUSINESS_FULL_MOCKS } from "./pearson-alevel-business-9bs0-mocks";
import { PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS } from "./pearson-alevel-geography-9ge0-mocks";
import { PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS } from "./pearson-edexcel-alevel-politics-9pl0-mocks";
import { PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS } from "./pearson-edexcel-alevel-history-9hi0-mocks";
import { OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS } from "./ocr-alevel-maths-h240-mocks";
import { OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS } from "./ocr-alevel-sociology-h580-mocks";
import { OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS } from "./ocr-alevel-maths-h640-mocks";
import { OCR_ALEVEL_SCIENCE_FULL_MOCKS } from "./ocr-alevel-science-mocks";
import { OCR_ALEVEL_ENGLISH_FULL_MOCKS } from "./ocr-alevel-english-mocks";
import { OCR_ALEVEL_BUSINESS_FULL_MOCKS } from "./ocr-alevel-business-h431-mocks";
import { OCR_ALEVEL_ECONOMICS_FULL_MOCKS } from "./ocr-alevel-economics-h460-mocks";
import { OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS } from "./ocr-alevel-geography-h481-mocks";
import { OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS } from "./ocr-alevel-computer-science-h446-mocks";
import { OCR_ALEVEL_HISTORY_H505_MOCKS } from "./ocr-alevel-history-h505-mocks";
import { WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS } from "./wjec-alevel-maths-1300qs-mocks";
import { WJEC_ALEVEL_HISTORY_1100QS_MOCKS } from "./wjec-alevel-history-1100qs-mocks";
import { WJEC_ALEVEL_BUSINESS_MOCKS } from "./wjec-alevel-business-mocks";
import { WJEC_ALEVEL_SOCIOLOGY_MOCKS } from "./wjec-alevel-sociology-1200qs-mocks";
import { WJEC_ALEVEL_ECONOMICS_2520_MOCKS } from "./wjec-alevel-economics-2520-mocks";
import { WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS } from "./wjec-alevel-psychology-1290-mocks";
import { WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS } from "./wjec-alevel-biology-1400qs-mocks";
import { WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS } from "./wjec-alevel-chemistry-physics-1420-1410-mocks";
import { WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./wjec-alevel-english-language-1700qs-mocks";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS } from "./wjec-alevel-english-literature-1720qs-mocks";
import { EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS } from "./eduqas-alevel-physics-a420qs-mocks";
import { EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS } from "./eduqas-alevel-chemistry-a410qs-mocks";
import { EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS } from "./eduqas-alevel-biology-a400qs-mocks";
import { EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS } from "./eduqas-alevel-english-language-a700qs-mocks";
import { EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS } from "./eduqas-alevel-business-a510-mocks";
import { EDUQAS_ALEVEL_SOCIOLOGY_MOCKS } from "./eduqas-alevel-sociology-a200qs-mocks";
import { EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS } from "./eduqas-alevel-geography-a110-mocks";
import { EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS } from "./eduqas-alevel-economics-a520-mocks";
import { EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS } from "./eduqas-alevel-computer-science-a500qs-mocks";

/** Single source of truth for A-level full-mock availability in Exam Paper Practice. */
export const ALEVEL_FULL_MOCKS_BY_BOARD: Record<string, Record<string, OriginalMockBlueprint[]>> = {
  AQA: {
    Mathematics: AQA_ALEVEL_MATHEMATICS_FULL_MOCKS,
    "Computer Science": AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS,
    Psychology: AQA_ALEVEL_PSYCHOLOGY_FULL_MOCKS,
    Sociology: AQA_ALEVEL_SOCIOLOGY_FULL_MOCKS,
    Biology: AQA_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === "Biology"),
    Chemistry: AQA_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === "Chemistry"),
    Physics: AQA_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === "Physics"),
    "English Language": AQA_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.subject === "English Language"),
    "English Literature": AQA_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.subject === "English Literature"),
    Business: AQA_ALEVEL_BUSINESS_FULL_MOCKS,
    Economics: AQA_ALEVEL_ECONOMICS_FULL_MOCKS,
    Geography: AQA_ALEVEL_GEOGRAPHY_FULL_MOCKS,
    History: AQA_ALEVEL_HISTORY_FULL_MOCKS,
    "Religious Studies": AQA_ALEVEL_RELIGIOUS_STUDIES_FULL_MOCKS,
    Politics: AQA_ALEVEL_POLITICS_FULL_MOCKS,
  },
  "Pearson Edexcel": {
    Economics: PEARSON_ALEVEL_ECONOMICS_FULL_MOCKS,
    Psychology: PEARSON_ALEVEL_PSYCHOLOGY_FULL_MOCKS,
    Mathematics: PEARSON_ALEVEL_MATHEMATICS_FULL_MOCKS,
    Biology: PEARSON_ALEVEL_BIOLOGY_FULL_MOCKS,
    Chemistry: PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.filter(paper => paper.subject === "Chemistry"),
    Physics: PEARSON_ALEVEL_CHEMISTRY_PHYSICS_FULL_MOCKS.filter(paper => paper.subject === "Physics"),
    "English Language": PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS,
    "English Literature": PEARSON_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS,
    Business: PEARSON_ALEVEL_BUSINESS_FULL_MOCKS,
    Geography: PEARSON_ALEVEL_GEOGRAPHY_FULL_MOCKS,
    Politics: PEARSON_EDEXCEL_ALEVEL_POLITICS_FULL_MOCKS,
    History: PEARSON_EDEXCEL_ALEVEL_HISTORY_9HI0_MOCKS,
  },
  OCR: {
    Economics: OCR_ALEVEL_ECONOMICS_FULL_MOCKS,
    Sociology: OCR_ALEVEL_SOCIOLOGY_FULL_MOCKS,
    Mathematics: [...OCR_ALEVEL_MATHEMATICS_H240_FULL_MOCKS, ...OCR_B_ALEVEL_MATHEMATICS_H640_FULL_MOCKS],
    Biology: OCR_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === "Biology"),
    Chemistry: OCR_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === "Chemistry"),
    Physics: OCR_ALEVEL_SCIENCE_FULL_MOCKS.filter(paper => paper.subject === "Physics"),
    "English Language": OCR_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.subject === "English Language"),
    "English Literature": OCR_ALEVEL_ENGLISH_FULL_MOCKS.filter(paper => paper.subject === "English Literature"),
    Business: OCR_ALEVEL_BUSINESS_FULL_MOCKS,
    Geography: OCR_ALEVEL_GEOGRAPHY_FULL_MOCKS,
    "Computer Science": OCR_ALEVEL_COMPUTER_SCIENCE_H446_MOCKS,
    History: OCR_ALEVEL_HISTORY_H505_MOCKS,
  },
  WJEC: {
    History: WJEC_ALEVEL_HISTORY_1100QS_MOCKS,
    Mathematics: WJEC_ALEVEL_MATHEMATICS_FULL_MOCKS,
    Biology: WJEC_ALEVEL_BIOLOGY_FULL_MOCK_UNITS,
    Chemistry: WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.filter(paper => paper.subject === "Chemistry"),
    Physics: WJEC_ALEVEL_CHEMISTRY_PHYSICS_UNITS.filter(paper => paper.subject === "Physics"),
    "English Language": WJEC_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS,
    "English Literature": WJEC_ALEVEL_ENGLISH_LITERATURE_FULL_MOCKS,
    Business: WJEC_ALEVEL_BUSINESS_MOCKS,
    Sociology: WJEC_ALEVEL_SOCIOLOGY_MOCKS,
    Economics: WJEC_ALEVEL_ECONOMICS_2520_MOCKS,
    Psychology: WJEC_ALEVEL_PSYCHOLOGY_1290_MOCKS,
  },
  Eduqas: {
    "Computer Science": EDUQAS_ALEVEL_COMPUTER_SCIENCE_A500QS_MOCKS,
    Biology: EDUQAS_ALEVEL_BIOLOGY_FULL_MOCKS,
    Chemistry: EDUQAS_ALEVEL_CHEMISTRY_FULL_MOCKS,
    Physics: EDUQAS_ALEVEL_PHYSICS_FULL_MOCKS,
    "English Language": EDUQAS_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS,
    Business: EDUQAS_ALEVEL_BUSINESS_FULL_MOCKS,
    Sociology: EDUQAS_ALEVEL_SOCIOLOGY_MOCKS,
    Geography: EDUQAS_ALEVEL_GEOGRAPHY_A110_MOCKS,
    Economics: EDUQAS_ALEVEL_ECONOMICS_A520_MOCKS,
  },
  CCEA: {
    History: CCEA_ALEVEL_HISTORY_2019_MOCKS,
    Mathematics: CCEA_ALEVEL_MATHEMATICS_MOCKS,
    Physics: CCEA_ALEVEL_PHYSICS_MOCKS,
    Biology: CCEA_ALEVEL_BIOLOGY_MOCKS,
    Chemistry: CCEA_ALEVEL_CHEMISTRY_MOCKS,
    Business: CCEA_ALEVEL_BUSINESS_MOCKS,
    Economics: CCEA_ALEVEL_ECONOMICS_MOCKS,
  },
};
