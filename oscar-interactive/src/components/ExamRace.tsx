
import { useEffect, useMemo, useState } from "react";
import type { SiteContentData } from "@/lib/content";
import { AQA_GCSE_MATHS_QUESTIONS } from "@/lib/gcse-maths-aqa-8300";
import { PEARSON_GCSE_MATHS_1MA1_QUESTIONS } from "@/lib/gcse-maths-pearson-1ma1";
import { PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS } from "@/lib/pearson-alevel-chemistry-9ch0";
import { PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS } from "@/lib/pearson-alevel-physics-9ph0";
import { PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS } from "@/lib/pearson-alevel-biology-9bi0-9bn0";
import { PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS } from "@/lib/pearson-alevel-maths-9ma0";
import { PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS } from "@/lib/pearson-alevel-english-language-9en0";
import { PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS } from "@/lib/pearson-alevel-english-literature-9et0";
import { OCR_GCSE_MATHS_J560_QUESTIONS } from "@/lib/ocr-gcse-maths-j560";
import { AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS } from "@/lib/aqa-gcse-english-language-8700";
import { AQA_GCSE_BIOLOGY_8461_QUESTIONS } from "@/lib/aqa-gcse-biology-8461";
import { AQA_ALEVEL_BIOLOGY_7402_QUESTIONS } from "@/lib/aqa-alevel-biology-7402";
import { AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS } from "@/lib/aqa-alevel-chemistry-7405";
import { AQA_ALEVEL_PHYSICS_7408_QUESTIONS } from "@/lib/aqa-alevel-physics-7408";
import { AQA_ALEVEL_MATHS_7357_QUESTIONS } from "@/lib/aqa-alevel-maths-7357";
import { AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS } from "@/lib/aqa-alevel-english-language-7702";
import { AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS } from "@/lib/aqa-alevel-english-literature-7712-7717";
import { AQA_GCSE_CHEMISTRY_8462_QUESTIONS } from "@/lib/aqa-gcse-chemistry-8462";
import { AQA_GCSE_PHYSICS_8463_QUESTIONS } from "@/lib/aqa-gcse-physics-8463";
import { AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS } from "@/lib/aqa-gcse-english-literature-8702";
import { OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS } from "@/lib/ocr-gcse-english-language-j351";
import { OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS } from "@/lib/ocr-gcse-english-literature-j352";
import { OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS } from "@/lib/ocr-gcse-biology-j247-j257";
import { OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS } from "@/lib/ocr-gcse-chemistry-j248-j258";
import { OCR_GCSE_PHYSICS_J249_J259_QUESTIONS } from "@/lib/ocr-gcse-physics-j249-j259";
import { OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS } from "@/lib/ocr-alevel-english-language-h470";
import { OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS } from "@/lib/ocr-alevel-biology-h420-h422";
import { OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS } from "@/lib/ocr-alevel-chemistry-h432-h433";
import { OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS } from "@/lib/ocr-alevel-physics-h556-h557";
import { OCR_ALEVEL_MATHS_H240_H640_QUESTIONS } from "@/lib/ocr-alevel-maths-h240-h640";
import { OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS } from "@/lib/ocr-alevel-english-literature-h472";
import { WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS } from "@/lib/wjec-gcse-biology-3400qs";
import { WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS } from "@/lib/wjec-gcse-chemistry-3410qs";
import { WJEC_GCSE_PHYSICS_3420QS_QUESTIONS } from "@/lib/wjec-gcse-physics-3420qs";
import { WJEC_GCSE_MATHS_3320QD_QUESTIONS } from "@/lib/wjec-gcse-maths-3320qd";
import { WJEC_ALEVEL_MATHS_1300QS_QUESTIONS } from "@/lib/wjec-alevel-maths-1300qs";
import { WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS } from "@/lib/wjec-alevel-biology-1400qs";
import { WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS } from "@/lib/wjec-alevel-chemistry-1410qs";
import { WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS } from "@/lib/wjec-alevel-physics-1420qs";
import { WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS } from "@/lib/wjec-alevel-english-language-1700qs";
import { WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS } from "@/lib/wjec-alevel-english-literature-1720qs";
import { EDUQAS_GCSE_MATHS_C300QS_QUESTIONS } from "@/lib/eduqas-gcse-maths-c300qs";
import { EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS } from "@/lib/eduqas-alevel-biology-a400qs";
import { EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS } from "@/lib/eduqas-alevel-chemistry-a410qs";
import { EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS } from "@/lib/eduqas-alevel-physics-a420qs";
import { EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS } from "@/lib/eduqas-alevel-english-language-a700qs";
import { EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS } from "@/lib/eduqas-alevel-english-literature-a720qs";
import { EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS } from "@/lib/eduqas-gcse-english-language-c700qs";
import { EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS } from "@/lib/eduqas-gcse-english-literature-c720qs";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS } from "@/lib/pearson-gcse-english-language-1en0";
import { PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS } from "@/lib/pearson-gcse-english-language-1en2";
import { PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS } from "@/lib/pearson-gcse-biology-1bi0";
import { PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS } from "@/lib/pearson-gcse-chemistry-1ch0";
import { PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS } from "@/lib/pearson-gcse-physics-1ph0";
import { PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS } from "@/lib/pearson-gcse-english-literature-1et0";
import { getVerifiedBankStatus } from "@/lib/exam-race-question-bank";
import { EXAM_RACE_QUESTIONS_PER_ROUND, selectExamRaceRound, selectIncorrectQuestions } from "@/lib/exam-race-round";
import { calculateExamRaceScore } from "@/lib/exam-race-scoring";
import { shuffleQuestionAnswers } from "@/lib/exam-race-answers";
import { EXAM_RACE_CATALOG_READY, EXAM_RACE_CATALOG_TOTAL, EXAM_RACE_CATALOG_REMAINING, EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED, EXAM_RACE_CATALOG_NOT_OFFERED, EXAM_RACE_CATALOG_ELIGIBLE } from "@/lib/exam-race-bank-catalog";

type Question = {
  id?: string;
  subject: string;
  level: "GCSE" | "A-level";
  examBoard?: string;
  topic?: string;
  subtopic?: string;
  tier?: string;
  difficulty?: string;
  learningObjective?: string;
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

const seenQuestionsStorageKey = (level: Question["level"], subject: string, board: string) =>
  `exam-race-seen-v2:${level}:${subject}:${board}`;

const readStoredQuestionKeys = (storage: Storage, key: string): string[] => {
  try {
    const stored: unknown = JSON.parse(storage.getItem(key) || "[]");
    return Array.isArray(stored) && stored.every((item) => typeof item === "string") ? stored : [];
  } catch {
    return [];
  }
};

const readSeenQuestions = (level: Question["level"], subject: string, board: string): string[] => {
  const key = seenQuestionsStorageKey(level, subject, board);
  let local: string[] = [];
  let session: string[] = [];
  try {
    local = readStoredQuestionKeys(localStorage, key);
  } catch {
    // localStorage may be unavailable during server rendering or in restricted browsers.
  }
  try {
    session = readStoredQuestionKeys(sessionStorage, key);
  } catch {
    // sessionStorage is an optional fallback.
  }
  return [...new Set([...local, ...session])];
};

const markQuestionSeen = (level: Question["level"], subject: string, board: string, question: Question) => {
  const seen = new Set(readSeenQuestions(level, subject, board));
  seen.add(question.id || question.question);
  const value = JSON.stringify([...seen]);
  try {
    localStorage.setItem(seenQuestionsStorageKey(level, subject, board), value);
  } catch {
    try {
      sessionStorage.setItem(seenQuestionsStorageKey(level, subject, board), value);
    } catch {
      // The game remains playable if both browser storage options are unavailable.
    }
  }
};

export const GENERAL_EXAM_RACE_QUESTIONS: Question[] = [
  // GCSE
  { subject: "Maths", level: "GCSE", question: "What is 15% of 200?", answers: ["20", "25", "30", "35"], correct: 2, explanation: "15% of 200 = 0.15 × 200 = 30." },
  { subject: "Maths", level: "GCSE", question: "Solve: 3x + 7 = 22.", answers: ["3", "5", "7", "9"], correct: 1, explanation: "Subtract 7, then divide by 3. x = 5." },
  { subject: "English", level: "GCSE", question: "What is a metaphor?", answers: ["A direct comparison", "An exaggeration", "A sound word", "A repeated vowel"], correct: 0, explanation: "A metaphor describes something as something else to create meaning." },
  { subject: "English", level: "GCSE", question: "Which word is an adjective?", answers: ["Quickly", "Beautiful", "Running", "Happiness"], correct: 1, explanation: "Beautiful is an adjective because it describes a noun." },
  { subject: "Biology", level: "GCSE", question: "Where does aerobic respiration mainly take place?", answers: ["Nucleus", "Ribosome", "Mitochondria", "Cell membrane"], correct: 2, explanation: "Aerobic respiration takes place mainly in the mitochondria." },
  { subject: "Biology", level: "GCSE", question: "What is the function of red blood cells?", answers: ["Fight infection", "Carry oxygen", "Clot blood", "Produce hormones"], correct: 1, explanation: "Haemoglobin in red blood cells binds to and transports oxygen." },
  { subject: "Chemistry", level: "GCSE", question: "What is the chemical symbol for sodium?", answers: ["S", "So", "Na", "N"], correct: 2, explanation: "Sodium has the chemical symbol Na." },
  { subject: "Chemistry", level: "GCSE", question: "What is the pH of a neutral solution at room temperature?", answers: ["0", "5", "7", "14"], correct: 2, explanation: "A neutral solution has a pH of 7." },
  { subject: "Physics", level: "GCSE", question: "What is the unit of electrical current?", answers: ["Volt", "Ampere", "Ohm", "Watt"], correct: 1, explanation: "Electrical current is measured in amperes (A)." },
  { subject: "Physics", level: "GCSE", question: "What is the equation for speed?", answers: ["Distance ÷ time", "Mass × acceleration", "Force ÷ area", "Energy × time"], correct: 0, explanation: "Speed = distance travelled divided by time taken." },

  // A-level
  { subject: "Maths", level: "A-level", question: "Differentiate y = 3x² + 4x.", answers: ["6x + 4", "3x + 4", "6x² + 4", "3x² + 4"], correct: 0, explanation: "Using the power rule, dy/dx = 6x + 4." },
  { subject: "Maths", level: "A-level", question: "What is the integral of 2x?", answers: ["2", "x² + C", "2x² + C", "x + C"], correct: 1, explanation: "Integrating 2x gives x² + C." },
  { subject: "English", level: "A-level", question: "What is dramatic irony?", answers: ["The audience knows more than a character", "A humorous metaphor", "An unexpected rhyme", "A change in narrator"], correct: 0, explanation: "Dramatic irony occurs when the audience knows something a character does not." },
  { subject: "English", level: "A-level", question: "What is a semantic field?", answers: ["A type of rhyme", "A group of related words", "A narrative viewpoint", "A sentence structure"], correct: 1, explanation: "A semantic field is a group of words linked by meaning." },
  { subject: "Biology", level: "A-level", question: "Which enzyme joins Okazaki fragments?", answers: ["Amylase", "DNA ligase", "Lipase", "Catalase"], correct: 1, explanation: "DNA ligase joins Okazaki fragments during DNA replication." },
  { subject: "Biology", level: "A-level", question: "What is the role of ATP in cells?", answers: ["Store genetic information", "Provide immediate energy", "Transport oxygen", "Digest proteins"], correct: 1, explanation: "ATP acts as an immediate energy source for cellular processes." },
  { subject: "Chemistry", level: "A-level", question: "What is the oxidation state of sulfur in H₂SO₄?", answers: ["+2", "+4", "+6", "-2"], correct: 2, explanation: "Two hydrogen atoms total +2 and four oxygens total -8, so sulfur is +6." },
  { subject: "Chemistry", level: "A-level", question: "What is the shape of a methane molecule?", answers: ["Linear", "Trigonal planar", "Tetrahedral", "Pyramidal"], correct: 2, explanation: "Four bonding pairs repel equally, giving methane a tetrahedral shape." },
  { subject: "Physics", level: "A-level", question: "What is the SI unit of magnetic flux density?", answers: ["Tesla", "Weber", "Henry", "Farad"], correct: 0, explanation: "Magnetic flux density is measured in teslas (T)." },
  { subject: "Physics", level: "A-level", question: "What is the gradient of a displacement-time graph?", answers: ["Acceleration", "Velocity", "Force", "Momentum"], correct: 1, explanation: "The gradient of a displacement-time graph gives velocity." },

  // Additional GCSE questions
  { subject: "Maths", level: "GCSE", question: "A jacket costs £80 and is reduced by 25%. What is the sale price?", answers: ["£55", "£60", "£65", "£70"], correct: 1, explanation: "25% of £80 is £20. Subtract the reduction: £80 − £20 = £60." },
  { subject: "Maths", level: "GCSE", question: "What is the area of a triangle with base 10 cm and height 6 cm?", answers: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], correct: 1, explanation: "Area of a triangle = ½ × base × perpendicular height = ½ × 10 × 6 = 30 cm²." },
  { subject: "Maths", level: "GCSE", question: "Simplify 4a + 3b − a + 2b.", answers: ["3a + 5b", "5a + 3b", "3a + b", "7ab"], correct: 0, explanation: "Collect like terms: 4a − a = 3a and 3b + 2b = 5b." },
  { subject: "Maths", level: "GCSE", question: "A fair six-sided die is rolled. What is the probability of rolling an even number?", answers: ["1/6", "1/3", "1/2", "2/3"], correct: 2, explanation: "The even outcomes are 2, 4 and 6: three outcomes out of six, so 3/6 = 1/2." },
  { subject: "Maths", level: "GCSE", question: "What is the value of 2³ × 2²?", answers: ["2⁵", "2⁶", "4⁵", "2"], correct: 0, explanation: "When multiplying powers with the same base, add the indices: 2³ × 2² = 2⁵." },
  { subject: "Maths", level: "GCSE", question: "The angles in a triangle are 48°, 67° and x°. Find x.", answers: ["55°", "65°", "75°", "85°"], correct: 1, explanation: "Angles in a triangle sum to 180°. Therefore x = 180 − 48 − 67 = 65°." },
  { subject: "Maths", level: "GCSE", question: "Write 0.00042 in standard form.", answers: ["4.2 × 10⁻³", "4.2 × 10⁻⁴", "42 × 10⁻⁴", "4.2 × 10⁴"], correct: 1, explanation: "Move the decimal point four places right to make 4.2, so the power is 10⁻⁴." },
  { subject: "Maths", level: "GCSE", question: "A car travels 150 km in 2.5 hours. What is its average speed?", answers: ["50 km/h", "55 km/h", "60 km/h", "65 km/h"], correct: 2, explanation: "Average speed = distance ÷ time = 150 ÷ 2.5 = 60 km/h." },

  { subject: "English", level: "GCSE", question: "What is personification?", answers: ["Giving human qualities to something non-human", "Repeating a consonant sound", "A comparison using 'like' or 'as'", "An extreme exaggeration"], correct: 0, explanation: "Personification gives human actions, feelings or qualities to animals, objects or ideas." },
  { subject: "English", level: "GCSE", question: "Which technique is used in the phrase 'silver stars shimmer'?", answers: ["Assonance", "Alliteration", "Onomatopoeia", "Oxymoron"], correct: 1, explanation: "The repeated initial 's' sound is alliteration." },
  { subject: "English", level: "GCSE", question: "What is the purpose of a rhetorical question?", answers: ["To request detailed information", "To introduce a quotation", "To make the reader consider a point", "To show a character is confused"], correct: 2, explanation: "A rhetorical question is asked for effect rather than to receive an answer, often encouraging reflection." },
  { subject: "English", level: "GCSE", question: "Which word is a verb in the sentence 'The exhausted runner stumbled home'?", answers: ["exhausted", "runner", "stumbled", "home"], correct: 2, explanation: "'Stumbled' is the verb: it describes the action performed by the subject." },
  { subject: "English", level: "GCSE", question: "What is a simile?", answers: ["A comparison using 'like' or 'as'", "A direct statement that something is something else", "A repeated phrase", "A contradiction in terms"], correct: 0, explanation: "A simile compares two things explicitly, commonly using 'like' or 'as'." },
  { subject: "English", level: "GCSE", question: "What does pathetic fallacy involve?", answers: ["A narrator who cannot be trusted", "Weather or nature reflecting a mood", "A sudden change in tense", "A humorous ending"], correct: 1, explanation: "Pathetic fallacy gives the natural world or weather human emotions, often reflecting the atmosphere." },
  { subject: "English", level: "GCSE", question: "Which sentence uses a subordinate clause?", answers: ["The bell rang.", "Maya ran and Sam walked.", "Although it was raining, we continued.", "The bright, yellow sun shone."], correct: 2, explanation: "'Although it was raining' is a subordinate clause because it depends on the main clause to complete its meaning." },
  { subject: "English", level: "GCSE", question: "What is the effect of using a short sentence after a long description?", answers: ["It always creates comedy", "It can create emphasis or tension", "It removes the narrative voice", "It changes the point of view"], correct: 1, explanation: "A short sentence can stand out after longer sentences, creating emphasis, pace or tension depending on context." },

  { subject: "Biology", level: "GCSE", question: "Which part of a plant cell contains chlorophyll?", answers: ["Nucleus", "Chloroplast", "Vacuole", "Cell wall"], correct: 1, explanation: "Chlorophyll is the green pigment in chloroplasts that absorbs light energy for photosynthesis." },
  { subject: "Biology", level: "GCSE", question: "What are the products of photosynthesis?", answers: ["Glucose and oxygen", "Carbon dioxide and water", "Glucose and carbon dioxide", "Oxygen and water"], correct: 0, explanation: "Photosynthesis uses carbon dioxide and water to produce glucose and oxygen, using light energy." },
  { subject: "Biology", level: "GCSE", question: "Which blood vessels carry blood away from the heart?", answers: ["Veins", "Capillaries", "Arteries", "Alveoli"], correct: 2, explanation: "Arteries carry blood away from the heart. Their thick, elastic walls withstand high pressure." },
  { subject: "Biology", level: "GCSE", question: "What is the role of enzymes in digestion?", answers: ["They absorb nutrients", "They speed up the breakdown of large molecules", "They transport oxygen", "They produce bile"], correct: 1, explanation: "Digestive enzymes are biological catalysts that break large, insoluble molecules into smaller, soluble ones." },
  { subject: "Biology", level: "GCSE", question: "Where does gas exchange take place in the lungs?", answers: ["Bronchi", "Trachea", "Alveoli", "Diaphragm"], correct: 2, explanation: "Gas exchange occurs in the alveoli, which have thin walls and a large surface area." },
  { subject: "Biology", level: "GCSE", question: "What is a gene?", answers: ["A section of DNA that codes for a protein or functional product", "A type of cell", "A whole chromosome", "A chemical used in respiration"], correct: 0, explanation: "A gene is a section of DNA containing instructions for a protein or functional RNA product." },
  { subject: "Biology", level: "GCSE", question: "Which process produces genetically identical cells for growth and repair?", answers: ["Meiosis", "Fertilisation", "Mitosis", "Diffusion"], correct: 2, explanation: "Mitosis produces two genetically identical daughter cells with the same chromosome number as the parent cell." },
  { subject: "Biology", level: "GCSE", question: "What is the main function of the small intestine?", answers: ["Produce red blood cells", "Absorb digested nutrients", "Store urine", "Filter air"], correct: 1, explanation: "The small intestine absorbs digested nutrients into the blood; its villi provide a large surface area." },

  { subject: "Chemistry", level: "GCSE", question: "What is the formula for water?", answers: ["HO", "H₂O", "H₂O₂", "OH₂₂"], correct: 1, explanation: "A water molecule contains two hydrogen atoms bonded to one oxygen atom: H₂O." },
  { subject: "Chemistry", level: "GCSE", question: "What is formed when an acid reacts with a metal?", answers: ["Salt and hydrogen", "Salt and oxygen", "Water and carbon dioxide", "Only water"], correct: 0, explanation: "Acid + metal → salt + hydrogen gas." },
  { subject: "Chemistry", level: "GCSE", question: "Which subatomic particle has a negative charge?", answers: ["Proton", "Neutron", "Electron", "Nucleus"], correct: 2, explanation: "Electrons have a relative charge of −1; protons are +1 and neutrons are neutral." },
  { subject: "Chemistry", level: "GCSE", question: "What is the relative charge of a neutron?", answers: ["−1", "0", "+1", "+2"], correct: 1, explanation: "A neutron has no electrical charge, so its relative charge is zero." },
  { subject: "Chemistry", level: "GCSE", question: "What type of bonding occurs between oppositely charged ions?", answers: ["Covalent", "Metallic", "Ionic", "Hydrogen"], correct: 2, explanation: "Ionic bonding is the electrostatic attraction between oppositely charged ions." },
  { subject: "Chemistry", level: "GCSE", question: "Which gas turns limewater cloudy?", answers: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"], correct: 2, explanation: "Carbon dioxide reacts with limewater to form insoluble calcium carbonate, making it cloudy." },
  { subject: "Chemistry", level: "GCSE", question: "What happens to particles when a substance is heated?", answers: ["They usually gain kinetic energy", "They lose all mass", "They stop moving", "Their nuclei split"], correct: 0, explanation: "Heating usually increases particles' average kinetic energy, so they move or vibrate faster." },
  { subject: "Chemistry", level: "GCSE", question: "What is the formula of carbon dioxide?", answers: ["CO", "CO₂", "C₂O", "C₂O₂"], correct: 1, explanation: "Carbon dioxide contains one carbon atom and two oxygen atoms, giving the formula CO₂." },

  { subject: "Physics", level: "GCSE", question: "What is the unit of force?", answers: ["Joule", "Newton", "Watt", "Pascal"], correct: 1, explanation: "Force is measured in newtons (N)." },
  { subject: "Physics", level: "GCSE", question: "Which equation links force, mass and acceleration?", answers: ["F = m × a", "F = m ÷ a", "F = a ÷ m", "F = m + a"], correct: 0, explanation: "Newton's second law states that resultant force equals mass multiplied by acceleration." },
  { subject: "Physics", level: "GCSE", question: "What happens to current in a series circuit?", answers: ["It is the same at every point", "It is divided between components", "It is zero after each resistor", "It doubles after a lamp"], correct: 0, explanation: "In a series circuit there is only one path, so the current is the same through every component." },
  { subject: "Physics", level: "GCSE", question: "Which type of energy store increases when an object is lifted?", answers: ["Chemical", "Gravitational potential", "Nuclear", "Elastic"], correct: 1, explanation: "Lifting an object increases its gravitational potential energy store." },
  { subject: "Physics", level: "GCSE", question: "What is the approximate speed of sound in air?", answers: ["3 m/s", "30 m/s", "330 m/s", "3,000 m/s"], correct: 2, explanation: "The speed of sound in air is approximately 330–343 m/s, depending on conditions." },
  { subject: "Physics", level: "GCSE", question: "What is the equation for density?", answers: ["Mass × volume", "Mass ÷ volume", "Volume ÷ mass", "Weight ÷ distance"], correct: 1, explanation: "Density = mass ÷ volume. A common unit is kg/m³." },
  { subject: "Physics", level: "GCSE", question: "What happens to the resistance of a typical metal wire as its temperature increases?", answers: ["It usually increases", "It always becomes zero", "It usually decreases to zero", "It stays exactly constant"], correct: 0, explanation: "As a metal heats up, its ions vibrate more, making it harder for electrons to flow and increasing resistance." },
  { subject: "Physics", level: "GCSE", question: "Which radiation is the most ionising?", answers: ["Alpha", "Beta", "Gamma", "Visible light"], correct: 0, explanation: "Alpha radiation is the most ionising of the three common nuclear radiations, although it is the least penetrating." },

  // Additional A-level questions
  { subject: "Maths", level: "A-level", question: "Differentiate y = sin x.", answers: ["cos x", "−cos x", "sin x", "−sin x"], correct: 0, explanation: "The derivative of sin x with respect to x is cos x (with angles measured in radians)." },
  { subject: "Maths", level: "A-level", question: "What is the value of ∫₀² 3x² dx?", answers: ["4", "6", "8", "12"], correct: 2, explanation: "An antiderivative is x³. Evaluating from 0 to 2 gives 2³ − 0³ = 8." },
  { subject: "Maths", level: "A-level", question: "What is the discriminant of ax² + bx + c?", answers: ["b² − 4ac", "b² + 4ac", "4ac − b", "a² − 4bc"], correct: 0, explanation: "The discriminant is b² − 4ac. It determines the number and type of roots of a quadratic." },
  { subject: "Maths", level: "A-level", question: "If X is normally distributed, what proportion lies within approximately one standard deviation of the mean?", answers: ["50%", "68%", "95%", "99.7%"], correct: 1, explanation: "The empirical rule states that approximately 68% of values lie within one standard deviation of the mean." },
  { subject: "Maths", level: "A-level", question: "What is the modulus of the complex number 3 + 4i?", answers: ["4", "5", "7", "25"], correct: 1, explanation: "The modulus is √(3² + 4²) = √25 = 5." },
  { subject: "Maths", level: "A-level", question: "What is the sum of the first n positive integers?", answers: ["n²", "n(n + 1)/2", "n(n − 1)", "2n + 1"], correct: 1, explanation: "The sum 1 + 2 + … + n is n(n + 1)/2." },
  { subject: "Maths", level: "A-level", question: "What is the derivative of eˣ?", answers: ["xeˣ", "eˣ", "ln x", "1/x"], correct: 1, explanation: "The exponential function eˣ is its own derivative." },
  { subject: "Maths", level: "A-level", question: "For independent events A and B, how is P(A and B) calculated?", answers: ["P(A) + P(B)", "P(A) − P(B)", "P(A) × P(B)", "P(A) ÷ P(B)"], correct: 2, explanation: "For independent events, the probability of both occurring is the product P(A)P(B)." },

  { subject: "English", level: "A-level", question: "What is an unreliable narrator?", answers: ["A narrator whose account may not be trustworthy", "A narrator who speaks in the past tense", "A narrator who knows every character's thoughts", "A narrator who never appears in the text"], correct: 0, explanation: "An unreliable narrator's account may be distorted, incomplete or misleading, so readers question their version of events." },
  { subject: "English", level: "A-level", question: "What is deixis?", answers: ["Language whose meaning depends on context", "A type of poetic metre", "A repeated consonant", "A contrast between two characters"], correct: 0, explanation: "Deictic expressions such as 'here', 'now' and 'you' rely on the context of the utterance." },
  { subject: "English", level: "A-level", question: "What does intertextuality describe?", answers: ["The relationship between a text and other texts", "The number of chapters in a novel", "A text with no narrator", "A poem without a rhyme scheme"], correct: 0, explanation: "Intertextuality occurs when a text references, echoes or reshapes other texts and cultural works." },
  { subject: "English", level: "A-level", question: "In literary analysis, what is an extended metaphor?", answers: ["A metaphor developed across several lines or passages", "A comparison using 'like'", "A deliberately incorrect quotation", "A repeated punctuation mark"], correct: 0, explanation: "An extended metaphor sustains and develops a figurative comparison over a longer section of a text." },
  { subject: "English", level: "A-level", question: "What is a dramatic monologue?", answers: ["A speech by a character that reveals their perspective", "A conversation between two narrators", "A poem with no speaker", "A stage direction"], correct: 0, explanation: "A dramatic monologue presents one speaker addressing a listener, often revealing character indirectly." },
  { subject: "English", level: "A-level", question: "What is the effect of analepsis in narrative structure?", answers: ["It moves the narrative back to an earlier event", "It predicts a future event", "It removes the narrator", "It changes prose into verse"], correct: 0, explanation: "Analepsis is a flashback: the narrative moves back to an event that occurred earlier." },
  { subject: "English", level: "A-level", question: "What is pragmatics concerned with?", answers: ["How context shapes meaning", "The spelling of individual words only", "The history of punctuation", "The number of syllables in a word"], correct: 0, explanation: "Pragmatics studies how speakers and listeners use context to interpret intended meaning." },
  { subject: "English", level: "A-level", question: "What is juxtaposition?", answers: ["Placing contrasting ideas or images close together", "Repeating a word at the start of lines", "A comparison using 'as'", "A poem's regular beat"], correct: 0, explanation: "Juxtaposition places contrasting elements near each other so their differences become more noticeable." },

  { subject: "Biology", level: "A-level", question: "Which enzyme synthesises RNA during transcription?", answers: ["DNA polymerase", "RNA polymerase", "DNA ligase", "ATP synthase"], correct: 1, explanation: "RNA polymerase builds an RNA strand using a DNA template during transcription." },
  { subject: "Biology", level: "A-level", question: "What is the role of a competitive inhibitor?", answers: ["It binds to the active site", "It permanently destroys the enzyme", "It increases substrate concentration", "It changes the gene sequence"], correct: 0, explanation: "A competitive inhibitor competes with the substrate for the enzyme's active site." },
  { subject: "Biology", level: "A-level", question: "Which process produces four haploid cells from one diploid cell?", answers: ["Mitosis", "Meiosis", "Binary fission", "Translation"], correct: 1, explanation: "Meiosis involves two divisions and typically produces four genetically varied haploid cells." },
  { subject: "Biology", level: "A-level", question: "What is the function of a promoter region in DNA?", answers: ["It is where RNA polymerase and transcription factors bind", "It terminates translation", "It joins amino acids", "It breaks down glucose"], correct: 0, explanation: "A promoter is a DNA sequence where the transcription machinery assembles to begin transcription." },
  { subject: "Biology", level: "A-level", question: "Which type of immunity involves the production of antibodies by B lymphocytes?", answers: ["Cell-mediated immunity", "Humoral immunity", "Passive transport", "Innate physical defence"], correct: 1, explanation: "Humoral immunity involves B lymphocytes differentiating into plasma cells that secrete antibodies." },
  { subject: "Biology", level: "A-level", question: "What is the effect of a decrease in water potential outside a plant cell?", answers: ["Water enters by osmosis", "Water leaves by osmosis", "The cell gains chloroplasts", "Active transport stops permanently"], correct: 1, explanation: "Water moves by osmosis from higher water potential to lower water potential, so it leaves the cell." },
  { subject: "Biology", level: "A-level", question: "Where does the Krebs cycle take place in eukaryotic cells?", answers: ["Cytoplasm", "Mitochondrial matrix", "Nucleus", "Ribosome"], correct: 1, explanation: "The Krebs cycle takes place in the mitochondrial matrix in eukaryotic cells." },
  { subject: "Biology", level: "A-level", question: "What does natural selection act upon directly?", answers: ["Phenotypes that affect reproductive success", "Only acquired characteristics", "An organism's intentions", "All mutations equally"], correct: 0, explanation: "Selection acts on expressed characteristics; inherited genetic variation can therefore change in frequency across generations." },

  { subject: "Chemistry", level: "A-level", question: "What is the shape of an ammonia molecule, NH₃?", answers: ["Trigonal planar", "Trigonal pyramidal", "Tetrahedral", "Linear"], correct: 1, explanation: "Ammonia has three bonding pairs and one lone pair around nitrogen, giving a trigonal pyramidal shape." },
  { subject: "Chemistry", level: "A-level", question: "What is the unit of the rate constant for a first-order reaction?", answers: ["mol dm⁻³ s⁻¹", "s⁻¹", "dm³ mol⁻¹ s⁻¹", "mol⁻¹ dm³"], correct: 1, explanation: "For a first-order reaction, rate = k[A], so k has units of reciprocal time, commonly s⁻¹." },
  { subject: "Chemistry", level: "A-level", question: "What is the conjugate base of H₂SO₄ after it loses one proton?", answers: ["SO₄²⁻", "HSO₄⁻", "H₃SO₄⁺", "S²⁻"], correct: 1, explanation: "Removing one H⁺ from H₂SO₄ produces the hydrogensulfate ion, HSO₄⁻." },
  { subject: "Chemistry", level: "A-level", question: "What does a catalyst do to the activation energy of a reaction?", answers: ["Increases it", "Decreases it by providing an alternative pathway", "Leaves it unchanged but raises enthalpy", "Makes it zero in every reaction"], correct: 1, explanation: "A catalyst provides an alternative reaction pathway with a lower activation energy." },
  { subject: "Chemistry", level: "A-level", question: "Which species is oxidised in the reaction Mg + Cu²⁺ → Mg²⁺ + Cu?", answers: ["Mg", "Cu²⁺", "Mg²⁺", "Cu"], correct: 0, explanation: "Magnesium loses two electrons to form Mg²⁺, so magnesium is oxidised." },
  { subject: "Chemistry", level: "A-level", question: "What is the role of a buffer solution?", answers: ["To resist changes in pH", "To make every solution neutral", "To increase reaction rate", "To remove all ions"], correct: 0, explanation: "A buffer contains a weak acid/base and its conjugate partner, allowing it to resist pH changes when small amounts of acid or alkali are added." },
  { subject: "Chemistry", level: "A-level", question: "What is the molecular formula of benzene?", answers: ["C₆H₆", "C₆H₁₂", "C₅H₆", "C₆H₁₄"], correct: 0, explanation: "Benzene is a six-carbon aromatic ring with molecular formula C₆H₆." },
  { subject: "Chemistry", level: "A-level", question: "In an exothermic reaction, what is the sign of the enthalpy change?", answers: ["Positive", "Negative", "Always zero", "It has no sign"], correct: 1, explanation: "An exothermic reaction releases heat to the surroundings, so the system's enthalpy change is negative." },

  { subject: "Physics", level: "A-level", question: "What is the equation linking momentum, mass and velocity?", answers: ["p = mv", "p = m/v", "p = ½mv²", "p = Fv"], correct: 0, explanation: "Momentum is the product of mass and velocity: p = mv." },
  { subject: "Physics", level: "A-level", question: "What is the gradient of a velocity-time graph?", answers: ["Displacement", "Acceleration", "Momentum", "Power"], correct: 1, explanation: "The gradient of a velocity-time graph gives acceleration." },
  { subject: "Physics", level: "A-level", question: "What is the SI unit of capacitance?", answers: ["Farad", "Tesla", "Weber", "Ohm"], correct: 0, explanation: "Capacitance is measured in farads (F), equivalent to coulombs per volt." },
  { subject: "Physics", level: "A-level", question: "What is the condition for simple harmonic motion?", answers: ["Acceleration is proportional to displacement and directed towards equilibrium", "Velocity is constant", "Force is always zero", "Displacement increases exponentially"], correct: 0, explanation: "In SHM, acceleration is proportional to displacement from equilibrium and acts in the opposite direction: a = −ω²x." },
  { subject: "Physics", level: "A-level", question: "What happens to the de Broglie wavelength when a particle's momentum increases?", answers: ["It increases", "It decreases", "It stays constant", "It becomes zero"], correct: 1, explanation: "The de Broglie relation is λ = h/p, so wavelength decreases as momentum increases." },
  { subject: "Physics", level: "A-level", question: "Which law explains why the induced emf opposes the change causing it?", answers: ["Hooke's law", "Lenz's law", "Boyle's law", "Snell's law"], correct: 1, explanation: "Lenz's law states that the induced effect acts in a direction that opposes the change in magnetic flux producing it." },
  { subject: "Physics", level: "A-level", question: "What is the relationship between peak voltage and rms voltage for a sinusoidal AC supply?", answers: ["Vᵣₘₛ = V₀", "Vᵣₘₛ = V₀/√2", "Vᵣₘₛ = √2V₀", "Vᵣₘₛ = 2V₀"], correct: 1, explanation: "For a sinusoidal alternating voltage, the rms value is the peak value divided by √2." },
  { subject: "Physics", level: "A-level", question: "What does the area under a force-displacement graph represent?", answers: ["Power", "Work done", "Momentum", "Acceleration"], correct: 1, explanation: "Work done by a force is the area under a force-displacement graph." },

];

const SUBJECTS = ["Maths", "English Language", "English Literature", "Biology", "Chemistry", "Physics"];
const EXAM_BOARDS = ["AQA", "Pearson Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];

const AQA_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(AQA_GCSE_MATHS_QUESTIONS, {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "AQA",
}).ready;

const PEARSON_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_MATHS_1MA1_QUESTIONS, {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "Pearson Edexcel",
}).ready;

const OCR_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_MATHS_H240_H640_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "OCR",
}).ready;

const OCR_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "OCR",
}).ready;

const OCR_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(OCR_GCSE_PHYSICS_J249_J259_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "OCR",
}).ready;

const OCR_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "OCR",
}).ready;

const OCR_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS, {
  qualification: "GCSE", subject: "Biology", examBoard: "OCR",
}).ready;

const OCR_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(OCR_GCSE_MATHS_J560_QUESTIONS, {
  qualification: "GCSE",
  subject: "Maths",
  examBoard: "OCR",
}).ready;

const AQA_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "AQA",
}).ready;

const AQA_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(AQA_GCSE_PHYSICS_8463_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "AQA",
}).ready;

const AQA_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(AQA_GCSE_CHEMISTRY_8462_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_MATHS_7357_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_PHYSICS_7408_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "AQA",
}).ready;

const AQA_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(AQA_ALEVEL_BIOLOGY_7402_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "AQA",
}).ready;

const AQA_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(AQA_GCSE_BIOLOGY_8461_QUESTIONS, {
  qualification: "GCSE", subject: "Biology", examBoard: "AQA",
}).ready;

const AQA_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS, {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "AQA",
}).ready;

const PEARSON_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS, {
  qualification: "GCSE",
  subject: "Biology",
  examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS, {
  qualification: "GCSE", subject: "English Language", examBoard: "Pearson Edexcel",
}).ready;

const PEARSON_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS, {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "Pearson Edexcel",
}).ready;

const EDUQAS_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "Eduqas",
}).ready;

const EDUQAS_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS, {
  qualification: "GCSE", subject: "English Language", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "Eduqas",
}).ready;

const EDUQAS_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "Eduqas",
}).ready;

const EDUQAS_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(EDUQAS_GCSE_MATHS_C300QS_QUESTIONS, {
  qualification: "GCSE", subject: "Maths", examBoard: "Eduqas",
}).ready;

const WJEC_ALEVEL_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS, {
  qualification: "A-level", subject: "English Literature", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS, {
  qualification: "A-level", subject: "English Language", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_PHYSICS_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS, {
  qualification: "A-level", subject: "Physics", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_CHEMISTRY_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS, {
  qualification: "A-level", subject: "Chemistry", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_BIOLOGY_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS, {
  qualification: "A-level", subject: "Biology", examBoard: "WJEC",
}).ready;

const WJEC_ALEVEL_MATHS_BANK_READY = getVerifiedBankStatus(WJEC_ALEVEL_MATHS_1300QS_QUESTIONS, {
  qualification: "A-level", subject: "Maths", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_MATHS_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_MATHS_3320QD_QUESTIONS, {
  qualification: "GCSE", subject: "Maths", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_PHYSICS_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_PHYSICS_3420QS_QUESTIONS, {
  qualification: "GCSE", subject: "Physics", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_CHEMISTRY_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS, {
  qualification: "GCSE", subject: "Chemistry", examBoard: "WJEC",
}).ready;

const WJEC_GCSE_BIOLOGY_BANK_READY = getVerifiedBankStatus(WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS, {
  qualification: "GCSE", subject: "Biology", examBoard: "WJEC",
}).ready;

const OCR_GCSE_ENGLISH_LITERATURE_BANK_READY = getVerifiedBankStatus(OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS, {
  qualification: "GCSE", subject: "English Literature", examBoard: "OCR",
}).ready;

const OCR_GCSE_ENGLISH_LANGUAGE_BANK_READY = getVerifiedBankStatus(OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS, {
  qualification: "GCSE",
  subject: "English Language",
  examBoard: "OCR",
}).ready;

const RIVALS = [
  "QuizMaster", "EinsteinJr", "Brainiac", "RapidRev", "The Scholar",
  "AlphaMind", "FlashThink", "TopOfClass", "Nova", "The Professor",
  "SpeedySam", "GeniusMode", "AceStudent", "Lightning", "KnowledgeX",
  "ExamPro", "QuickFire", "BrainStorm", "NumberOne",
];

type QuestionReview = { question: string; chosenAnswer: string; correctAnswer: string; explanation: string; isCorrect: boolean; timedOut: boolean; skipped?: boolean; topic?: string; subtopic?: string; learningObjective?: string };
type RivalProfile = { name: string; speed: number; accuracy: number };

const createRivalProfiles = (): RivalProfile[] => RIVALS.map((name) => ({
  name,
  speed: 0.6 + Math.random() * 0.38,
  accuracy: 0.62 + Math.random() * 0.32,
}));

type Stage = "setup" | "playing" | "feedback" | "results";

export default function ExamRace({ content }: { content?: SiteContentData }) {
  const copy = (key: string, fallback: string) => content?.examRaceCopy?.[key] || fallback;
  const [level, setLevel] = useState<"GCSE" | "A-level">("GCSE");
  const [subject, setSubject] = useState("Maths");
  const [examBoard, setExamBoard] = useState("AQA");
  const [pearsonEnglishLanguageSpec, setPearsonEnglishLanguageSpec] = useState<"1EN0" | "1EN2">("1EN0");
  const [tier, setTier] = useState<"Foundation" | "Higher">("Foundation");
  const [stage, setStage] = useState<Stage>("setup");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [raceTime, setRaceTime] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastPoints, setLastPoints] = useState(0);
  const [lastSpeedBonus, setLastSpeedBonus] = useState(0);
  const [lastStreakBonus, setLastStreakBonus] = useState(0);
  const [questionReviews, setQuestionReviews] = useState<QuestionReview[]>([]);
  const [rivalProfiles, setRivalProfiles] = useState<RivalProfile[]>(createRivalProfiles);
  const [seenQuestionKeys, setSeenQuestionKeys] = useState<string[]>([]);

  const current = questions[index];
  const isGcseMathsSelection = level === "GCSE" && subject === "Maths";
  const usesAqaMathsBank = isGcseMathsSelection && examBoard === "AQA" && AQA_GCSE_MATHS_BANK_READY;
  const usesPearsonMathsBank = isGcseMathsSelection && examBoard === "Pearson Edexcel" && PEARSON_GCSE_MATHS_BANK_READY;
  const usesOcrMathsBank = isGcseMathsSelection && examBoard === "OCR" && OCR_GCSE_MATHS_BANK_READY;
  const usesOcrBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "OCR" && OCR_GCSE_BIOLOGY_BANK_READY;
  const usesOcrChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "OCR" && OCR_GCSE_CHEMISTRY_BANK_READY;
  const usesOcrPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "OCR" && OCR_GCSE_PHYSICS_BANK_READY;
  const usesOcrAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "OCR" && OCR_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesOcrAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "OCR" && OCR_ALEVEL_BIOLOGY_BANK_READY;
  const usesOcrAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "OCR" && OCR_ALEVEL_CHEMISTRY_BANK_READY;
  const usesOcrAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "OCR" && OCR_ALEVEL_PHYSICS_BANK_READY;
  const usesOcrAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "OCR" && OCR_ALEVEL_MATHS_BANK_READY;
  const usesOcrAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "OCR" && OCR_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesWjecMathsBank = isGcseMathsSelection && examBoard === "WJEC" && WJEC_GCSE_MATHS_BANK_READY;
  const usesWjecAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "WJEC" && WJEC_ALEVEL_MATHS_BANK_READY;
  const usesWjecAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "WJEC" && WJEC_ALEVEL_BIOLOGY_BANK_READY;
  const usesWjecAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "WJEC" && WJEC_ALEVEL_CHEMISTRY_BANK_READY;
  const usesWjecAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "WJEC" && WJEC_ALEVEL_PHYSICS_BANK_READY;
  const usesWjecAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "WJEC" && WJEC_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesWjecAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "WJEC" && WJEC_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesEduqasMathsBank = isGcseMathsSelection && examBoard === "Eduqas" && EDUQAS_GCSE_MATHS_BANK_READY;
  const usesEduqasAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "Eduqas" && EDUQAS_ALEVEL_BIOLOGY_BANK_READY;
  const usesEduqasAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "Eduqas" && EDUQAS_ALEVEL_CHEMISTRY_BANK_READY;
  const usesEduqasAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "Eduqas" && EDUQAS_ALEVEL_PHYSICS_BANK_READY;
  const usesEduqasAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "Eduqas" && EDUQAS_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesEduqasAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "Eduqas" && EDUQAS_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesEduqasEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "Eduqas" && EDUQAS_GCSE_ENGLISH_LANGUAGE_BANK_READY;
  const usesEduqasEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "Eduqas" && EDUQAS_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesAqaEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "AQA" && AQA_GCSE_ENGLISH_LANGUAGE_BANK_READY;
  const usesAqaBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "AQA" && AQA_GCSE_BIOLOGY_BANK_READY;
  const usesAqaAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "AQA" && AQA_ALEVEL_BIOLOGY_BANK_READY;
  const usesAqaAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "AQA" && AQA_ALEVEL_CHEMISTRY_BANK_READY;
  const usesAqaAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "AQA" && AQA_ALEVEL_PHYSICS_BANK_READY;
  const usesAqaAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "AQA" && AQA_ALEVEL_MATHS_BANK_READY;
  const usesAqaAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "AQA" && AQA_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesAqaAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "AQA" && AQA_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesAqaChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "AQA" && AQA_GCSE_CHEMISTRY_BANK_READY;
  const usesAqaPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "AQA" && AQA_GCSE_PHYSICS_BANK_READY;
  const usesAqaEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "AQA" && AQA_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesOcrEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "OCR" && OCR_GCSE_ENGLISH_LANGUAGE_BANK_READY;
  const usesOcrEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "OCR" && OCR_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesWjecBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "WJEC" && WJEC_GCSE_BIOLOGY_BANK_READY;
  const usesWjecChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "WJEC" && WJEC_GCSE_CHEMISTRY_BANK_READY;
  const usesWjecPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "WJEC" && WJEC_GCSE_PHYSICS_BANK_READY;
  const usesPearsonEnglishLanguageBank = level === "GCSE" && subject === "English Language" && examBoard === "Pearson Edexcel" && (pearsonEnglishLanguageSpec === "1EN2" ? PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_BANK_READY : PEARSON_GCSE_ENGLISH_LANGUAGE_BANK_READY);
  const usesPearsonBiologyBank = level === "GCSE" && subject === "Biology" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_BIOLOGY_BANK_READY;
  const usesPearsonChemistryBank = level === "GCSE" && subject === "Chemistry" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_CHEMISTRY_BANK_READY;
  const usesPearsonPhysicsBank = level === "GCSE" && subject === "Physics" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_PHYSICS_BANK_READY;
  const usesPearsonEnglishLiteratureBank = level === "GCSE" && subject === "English Literature" && examBoard === "Pearson Edexcel" && PEARSON_GCSE_ENGLISH_LITERATURE_BANK_READY;
  const usesPearsonAlevelEnglishLiteratureBank = level === "A-level" && subject === "English Literature" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_ENGLISH_LITERATURE_BANK_READY;
  const usesPearsonAlevelEnglishLanguageBank = level === "A-level" && subject === "English Language" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_ENGLISH_LANGUAGE_BANK_READY;
  const usesPearsonAlevelMathsBank = level === "A-level" && subject === "Maths" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_MATHS_BANK_READY;
  const usesPearsonAlevelBiologyBank = level === "A-level" && subject === "Biology" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_BIOLOGY_BANK_READY;
  const usesPearsonAlevelPhysicsBank = level === "A-level" && subject === "Physics" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_PHYSICS_BANK_READY;
  const usesPearsonAlevelChemistryBank = level === "A-level" && subject === "Chemistry" && examBoard === "Pearson Edexcel" && PEARSON_ALEVEL_CHEMISTRY_BANK_READY;
  const usesBoardSpecificBank = usesOcrAlevelEnglishLiteratureBank || usesOcrAlevelMathsBank || usesOcrAlevelPhysicsBank || usesOcrAlevelChemistryBank || usesOcrAlevelBiologyBank || usesOcrAlevelEnglishLanguageBank || usesOcrPhysicsBank || usesOcrChemistryBank || usesOcrBiologyBank || usesPearsonAlevelEnglishLiteratureBank || usesPearsonAlevelEnglishLanguageBank || usesPearsonAlevelMathsBank || usesPearsonAlevelBiologyBank || usesPearsonAlevelPhysicsBank || usesPearsonAlevelChemistryBank || usesEduqasAlevelEnglishLiteratureBank || usesEduqasAlevelEnglishLanguageBank || usesEduqasAlevelPhysicsBank || usesEduqasAlevelChemistryBank || usesEduqasAlevelBiologyBank || usesWjecAlevelEnglishLiteratureBank || usesWjecAlevelEnglishLanguageBank || usesWjecAlevelPhysicsBank || usesWjecAlevelChemistryBank || usesWjecAlevelBiologyBank || usesWjecAlevelMathsBank || usesAqaAlevelEnglishLiteratureBank || usesAqaAlevelEnglishLanguageBank || usesAqaAlevelMathsBank || usesAqaAlevelPhysicsBank || usesAqaAlevelChemistryBank || usesAqaAlevelBiologyBank || usesAqaMathsBank || usesPearsonMathsBank || usesOcrMathsBank || usesWjecMathsBank || usesEduqasMathsBank || usesAqaEnglishLanguageBank || usesOcrEnglishLiteratureBank || usesEduqasEnglishLanguageBank || usesEduqasEnglishLiteratureBank || usesWjecBiologyBank || usesWjecChemistryBank || usesWjecPhysicsBank || usesAqaBiologyBank || usesAqaChemistryBank || usesAqaPhysicsBank || usesAqaEnglishLiteratureBank || usesOcrEnglishLanguageBank || usesPearsonEnglishLanguageBank || usesPearsonBiologyBank || usesPearsonChemistryBank || usesPearsonPhysicsBank || usesPearsonEnglishLiteratureBank;
  const bankBoard = usesAqaMathsBank || usesAqaEnglishLanguageBank || usesAqaBiologyBank || usesAqaChemistryBank || usesAqaPhysicsBank || usesAqaEnglishLiteratureBank || usesAqaAlevelEnglishLiteratureBank || usesAqaAlevelEnglishLanguageBank || usesAqaAlevelMathsBank || usesAqaAlevelPhysicsBank || usesAqaAlevelChemistryBank || usesAqaAlevelBiologyBank ? "AQA" : usesPearsonMathsBank || usesPearsonEnglishLanguageBank || usesPearsonBiologyBank || usesPearsonChemistryBank || usesPearsonPhysicsBank || usesPearsonEnglishLiteratureBank || usesPearsonAlevelEnglishLiteratureBank || usesPearsonAlevelEnglishLanguageBank || usesPearsonAlevelMathsBank || usesPearsonAlevelBiologyBank || usesPearsonAlevelPhysicsBank || usesPearsonAlevelChemistryBank ? "Pearson Edexcel" : usesOcrAlevelEnglishLiteratureBank || usesOcrAlevelMathsBank || usesOcrMathsBank || usesOcrBiologyBank || usesOcrChemistryBank || usesOcrPhysicsBank || usesOcrAlevelBiologyBank || usesOcrAlevelEnglishLanguageBank || usesOcrEnglishLanguageBank || usesOcrEnglishLiteratureBank ? "OCR" : usesWjecMathsBank || usesWjecBiologyBank || usesWjecChemistryBank || usesWjecPhysicsBank || usesWjecAlevelMathsBank || usesWjecAlevelBiologyBank || usesWjecAlevelChemistryBank || usesWjecAlevelPhysicsBank || usesWjecAlevelEnglishLanguageBank || usesWjecAlevelEnglishLiteratureBank ? "WJEC" : usesEduqasMathsBank || usesEduqasEnglishLanguageBank || usesEduqasEnglishLiteratureBank || usesEduqasAlevelBiologyBank || usesEduqasAlevelChemistryBank || usesEduqasAlevelPhysicsBank || usesEduqasAlevelEnglishLanguageBank || usesEduqasAlevelEnglishLiteratureBank ? "Eduqas" : "General";
  const selectedBankQuestions: Question[] = useMemo(
    () => {
      const source = usesOcrAlevelEnglishLiteratureBank ? OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS : usesOcrAlevelMathsBank ? OCR_ALEVEL_MATHS_H240_H640_QUESTIONS : usesOcrAlevelPhysicsBank ? OCR_ALEVEL_PHYSICS_H556_H557_QUESTIONS : usesOcrAlevelChemistryBank ? OCR_ALEVEL_CHEMISTRY_H432_H433_QUESTIONS : usesOcrAlevelBiologyBank ? OCR_ALEVEL_BIOLOGY_H420_H422_QUESTIONS : usesOcrAlevelEnglishLanguageBank ? OCR_ALEVEL_ENGLISH_LANGUAGE_H470_QUESTIONS : usesOcrPhysicsBank ? OCR_GCSE_PHYSICS_J249_J259_QUESTIONS : usesOcrChemistryBank ? OCR_GCSE_CHEMISTRY_J248_J258_QUESTIONS : usesOcrBiologyBank ? OCR_GCSE_BIOLOGY_J247_J257_QUESTIONS : usesPearsonAlevelEnglishLiteratureBank ? PEARSON_ALEVEL_ENGLISH_LITERATURE_9ET0_QUESTIONS : usesPearsonAlevelEnglishLanguageBank ? PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS : usesPearsonAlevelMathsBank ? PEARSON_ALEVEL_MATHS_9MA0_QUESTIONS : usesPearsonAlevelBiologyBank ? PEARSON_ALEVEL_BIOLOGY_9BI0_9BN0_QUESTIONS : usesPearsonAlevelPhysicsBank ? PEARSON_ALEVEL_PHYSICS_9PH0_QUESTIONS : usesPearsonAlevelChemistryBank ? PEARSON_ALEVEL_CHEMISTRY_9CH0_QUESTIONS : usesEduqasAlevelEnglishLiteratureBank ? EDUQAS_ALEVEL_ENGLISH_LITERATURE_A720QS_QUESTIONS : usesEduqasAlevelEnglishLanguageBank ? EDUQAS_ALEVEL_ENGLISH_LANGUAGE_A700QS_QUESTIONS : usesEduqasAlevelPhysicsBank ? EDUQAS_ALEVEL_PHYSICS_A420QS_QUESTIONS : usesEduqasAlevelChemistryBank ? EDUQAS_ALEVEL_CHEMISTRY_A410QS_QUESTIONS : usesEduqasAlevelBiologyBank ? EDUQAS_ALEVEL_BIOLOGY_A400QS_QUESTIONS : usesWjecAlevelEnglishLiteratureBank ? WJEC_ALEVEL_ENGLISH_LITERATURE_1720QS_QUESTIONS : usesWjecAlevelEnglishLanguageBank ? WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS : usesWjecAlevelPhysicsBank ? WJEC_ALEVEL_PHYSICS_1420QS_QUESTIONS : usesWjecAlevelChemistryBank ? WJEC_ALEVEL_CHEMISTRY_1410QS_QUESTIONS : usesWjecAlevelBiologyBank ? WJEC_ALEVEL_BIOLOGY_1400QS_QUESTIONS : usesWjecAlevelMathsBank ? WJEC_ALEVEL_MATHS_1300QS_QUESTIONS : usesAqaMathsBank ? AQA_GCSE_MATHS_QUESTIONS : usesPearsonMathsBank ? PEARSON_GCSE_MATHS_1MA1_QUESTIONS : usesOcrMathsBank ? OCR_GCSE_MATHS_J560_QUESTIONS : usesWjecMathsBank ? WJEC_GCSE_MATHS_3320QD_QUESTIONS : usesEduqasMathsBank ? EDUQAS_GCSE_MATHS_C300QS_QUESTIONS : usesEduqasEnglishLanguageBank ? EDUQAS_GCSE_ENGLISH_LANGUAGE_C700QS_QUESTIONS : usesEduqasEnglishLiteratureBank ? EDUQAS_GCSE_ENGLISH_LITERATURE_C720QS_QUESTIONS : usesAqaAlevelEnglishLiteratureBank ? AQA_ALEVEL_ENGLISH_LITERATURE_7712_7717_QUESTIONS : usesAqaAlevelEnglishLanguageBank ? AQA_ALEVEL_ENGLISH_LANGUAGE_7702_QUESTIONS : usesAqaAlevelMathsBank ? AQA_ALEVEL_MATHS_7357_QUESTIONS : usesAqaAlevelPhysicsBank ? AQA_ALEVEL_PHYSICS_7408_QUESTIONS : usesAqaAlevelChemistryBank ? AQA_ALEVEL_CHEMISTRY_7405_QUESTIONS : usesAqaAlevelBiologyBank ? AQA_ALEVEL_BIOLOGY_7402_QUESTIONS : usesAqaBiologyBank ? AQA_GCSE_BIOLOGY_8461_QUESTIONS : usesAqaChemistryBank ? AQA_GCSE_CHEMISTRY_8462_QUESTIONS : usesAqaPhysicsBank ? AQA_GCSE_PHYSICS_8463_QUESTIONS : usesAqaEnglishLiteratureBank ? AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS : usesAqaEnglishLanguageBank ? AQA_GCSE_ENGLISH_LANGUAGE_8700_QUESTIONS : usesOcrEnglishLanguageBank ? OCR_GCSE_ENGLISH_LANGUAGE_J351_QUESTIONS : usesOcrEnglishLiteratureBank ? OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS : usesWjecBiologyBank ? WJEC_GCSE_BIOLOGY_3400QS_QUESTIONS : usesWjecChemistryBank ? WJEC_GCSE_CHEMISTRY_3410QS_QUESTIONS : usesWjecPhysicsBank ? WJEC_GCSE_PHYSICS_3420QS_QUESTIONS : usesPearsonEnglishLanguageBank ? (pearsonEnglishLanguageSpec === "1EN2" ? PEARSON_GCSE_ENGLISH_LANGUAGE_1EN2_QUESTIONS : PEARSON_GCSE_ENGLISH_LANGUAGE_1EN0_QUESTIONS) : usesPearsonBiologyBank ? PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS : usesPearsonChemistryBank ? PEARSON_GCSE_CHEMISTRY_1CH0_QUESTIONS : usesPearsonPhysicsBank ? PEARSON_GCSE_PHYSICS_1PH0_QUESTIONS : usesPearsonEnglishLiteratureBank ? PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS : null;
      return source
        ? source.filter((q) => !isGcseMathsSelection || tier === "Higher" || q.tier === "Foundation").map((q) => ({
            id: q.id, subject: q.subject, level: q.qualification, examBoard: q.examBoard,
            topic: q.topic, subtopic: q.subtopic, tier: q.tier, difficulty: q.difficulty,
            learningObjective: q.learningObjective, question: q.question, answers: q.answers,
            correct: q.correctAnswerIndex, explanation: q.explanation,
          }))
        : GENERAL_EXAM_RACE_QUESTIONS.filter((q) => q.level === level && (q.subject === subject || (q.subject === "English" && (subject === "English Language" || subject === "English Literature"))));
    },
    [usesAqaMathsBank, usesPearsonMathsBank, usesOcrMathsBank, usesOcrBiologyBank, usesOcrChemistryBank, usesOcrPhysicsBank, usesOcrAlevelEnglishLanguageBank, usesOcrAlevelBiologyBank, usesOcrAlevelChemistryBank, usesOcrAlevelPhysicsBank, usesOcrAlevelMathsBank, usesOcrAlevelEnglishLiteratureBank, usesWjecMathsBank, usesEduqasMathsBank, usesEduqasEnglishLanguageBank, usesEduqasEnglishLiteratureBank, usesAqaAlevelBiologyBank, usesAqaAlevelChemistryBank, usesAqaAlevelPhysicsBank, usesAqaAlevelMathsBank, usesAqaAlevelEnglishLanguageBank, usesAqaAlevelEnglishLiteratureBank, usesAqaEnglishLanguageBank, usesAqaBiologyBank, usesAqaChemistryBank, usesAqaPhysicsBank, usesAqaEnglishLiteratureBank, usesOcrEnglishLanguageBank, usesPearsonEnglishLanguageBank, usesPearsonAlevelEnglishLiteratureBank, usesPearsonAlevelEnglishLanguageBank, usesPearsonAlevelMathsBank, usesPearsonAlevelBiologyBank, usesPearsonAlevelPhysicsBank, usesPearsonAlevelChemistryBank, pearsonEnglishLanguageSpec, usesPearsonBiologyBank, usesPearsonChemistryBank, usesPearsonPhysicsBank, usesPearsonEnglishLiteratureBank, isGcseMathsSelection, tier, level, subject],
  );
  const availableQuestionCount = selectedBankQuestions.length;
  const seenQuestionIds = useMemo(() => new Set(seenQuestionKeys), [seenQuestionKeys]);
  const unseenQuestionCount = useMemo(
    () => selectedBankQuestions.filter((q) => !seenQuestionIds.has(q.id || q.question)).length,
    [selectedBankQuestions, seenQuestionIds],
  );
  const nextRoundQuestionCount = Math.min(
    EXAM_RACE_QUESTIONS_PER_ROUND,
    unseenQuestionCount > 0 ? unseenQuestionCount : availableQuestionCount,
  );

  useEffect(() => {
    setSeenQuestionKeys(readSeenQuestions(level, subject, bankBoard));
  }, [level, subject, bankBoard]);

  useEffect(() => {
    if (stage !== "playing") return;
    if (timeLeft <= 0) {
      markQuestionSeen(level, subject, bankBoard, current);
      const seenKey = current.id || current.question;
      setSeenQuestionKeys((previous) => previous.includes(seenKey) ? previous : [...previous, seenKey]);
      setSelected(-1);
      setLastPoints(0);
      setLastSpeedBonus(0);
      setLastStreakBonus(0);
      setStreak(0);
      setRaceTime((t) => t + 30);
      setQuestionReviews((previous) => [...previous, {
        question: current.question,
        chosenAnswer: "No answer submitted",
        correctAnswer: current.answers[current.correct],
        explanation: current.explanation,
        isCorrect: false,
        timedOut: true,
        topic: current.topic,
        subtopic: current.subtopic,
        learningObjective: current.learningObjective,
      }]);
      setStage("feedback");
      setAnswers((previous) => [...previous, false]);
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [stage, timeLeft, current, level, subject, bankBoard]);

  const startRace = () => {
    const round = selectExamRaceRound(
      selectedBankQuestions,
      readSeenQuestions(level, subject, bankBoard),
      Math.random,
      EXAM_RACE_QUESTIONS_PER_ROUND,
    ).map((question) => shuffleQuestionAnswers(question, Math.random));
    setQuestions(round);
    setIndex(0);
    setScore(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(30);
    setRaceTime(0);
    setStreak(0);
    setBestStreak(0);
    setLastPoints(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setQuestionReviews([]);
    setRivalProfiles(createRivalProfiles());
    setStage("playing");
  };

  const startRetryRace = () => {
    const missed = selectIncorrectQuestions(questions, answers);
    if (missed.length === 0) return;

    const retryRound = selectExamRaceRound(
      missed,
      [],
      Math.random,
      missed.length,
    ).map((question) => shuffleQuestionAnswers(question, Math.random));

    setQuestions(retryRound);
    setIndex(0);
    setScore(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(30);
    setRaceTime(0);
    setStreak(0);
    setBestStreak(0);
    setLastPoints(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setQuestionReviews([]);
    setRivalProfiles(createRivalProfiles());
    setStage("playing");
  };

  const skipQuestion = () => {
    if (stage !== "playing" || timeLeft <= 0) return;
    setSelected(-2);
    markQuestionSeen(level, subject, bankBoard, current);
    const seenKey = current.id || current.question;
    setSeenQuestionKeys((previous) => previous.includes(seenKey) ? previous : [...previous, seenKey]);
    setLastPoints(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setStreak(0);
    setRaceTime((time) => time + (30 - timeLeft));
    setQuestionReviews((previous) => [...previous, {
      question: current.question,
      chosenAnswer: "Skipped",
      correctAnswer: current.answers[current.correct],
      explanation: current.explanation,
      isCorrect: false,
      timedOut: false,
      skipped: true,
      topic: current.topic,
      subtopic: current.subtopic,
      learningObjective: current.learningObjective,
    }]);
    setAnswers((previous) => [...previous, false]);
    setStage("feedback");
  };

  const chooseAnswer = (answer: number) => {
    if (stage !== "playing" || timeLeft <= 0) return;
    setSelected(answer);
    markQuestionSeen(level, subject, bankBoard, current);
    const seenKey = current.id || current.question;
    setSeenQuestionKeys((previous) => previous.includes(seenKey) ? previous : [...previous, seenKey]);
    const correct = answer === current.correct;
    const nextStreak = correct ? streak + 1 : 0;
    const scoreBreakdown = calculateExamRaceScore(correct, timeLeft, streak);
    const points = scoreBreakdown.total;
    setLastPoints(points);
    setLastSpeedBonus(scoreBreakdown.speedBonus);
    setLastStreakBonus(scoreBreakdown.streakBonus);
    setQuestionReviews((previous) => [...previous, {
      question: current.question,
      chosenAnswer: current.answers[answer],
      correctAnswer: current.answers[current.correct],
      explanation: current.explanation,
      isCorrect: correct,
      timedOut: false,
      topic: current.topic,
      subtopic: current.subtopic,
      learningObjective: current.learningObjective,
    }]);
    setStreak(nextStreak);
    setBestStreak((best) => Math.max(best, nextStreak));
    setScore((s) => s + points);
    setAnswers((previous) => [...previous, correct]);
    setRaceTime((t) => t + (30 - timeLeft));
    setStage("feedback");
  };

  const nextQuestion = () => {
    if (index + 1 >= questions.length) {
      setStage("results");
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setTimeLeft(30);
      setStage("playing");
    }
  };

  const rivalScores = useMemo(() => {
    const completedQuestions = index + (stage === "feedback" || stage === "results" ? 1 : 0);
    return rivalProfiles.map((rival) => ({
      name: rival.name,
      score: Math.round(completedQuestions * (500 + rival.speed * 350) * rival.accuracy),
    })).sort((a, b) => b.score - a.score);
  }, [stage, index, rivalProfiles]);

  const leaderboard = [
    ...rivalScores,
    { name: "YOU", score },
  ].sort((a, b) => b.score - a.score);

  const position = leaderboard.findIndex((player) => player.name === "YOU") + 1;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-cyan-400 hover:text-cyan-300">{copy("backLink", "← Back to projects")}</a>

        <header className="mb-8 mt-6 text-center">
          <div className="mb-3 text-5xl">🏁</div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            {copy("title", "EXAM RACE")}
          </h1>
          <p className="mt-3 text-slate-400">
            {copy("tagline", "20 competitors. Up to 10 questions. One winner. Can you beat all 19 practice rivals?")}
          </p>
        </header>

        {stage === "setup" && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="mb-6 grid grid-cols-2 gap-3">
              {(["GCSE", "A-level"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setLevel(item)}
                  aria-pressed={level === item}
                  className={`rounded-xl border p-4 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                    level === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mb-6 rounded-2xl border border-slate-700 bg-slate-800/70 p-4" aria-live="polite">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-white">{copy("bankHeading", "Board-specific bank development")}</p>
                <p className="text-sm font-semibold text-cyan-300">{EXAM_RACE_CATALOG_READY} / {EXAM_RACE_CATALOG_ELIGIBLE} {copy("catalogCompletedSuffix", "eligible combinations completed")}</p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700" role="progressbar" aria-label={copy("catalogProgressAria", "Tracked Exam Race combinations with completed question banks")} aria-valuemin={0} aria-valuemax={EXAM_RACE_CATALOG_ELIGIBLE} aria-valuenow={EXAM_RACE_CATALOG_READY}>
                <div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${(EXAM_RACE_CATALOG_READY / EXAM_RACE_CATALOG_TOTAL) * 100}%` }} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {EXAM_RACE_CATALOG_REMAINING} {copy("catalogRemaining", "eligible combinations still need specification review and question writing.")} {EXAM_RACE_CATALOG_NOT_OFFERED} {copy("catalogNotOffered", "tracked combinations are currently marked as not offered by their board.")} Only completed, checked banks will unlock as board-specific practice.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {copy("qualificationConfirmed", "Qualification codes confirmed so far:")} {EXAM_RACE_CATALOG_AVAILABILITY_CONFIRMED} of {EXAM_RACE_CATALOG_TOTAL} {copy("qualificationSuffix", "combinations. This is separate from completed question banks.")}
              </p>
            </div>

            <h2 className="mb-3 text-lg font-bold">{copy("chooseSubject", "Choose your subject")}</h2>
            <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SUBJECTS.map((item) => (
                <button
                  key={item}
                  onClick={() => setSubject(item)}
                  aria-pressed={subject === item}
                  className={`rounded-xl border p-4 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                    subject === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mb-7 grid gap-4 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-200">
                {copy("examBoardLabel", "Exam board")}
                <select
                  value={examBoard}
                  onChange={(event) => setExamBoard(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-800 p-3 text-white"
                >
                  {EXAM_BOARDS.map((board) => (
                    <option key={board} value={board}>{board}</option>
                  ))}
                </select>
              </label>
              {level === "GCSE" && subject === "English Language" && examBoard === "Pearson Edexcel" ? (
                <label className="block text-sm font-semibold text-slate-200">
                  {copy("specificationLabel", "Specification")}
                  <select value={pearsonEnglishLanguageSpec} onChange={(event) => setPearsonEnglishLanguageSpec(event.target.value as "1EN0" | "1EN2")} className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-800 p-3 text-white">
                    <option value="1EN0">English Language (1EN0)</option>
                    <option value="1EN2">English Language 2.0 (1EN2)</option>
                  </select>
                </label>
              ) : null}
              {level === "GCSE" && subject === "Maths" && ["AQA", "Pearson Edexcel", "OCR", "WJEC", "Eduqas"].includes(examBoard) ? (
                <label className="block text-sm font-semibold text-slate-200">
                  {copy("tierLabel", "Exam tier")}
                  <select
                    value={tier}
                    onChange={(event) => setTier(event.target.value as "Foundation" | "Higher")}
                    className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-800 p-3 text-white"
                  >
                    <option value="Foundation">{copy("foundationTier", "Foundation")}</option>
                    <option value="Higher">{copy("higherTier", "Higher")}</option>
                  </select>
                </label>
              ) : null}
              <p className="text-xs leading-relaxed text-slate-400 sm:col-span-2">
                {usesBoardSpecificBank
                  ? usesOcrAlevelEnglishLiteratureBank ? "Verified board-specific bank · OCR A-level English Literature (H472)." : usesOcrAlevelMathsBank ? "Verified board-specific bank · OCR A-level Mathematics (H240/H640)." : usesOcrAlevelPhysicsBank ? "Verified board-specific bank · OCR A-level Physics (H556/H557)." : usesOcrAlevelChemistryBank ? "Verified board-specific bank · OCR A-level Chemistry (H432/H433)." : usesOcrAlevelBiologyBank ? "Verified board-specific bank · OCR A-level Biology (H420/H422)." : usesOcrAlevelEnglishLanguageBank ? "Verified board-specific bank · OCR A-level English Language (H470)." : usesOcrPhysicsBank ? "Verified board-specific bank · OCR GCSE Physics (J249/J259)." : usesOcrChemistryBank ? "Verified board-specific bank · OCR GCSE Chemistry (J248/J258)." : usesOcrBiologyBank ? "Verified board-specific bank · OCR GCSE Biology (J247/J257)." : usesOcrEnglishLanguageBank ? "Verified board-specific bank · OCR GCSE English Language (J351)." : usesOcrEnglishLiteratureBank ? "Verified board-specific bank · OCR GCSE English Literature (J352)." : usesPearsonAlevelEnglishLiteratureBank ? "Verified board-specific bank · Pearson Edexcel A-level English Literature (9ET0)." : usesPearsonAlevelEnglishLanguageBank ? "Verified board-specific bank · Pearson Edexcel A-level English Language (9EN0)." : usesPearsonAlevelMathsBank ? "Verified board-specific bank · Pearson Edexcel A-level Mathematics (9MA0)." : usesPearsonAlevelBiologyBank ? "Verified board-specific bank · Pearson Edexcel A-level Biology (9BI0/9BN0)." : usesPearsonAlevelPhysicsBank ? "Verified board-specific bank · Pearson Edexcel A-level Physics (9PH0)." : usesPearsonAlevelChemistryBank ? "Verified board-specific bank · Pearson Edexcel A-level Chemistry (9CH0)." : usesEduqasAlevelEnglishLiteratureBank ? "Verified board-specific bank · Eduqas A-level English Literature (A720QS)." : usesEduqasAlevelEnglishLanguageBank ? "Verified board-specific bank · Eduqas A-level English Language (A700QS)." : usesEduqasAlevelPhysicsBank ? "Verified board-specific bank · Eduqas A-level Physics (A420QS)." : usesEduqasAlevelChemistryBank ? "Verified board-specific bank · Eduqas A-level Chemistry (A410QS)." : usesEduqasAlevelBiologyBank ? "Verified board-specific bank · Eduqas A-level Biology (A400QS)." : usesWjecAlevelEnglishLiteratureBank ? "Verified board-specific bank · WJEC A-level English Literature (1720QS)." : usesWjecAlevelEnglishLanguageBank ? "Verified board-specific bank · WJEC A-level English Language (1700QS)." : usesWjecAlevelPhysicsBank ? "Verified board-specific bank · WJEC A-level Physics (1420QS)." : usesWjecAlevelChemistryBank ? "Verified board-specific bank · WJEC A-level Chemistry (1410QS)." : usesWjecAlevelBiologyBank ? "Verified board-specific bank · WJEC A-level Biology (1400QS)." : usesWjecAlevelMathsBank ? "Verified board-specific bank · WJEC A-level Mathematics (1300QS)." : usesWjecBiologyBank ? "Verified board-specific bank · WJEC GCSE Biology (3400QS)." : usesWjecChemistryBank ? "Verified board-specific bank · WJEC GCSE Chemistry (3410QS)." : usesWjecPhysicsBank ? "Verified board-specific bank · WJEC GCSE Physics (3420QS)." : usesWjecMathsBank ? "Verified board-specific bank · WJEC GCSE Mathematics and Numeracy (3320QD)." : usesEduqasMathsBank ? "Verified board-specific bank · Eduqas GCSE Mathematics (C300QS)." : usesEduqasEnglishLanguageBank ? "Verified board-specific bank · Eduqas GCSE English Language (C700QS)." : usesEduqasEnglishLiteratureBank ? "Verified board-specific bank · Eduqas GCSE English Literature (C720QS)." : usesAqaAlevelEnglishLiteratureBank ? "Verified board-specific bank · AQA A-level English Literature (7712/7717)." : usesAqaAlevelEnglishLanguageBank ? "Verified board-specific bank · AQA A-level English Language (7702)." : usesAqaAlevelMathsBank ? "Verified board-specific bank · AQA A-level Mathematics (7357)." : usesAqaAlevelPhysicsBank ? "Verified board-specific bank · AQA A-level Physics (7408)." : usesAqaAlevelChemistryBank ? "Verified board-specific bank · AQA A-level Chemistry (7405)." : usesAqaAlevelBiologyBank ? "Verified board-specific bank · AQA A-level Biology (7402)." : usesAqaEnglishLanguageBank ? "Verified board-specific bank · AQA GCSE English Language (8700)." : usesAqaBiologyBank ? "Verified board-specific bank · AQA GCSE Biology (8461)." : usesAqaChemistryBank ? "Verified board-specific bank · AQA GCSE Chemistry (8462)." : usesAqaPhysicsBank ? "Verified board-specific bank · AQA GCSE Physics (8463)." : usesAqaEnglishLiteratureBank ? "Verified board-specific bank · AQA GCSE English Literature (8702)." : usesPearsonEnglishLanguageBank ? `Verified board-specific bank · Pearson Edexcel GCSE English Language (${pearsonEnglishLanguageSpec}).` : usesPearsonEnglishLiteratureBank ? "Verified board-specific bank · Pearson Edexcel GCSE English Literature (1ET0)." : usesPearsonBiologyBank ? "Verified board-specific bank · Pearson Edexcel GCSE Biology (1BI0)." : usesPearsonChemistryBank ? "Verified board-specific bank · Pearson Edexcel GCSE Chemistry (1CH0)." : usesPearsonPhysicsBank ? "Verified board-specific bank · Pearson Edexcel GCSE Physics (1PH0)." : usesAqaMathsBank ? "Verified board-specific bank · AQA GCSE Maths (8300)." : usesPearsonMathsBank ? "Verified board-specific bank · Pearson Edexcel GCSE Maths (1MA1)." : "Verified board-specific bank · OCR GCSE Maths (J560)."
                  : copy("generalBankNote", "General revision practice for now. This selection's board-specific question bank is still being built and will not be presented as exam-board-verified.")}
              </p>
            </div>

            <div className="mb-6 rounded-2xl bg-slate-800 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-bold">{copy("rivalsHeading", "Your practice rivals")}</span>
                <span className="text-cyan-300">{copy("rivalsCount", "You + 19 computer rivals")}</span>
              </div>
              <p className="mb-3 text-xs text-slate-400">{copy("practiceNote", "Practice mode · computer-controlled opponents, not live players")}</p>
              <div className="flex flex-wrap gap-2">
                {RIVALS.map((name) => (
                  <span key={name} className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                    {name}
                  </span>
                ))}
                <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
                  {copy("youLabel", "YOU")}
                </span>
              </div>
            </div>

            <div className="mb-4 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-center">
              <p className="text-2xl font-black text-cyan-300">{unseenQuestionCount > 0 ? unseenQuestionCount : availableQuestionCount}</p>
              <p className="text-xs text-slate-400">{usesBoardSpecificBank
                ? unseenQuestionCount > 0
                  ? `${unseenQuestionCount} ${copy("questionsLeftBoard", "unseen questions left")} ${examBoard} ${tier}`
                  : `All ${availableQuestionCount} ${copy("allBoardQuestionsDone", "questions completed · fresh shuffled cycle ready")}`
                : unseenQuestionCount > 0
                  ? `${unseenQuestionCount} ${copy("questionsLeftGeneral", "unseen general revision questions left")}`
                  : `All ${availableQuestionCount} general ${copy("allQuestionsDone", "questions completed · fresh shuffled cycle ready")}`}</p>
            </div>
            <p className="mb-4 text-center text-xs text-slate-400">{copy("nextRaceLabel", "Next race:")} {nextRoundQuestionCount} {nextRoundQuestionCount === 1 ? copy("questionWord", "question") : copy("questionPlural", "questions")} · shuffled from your unseen questions</p>
            <button
              onClick={startRace}
              disabled={availableQuestionCount === 0}
              className="w-full rounded-xl bg-cyan-400 py-4 text-lg font-black text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copy("startButton", "START THE RACE →")}
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              {copy("raceRules", "10 questions per race · 30 seconds each · No repeats until your selected bank has been exhausted")}
            </p>
          </section>
        )}

        {(stage === "playing" || stage === "feedback") && current && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="rounded-full bg-cyan-400/15 px-3 py-2 text-sm font-bold text-cyan-300">
                {level} · {subject}{usesBoardSpecificBank ? (usesOcrAlevelEnglishLiteratureBank ? " · OCR H472" : usesOcrAlevelMathsBank ? " · OCR H240/H640" : usesOcrAlevelPhysicsBank ? " · OCR H556/H557" : usesOcrAlevelChemistryBank ? " · OCR H432/H433" : usesOcrAlevelBiologyBank ? " · OCR H420/H422" : usesOcrAlevelEnglishLanguageBank ? " · OCR H470" : usesOcrPhysicsBank ? " · OCR J249/J259" : usesOcrChemistryBank ? " · OCR J248/J258" : usesOcrBiologyBank ? " · OCR J247/J257" : usesOcrEnglishLanguageBank ? " · OCR J351" : usesOcrEnglishLiteratureBank ? " · OCR J352" : usesWjecBiologyBank ? " · WJEC 3400QS" : usesWjecChemistryBank ? " · WJEC 3410QS" : usesWjecPhysicsBank ? " · WJEC 3420QS" : usesWjecMathsBank ? ` · WJEC 3320QD · ${tier}` : usesEduqasMathsBank ? ` · Eduqas C300QS · ${tier}` : usesEduqasEnglishLanguageBank ? " · Eduqas C700QS" : usesEduqasEnglishLiteratureBank ? " · Eduqas C720QS" : usesAqaEnglishLanguageBank ? " · AQA 8700" : usesAqaBiologyBank ? " · AQA 8461" : usesAqaChemistryBank ? " · AQA 8462" : usesAqaPhysicsBank ? " · AQA 8463" : usesAqaEnglishLiteratureBank ? " · AQA 8702" : usesPearsonEnglishLanguageBank ? ` · Pearson Edexcel ${pearsonEnglishLanguageSpec}` : usesPearsonBiologyBank ? " · Pearson Edexcel 1BI0" : usesPearsonChemistryBank ? " · Pearson Edexcel 1CH0" : usesPearsonPhysicsBank ? " · Pearson Edexcel 1PH0" : usesPearsonEnglishLiteratureBank ? " · Pearson Edexcel 1ET0" : usesAqaMathsBank ? ` · AQA 8300 · ${tier}` : usesPearsonMathsBank ? ` · Pearson Edexcel 1MA1 · ${tier}` : ` · OCR J560 · ${tier}`) : " · General revision"}
              </span>
              <span className="text-sm text-slate-400">
                {copy("questionLabel", "Question")} {index + 1} {copy("questionOf", "of")} {questions.length}
              </span>
            </div>

            <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${((index + (stage === "feedback" ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>

            <div className="mb-6 flex items-center justify-between rounded-2xl bg-slate-800 p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">{copy("score", "Your score")}</p>
                <p className="text-2xl font-black text-cyan-300">{score.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-slate-400">{copy("streak", "Current streak")}</p>
                <p className="text-2xl font-black text-amber-300">{streak} 🔥</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wider text-slate-400">{copy("time", "Time available")}</p>
                <p className="text-3xl font-black tabular-nums text-white">
                  {stage === "feedback" ? "—" : `${timeLeft}s`}
                </p>
              </div>
            </div>

            {current.topic && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {current.topic}{current.subtopic ? ` · ${current.subtopic.replaceAll("-", " ")}` : ""}{current.tier ? ` · ${current.tier}` : ""}{current.difficulty ? ` · ${current.difficulty}` : ""}
              </p>
            )}
            <h2 className="mb-7 text-2xl font-bold leading-snug sm:text-3xl">
              {current.question}
            </h2>

            <div className="grid gap-3">
              {current.answers.map((answer, i) => {
                const isCorrect = i === current.correct;
                const isSelected = selected === i;
                let style = "border-slate-700 bg-slate-800 hover:border-cyan-400 hover:bg-slate-700";
                if (stage === "feedback" && isCorrect) style = "border-green-400 bg-green-400/15 text-green-300";
                else if (stage === "feedback" && isSelected) style = "border-red-400 bg-red-400/15 text-red-300";

                return (
                  <button
                    key={answer}
                    disabled={stage !== "playing"}
                    aria-pressed={isSelected}
                    onClick={() => chooseAnswer(i)}
                    className={`rounded-xl border p-4 text-left font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${style}`}
                  >
                    <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700 text-sm">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {answer}
                    {stage === "feedback" && isCorrect && <span className="float-right">✓</span>}
                    {stage === "feedback" && isSelected && !isCorrect && <span className="float-right">✕</span>}
                  </button>
                );
              })}
            </div>

            {stage === "playing" && (
              <button
                onClick={skipQuestion}
                className="mt-4 w-full rounded-xl border border-slate-600 py-3 text-sm font-semibold text-slate-300 hover:border-slate-400 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                {copy("skipButton", "SKIP THIS QUESTION")}
              </button>
            )}

            {stage === "feedback" && (
              <div role="status" aria-live="polite" className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-5">
                <p className={`mb-2 font-bold ${selected === -1 || selected === -2 ? "text-amber-300" : selected === current.correct ? "text-green-400" : "text-red-400"}`}>
                  {selected === -1 ? copy("feedbackTimeUp", "Time is up. Take a look at the explanation.") : selected === -2 ? copy("feedbackSkipped", "Question skipped. Take a look at the explanation.") : selected === current.correct ? copy("feedbackCorrect", "Correct! Great work.") : copy("feedbackIncorrect", "Not quite. Keep going!")}
                </p>
                {selected !== null && selected >= 0 && selected === current.correct && (
                  <>
                    <p className="mb-1 text-sm font-bold text-cyan-300">+{lastPoints.toLocaleString()} {copy("pointsEarned", "points earned")}</p>
                    <p className="mb-2 text-xs text-slate-400">500 {copy("pointsBase", "base")} · +{lastSpeedBonus} {copy("pointsSpeed", "speed bonus")} · +{lastStreakBonus} {copy("pointsStreak", "streak bonus")}</p>
                  </>
                )}
                {selected !== -1 && selected !== current.correct && (
                  <p className="mb-2 text-sm text-slate-400">{copy("noPoints", "No points for this question. Your streak resets, but your total score is not reduced.")}</p>
                )}
                <p className="text-sm leading-relaxed text-slate-300">{current.explanation}</p>
                {current.learningObjective && (
                  <p className="mt-3 text-xs text-slate-400">{copy("skillFocus", "Skill focus:")} {current.learningObjective}</p>
                )}
                <button
                  onClick={nextQuestion}
                  className="mt-5 w-full rounded-xl bg-cyan-400 py-3 font-black text-slate-950 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  {index + 1 === questions.length ? copy("seeResults", "SEE MY RESULTS →") : copy("nextQuestionButton", "NEXT QUESTION →")}
                </button>
              </div>
            )}
          </section>
        )}

        {stage === "results" && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="text-center">
              <div className="mb-3 text-6xl">{position === 1 ? "🏆" : position <= 5 ? "🥈" : "🏁"}</div>
              <h2 className="text-3xl font-black">{copy("raceComplete", "RACE COMPLETE!")}</h2>
              <p className="mt-2 text-slate-400">{level} · {subject}{usesBoardSpecificBank ? (usesOcrEnglishLanguageBank ? " · OCR J351" : usesOcrEnglishLiteratureBank ? " · OCR J352" : usesWjecBiologyBank ? " · WJEC 3400QS" : usesWjecChemistryBank ? " · WJEC 3410QS" : usesWjecPhysicsBank ? " · WJEC 3420QS" : usesWjecMathsBank ? ` · WJEC 3320QD · ${tier}` : usesEduqasMathsBank ? ` · Eduqas C300QS · ${tier}` : usesEduqasEnglishLanguageBank ? " · Eduqas C700QS" : usesEduqasEnglishLiteratureBank ? " · Eduqas C720QS" : usesAqaEnglishLanguageBank ? " · AQA 8700" : usesAqaBiologyBank ? " · AQA 8461" : usesAqaChemistryBank ? " · AQA 8462" : usesAqaPhysicsBank ? " · AQA 8463" : usesAqaEnglishLiteratureBank ? " · AQA 8702" : usesPearsonEnglishLanguageBank ? ` · Pearson Edexcel ${pearsonEnglishLanguageSpec}` : usesPearsonEnglishLiteratureBank ? " · Pearson Edexcel 1ET0" : usesPearsonBiologyBank ? " · Pearson Edexcel 1BI0" : usesPearsonChemistryBank ? " · Pearson Edexcel 1CH0" : usesPearsonPhysicsBank ? " · Pearson Edexcel 1PH0" : usesAqaMathsBank ? ` · AQA 8300 · ${tier}` : usesPearsonMathsBank ? ` · Pearson Edexcel 1MA1 · ${tier}` : " · OCR J560") : " · General revision"}</p>
              <p className="mt-6 text-5xl font-black text-cyan-300">{position}{position === 1 ? "st" : position === 2 ? "nd" : position === 3 ? "rd" : "th"}</p>
              <p className="mt-1 text-slate-400">{copy("outOfPlayers", "out of 20 players")}</p>
              <p className="mt-5 text-2xl font-bold">{score.toLocaleString()} {copy("pointsLabel", "points")}</p>
              <p className="mt-2 text-slate-400">
                {copy("youGot", "You got")} {answers.filter(Boolean).length} {copy("outOf", "out of")} {questions.length} {copy("questionsCorrectAndBeat", "questions correct and beat")} {20 - position} {copy("rivalsLabel", "rivals.")}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-left sm:grid-cols-3">
                <div className="rounded-xl bg-slate-800 p-4"><p className="text-xs text-slate-400">{copy("accuracy", "Accuracy")}</p><p className="mt-1 text-2xl font-black">{Math.round((answers.filter(Boolean).length / Math.max(questions.length, 1)) * 100)}%</p></div>
                <div className="rounded-xl bg-slate-800 p-4"><p className="text-xs text-slate-400">{copy("bestStreak", "Best streak")}</p><p className="mt-1 text-2xl font-black">{bestStreak} 🔥</p></div>
                <div className="col-span-2 rounded-xl bg-slate-800 p-4 sm:col-span-1"><p className="text-xs text-slate-400">{copy("averageTime", "Average answer time")}</p><p className="mt-1 text-2xl font-black">{Math.round(raceTime / Math.max(answers.length, 1))}s</p></div>
              </div>
            </div>

            {questionReviews.length > 0 && (
              <div className="mt-8 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">{copy("reviewHeading", "Review your answers")}</h3>
                    <p className="mt-1 text-xs text-slate-400">{copy("reviewNote", "Every question includes the correct answer and an explanation.")}</p>
                  </div>
                  <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm font-bold text-amber-300">
                    {questionReviews.filter((item) => !item.isCorrect).length} {copy("toRevisit", "to revisit")}
                  </span>
                </div>
                <div className="space-y-4">
                  {questionReviews.map((item, i) => (
                    <div key={`${i}-${item.question}`} className="rounded-xl bg-slate-800 p-4">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <p className="font-semibold">{i + 1}. {item.question}</p>
                        <span className={`shrink-0 text-xs font-bold ${item.isCorrect ? "text-green-300" : "text-amber-300"}`}>
                          {item.isCorrect ? copy("correct", "CORRECT") : item.skipped ? copy("skipped", "SKIPPED") : item.timedOut ? copy("timedOut", "TIME UP") : copy("incorrect", "INCORRECT")}
                        </span>
                      </div>
                      {(item.topic || item.subtopic) && (
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyan-300">{item.topic}{item.subtopic ? ` · ${item.subtopic.replaceAll("-", " ")}` : ""}</p>
                      )}
                      <p className="mt-2 text-sm text-slate-300">{copy("yourAnswer", "Your answer:")} {item.chosenAnswer}</p>
                      {!item.isCorrect && (
                        <p className="mt-1 text-sm font-semibold text-green-300">{copy("correctAnswer", "Correct answer:")} {item.correctAnswer}</p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.explanation}</p>
                      {item.learningObjective && <p className="mt-2 text-xs text-slate-400">{copy("skillFocus", "Skill focus:")} {item.learningObjective}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <h3 className="mb-4 text-xl font-bold">{copy("leaderboard", "Final leaderboard")}</h3>
              <div className="space-y-2">
                {leaderboard.map((player, i) => (
                  <div
                    key={player.name}
                    className={`flex items-center justify-between rounded-xl p-3 ${
                      player.name === "YOU" ? "border border-cyan-400 bg-cyan-400/15" : "bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 font-bold text-slate-400">{i + 1}.</span>
                      <span className={`font-semibold ${player.name === "YOU" ? "text-cyan-300" : ""}`}>
                        {player.name === "YOU" ? copy("youLabel", "YOU") : player.name}
                      </span>
                    </div>
                    <span className="font-bold">{player.score.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {answers.some((answer) => !answer) && (
              <button
                onClick={startRetryRace}
                className="mt-7 w-full rounded-xl border border-amber-400/50 bg-amber-400/10 py-4 font-black text-amber-200 hover:bg-amber-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                {answers.filter((answer) => !answer).length === 1 ? copy("retrySingular", "RETRY MISSED QUESTION →") : copy("retryPlural", "RETRY MISSED QUESTIONS →")}
              </button>
            )}

            <button
              onClick={() => setStage("setup")}
              className="mt-7 w-full rounded-xl bg-cyan-400 py-4 font-black text-slate-950 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              {copy("raceAgain", "RACE AGAIN →")}
            </button>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          {copy("footerLine", "Exam Race · Interactive Education · GCSE and A-level revision")}
        </p>
      </div>
    </main>
  );
}
