import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, FileText, GraduationCap, Info, Save, ShieldCheck, Sparkles, Target, Trophy } from "lucide-react";
import { buildExamSimulatorQuestionSet, getVerifiedExamSimulatorBank } from "@/lib/exam-simulator-bank";
import { buildExamResultCsv } from "@/lib/exam-simulator-export";
import { countWords, getRemainingExamSeconds, getWrittenAssessmentStatus, markExamPaper, markExamQuestion } from "@/lib/exam-simulator-marking";
import { GCSE_FULL_MOCKS_BY_BOARD, type OriginalMockBlueprint } from "@/lib/exam-simulator-mock-papers";
import { ALEVEL_FULL_MOCKS_BY_BOARD } from "@/lib/exam-simulator-alevel-catalogue";
import { getMockBlueprintMaximumMarks, getMockBlueprintQuestionCount, selectMockBlueprintQuestions } from "@/lib/exam-simulator-mock-selection";
import { filterMockBlueprintsForTier } from "@/lib/exam-simulator-tier-filter";
import { readJsonSafely, writeJsonSafely } from "@/lib/exam-simulator-storage";

type Level = "GCSE" | "A-level";
type Board = "AQA" | "Pearson Edexcel" | "OCR" | "WJEC" | "Eduqas" | "CCEA";
type Subject = "Mathematics" | "Combined Science" | "English Language" | "English Literature" | "Biology" | "Chemistry" | "Physics" | "Business" | "Economics" | "Geography" | "History" | "Computer Science" | "Psychology" | "Sociology" | "Religious Studies" | "Religious Studies A" | "Religious Studies B" | "Politics" | "Combined Science: Synergy";
type Question = { id: string; title: string; prompt: string; marks: number; spagMarks?: number; guidance: string; keywords: string[]; type: "short" | "long" | "calculation" | "mcq"; options?: [string, string, string, string] | [string, string, string, string, string]; correctAnswerIndex?: number; topic?: string; difficulty?: string; specificationCode?: string; specificationReference?: string; learningObjective?: string };
type Paper = { id: string; level: Level; board: Board; subject: Subject; tier: string; title: string; duration: number; questions: Question[]; format?: "board-bank-mcq" | "general-sampler" | "full-mock"; paperNumber?: number; specificationCode?: string; topics?: string[]; questionTypes?: string[]; calculatorAllowed?: boolean; sourceMaterial?: { title: string; text: string }[] };

const BOARDS: Board[] = ["AQA", "Pearson Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];
const SUBJECTS: Subject[] = ["Mathematics", "Combined Science", "English Language", "English Literature", "Biology", "Chemistry", "Physics", "Business", "Economics", "Geography", "History", "Computer Science", "Psychology", "Sociology", "Religious Studies", "Religious Studies A", "Religious Studies B", "Politics", "Combined Science: Synergy"];
const GCSE_TIER_SUBJECTS: Subject[] = ["Mathematics", "Biology", "Chemistry", "Physics", "Combined Science", "Combined Science: Synergy"];
function usesGcseTier(subject: Subject) { return GCSE_TIER_SUBJECTS.includes(subject); }
const QUESTION_SETS: Record<Subject, { gcse: Question[]; alevel: Question[] }> = {
  "Religious Studies A": { gcse: [], alevel: [] },
  "Religious Studies B": { gcse: [], alevel: [] },
  Politics: { gcse: [], alevel: [] },
  "Combined Science: Synergy": { gcse: [], alevel: [] },
  Mathematics: {
    gcse: [
      { id:"m1", title:"Algebraic reasoning", prompt:"Solve the equation 3(2x − 5) = 4x + 7. Show each stage of your working.", marks:4, guidance:"Expand the brackets, collect the x terms, isolate x and show a valid sequence of steps.", keywords:["expand","collect","x = 11"], type:"calculation" },
      { id:"m2", title:"Ratio and proportion", prompt:"A recipe uses flour and sugar in the ratio 5:2. It uses 350 g of flour. Calculate the mass of sugar required. Show your method.", marks:3, guidance:"Find the value of one ratio part, then multiply by two.", keywords:["70","140"], type:"calculation" },
      { id:"m3", title:"Geometry", prompt:"The angles in a triangle are x, 2x and 3x. Calculate the size of each angle. Give reasons for your working.", marks:3, guidance:"Use the angle sum of a triangle and solve 6x = 180.", keywords:["180","30","60","90"], type:"calculation" },
      { id:"m4", title:"Statistics", prompt:"Explain why the median may be a more suitable average than the mean for a data set containing one extremely large value.", marks:2, guidance:"Explain that the median is resistant to extreme values, whereas the mean is affected by them.", keywords:["outlier","extreme","affected","middle"], type:"short" },
    ],
    alevel: [
      { id:"ma1", title:"Differentiation", prompt:"Given f(x) = 3x³ − 5x² + 4x − 7, find f′(x) and the gradient of the curve at x = 2. Show your working.", marks:5, guidance:"Differentiate term by term, then substitute x = 2 into the derivative.", keywords:["9x","10x","4","20"], type:"calculation" },
      { id:"ma2", title:"Proof", prompt:"Prove that the sum of two consecutive odd integers is divisible by 4 when the integers differ by 2.", marks:4, guidance:"Represent the integers as 2n+1 and 2n+3 and simplify their sum. Check the claim carefully: the sum is 4n+4.", keywords:["2n+1","2n+3","4n+4"], type:"long" },
      { id:"ma3", title:"Trigonometry", prompt:"Solve 2sin(x) = 1 for 0° ≤ x < 360°. Give all solutions.", marks:3, guidance:"Find the reference angle and use the positive sine quadrants.", keywords:["30","150"], type:"calculation" },
    ],
  },
  Biology: {
    gcse: [
      { id:"b1", title:"Cell biology", prompt:"Describe how mitosis produces two genetically identical daughter cells.", marks:4, guidance:"Include DNA replication, chromosome separation, nuclear division and cell division.", keywords:["DNA","chromosome","nucleus","identical"], type:"long" },
      { id:"b2", title:"Organisation", prompt:"Explain how the structure of the small intestine is adapted for the absorption of digested food molecules.", marks:4, guidance:"Consider surface area, villi, microvilli, blood supply and diffusion distance.", keywords:["villi","surface area","blood","thin"], type:"long" },
      { id:"b3", title:"Bioenergetics", prompt:"Write the word equation for aerobic respiration and explain why cells need the energy released.", marks:3, guidance:"State glucose + oxygen → carbon dioxide + water, and link energy to cellular processes.", keywords:["glucose","oxygen","carbon dioxide","water","energy"], type:"short" },
    ],
    alevel: [
      { id:"ba1", title:"Membranes and transport", prompt:"Explain how the fluid mosaic model accounts for the structure and selective permeability of cell-surface membranes.", marks:6, guidance:"Discuss phospholipid bilayer, hydrophilic heads, hydrophobic tails, proteins and transport pathways.", keywords:["phospholipid","bilayer","hydrophilic","hydrophobic","protein"], type:"long" },
      { id:"ba2", title:"Gene expression", prompt:"Explain how a change in the base sequence of DNA can alter the primary structure of a polypeptide and potentially affect phenotype.", marks:5, guidance:"Link mutation to codons, amino acid sequence, folding and protein function.", keywords:["mutation","codon","amino acid","sequence","protein"], type:"long" },
      { id:"ba3", title:"Populations", prompt:"Describe how natural selection can lead to a change in allele frequency in a population over generations.", marks:5, guidance:"Explain variation, selection pressure, differential reproductive success and inheritance.", keywords:["variation","selection","reproduce","allele","inherit"], type:"long" },
    ],
  },
  Chemistry: {
    gcse: [
      { id:"c1", title:"Atomic structure", prompt:"An atom has 17 protons, 18 neutrons and 17 electrons. State its atomic number, mass number and explain why the atom has no overall charge.", marks:3, guidance:"Atomic number is proton number; mass number is protons plus neutrons; equal positive and negative charges cancel.", keywords:["17","35","equal","charge"], type:"short" },
      { id:"c2", title:"Bonding", prompt:"Explain why sodium chloride has a high melting point.", marks:3, guidance:"Refer to a giant ionic lattice, oppositely charged ions and strong electrostatic attractions requiring substantial energy to overcome.", keywords:["ionic","lattice","electrostatic","attraction","energy"], type:"long" },
      { id:"c3", title:"Rates of reaction", prompt:"Explain, using collision theory, why increasing temperature usually increases the rate of a chemical reaction.", marks:3, guidance:"Particles have more kinetic energy, collide more frequently and a greater proportion exceed activation energy.", keywords:["kinetic","collision","activation energy","frequency"], type:"long" },
    ],
    alevel: [
      { id:"ca1", title:"Equilibria", prompt:"For a reversible exothermic reaction at equilibrium, explain the effect of increasing temperature on the equilibrium position.", marks:4, guidance:"Apply Le Chatelier's principle: the equilibrium shifts in the endothermic direction to oppose the temperature increase.", keywords:["endothermic","shift","oppose","equilibrium"], type:"long" },
      { id:"ca2", title:"Kinetics", prompt:"Explain how a Maxwell–Boltzmann distribution changes when temperature increases, and relate this to reaction rate.", marks:5, guidance:"Describe a lower, broader curve shifted towards higher energies and a larger fraction of molecules above activation energy.", keywords:["broader","lower","activation energy","fraction","rate"], type:"long" },
      { id:"ca3", title:"Organic chemistry", prompt:"Explain why an aldehyde can be oxidised to a carboxylic acid and identify a suitable oxidising agent.", marks:3, guidance:"Describe oxidation of the aldehyde functional group and name acidified potassium dichromate(VI) or another valid reagent.", keywords:["carboxylic","acidified","dichromate","oxidation"], type:"short" },
    ],
  },
  Physics: {
    gcse: [
      { id:"p1", title:"Energy", prompt:"A 2 kg object is lifted vertically through 3 m. Calculate the increase in gravitational potential energy. Take g = 10 N/kg.", marks:2, guidance:"Use ΔGPE = mgh and include the unit joules.", keywords:["2","10","3","60","joule"], type:"calculation" },
      { id:"p2", title:"Electricity", prompt:"Explain why connecting two identical lamps in series to a fixed-voltage supply makes each lamp less bright than connecting one lamp alone.", marks:3, guidance:"Explain that total resistance increases, current decreases, and power transferred by each lamp is reduced.", keywords:["resistance","current","power","decrease"], type:"long" },
      { id:"p3", title:"Waves", prompt:"Describe how to determine the frequency of a wave if its speed and wavelength are known.", marks:2, guidance:"Use wave speed = frequency × wavelength and rearrange correctly.", keywords:["speed","frequency","wavelength","divide"], type:"short" },
    ],
    alevel: [
      { id:"pa1", title:"Mechanics", prompt:"A particle starts from rest and accelerates uniformly at 2.5 m s⁻² for 8.0 s. Calculate its final speed and displacement.", marks:4, guidance:"Use v = u + at and s = ut + ½at² with consistent units.", keywords:["20","80","m/s","m"], type:"calculation" },
      { id:"pa2", title:"Electric fields", prompt:"Explain why the electric field strength between two oppositely charged parallel plates is approximately uniform away from the edges.", marks:3, guidance:"Discuss parallel, equally spaced field lines and constant force per unit positive charge.", keywords:["parallel","equally spaced","constant","force"], type:"long" },
      { id:"pa3", title:"Quantum physics", prompt:"Describe the photoelectric effect and explain why increasing light intensity does not increase the maximum kinetic energy of emitted electrons.", marks:5, guidance:"Explain photon energy hf, one-photon-one-electron interaction and the role of frequency rather than intensity.", keywords:["photon","frequency","work function","kinetic energy"], type:"long" },
    ],
  },
  "Combined Science": {
    gcse: [
      { id:"combined-gcse-cells", title:"Cell biology", prompt:"Explain how a specialised cell is adapted to carry out its function, using a red blood cell or root hair cell as an example.", marks:4, guidance:"Award for relevant structural adaptations linked to function, such as biconcave shape, no nucleus and haemoglobin, or long extension and large surface area.", keywords:["adapted","function","surface area","haemoglobin","biconcave"], type:"long" },
      { id:"combined-gcse-energy", title:"Energy transfers", prompt:"A device transfers 600 J of useful energy from 800 J supplied. Calculate its efficiency as a percentage and state where some wasted energy may be transferred.", marks:4, guidance:"Efficiency = 600/800 × 100 = 75%; wasted energy may be dissipated to surroundings by heating or sound.", keywords:["75","efficiency","heating","sound"], type:"calculation" },
    ],
    alevel: [
      { id:"combined-alevel-homeostasis", title:"Homeostasis", prompt:"Explain how negative feedback helps maintain a stable internal environment, using blood glucose regulation as an example.", marks:6, guidance:"Explain deviation from set point, receptors/control centre, insulin or glucagon response, effector action and restoration towards normal level.", keywords:["negative feedback","insulin","glucagon","receptors","set point"], type:"long" },
      { id:"combined-alevel-equilibrium", title:"Chemical equilibrium", prompt:"For a reversible exothermic reaction, explain how increasing temperature affects the equilibrium position and the relative amounts of reactants and products.", marks:5, guidance:"Equilibrium shifts in the endothermic direction to oppose the increase in temperature, reducing product yield for the forward exothermic reaction.", keywords:["endothermic","shift","temperature","yield"], type:"long" },
    ],
  },
  Business: {
    gcse: [
      { id:"bus1", title:"Business objectives", prompt:"A small independent bakery wants to increase its market share. Explain one way this objective could influence its pricing decisions.", marks:3, guidance:"Link the objective to a competitive pricing approach, supported by a relevant explanation.", keywords:["competitive","price","lower","customers","market share"], type:"long" },
      { id:"bus2", title:"Cash flow", prompt:"Explain one reason why a profitable business might still experience cash-flow problems.", marks:3, guidance:"Distinguish profit from cash timing and explain delayed customer payments or high short-term outflows.", keywords:["cash","timing","late","payment","outflow"], type:"long" },
    ],
    alevel: [
      { id:"busa1", title:"Strategic positioning", prompt:"Evaluate how a business could use differentiation to build a sustainable competitive advantage in a crowded market.", marks:8, guidance:"Develop a balanced evaluation of customer value, pricing power, costs, imitation and long-term positioning.", keywords:["differentiation","customer","value","cost","advantage","imitation"], type:"long" },
      { id:"busa2", title:"Investment appraisal", prompt:"Explain why a business should consider both quantitative and qualitative factors before accepting a major investment project.", marks:6, guidance:"Consider financial returns and risk alongside people, reputation, capacity and strategic fit.", keywords:["financial","risk","reputation","strategy","stakeholder"], type:"long" },
    ],
  },
  Economics: {
    gcse: [
      { id:"eco1", title:"Supply and demand", prompt:"Explain how an increase in consumer income could affect demand for a normal good.", marks:3, guidance:"Explain the demand curve shift to the right and the likely effect on equilibrium price and quantity, other things equal.", keywords:["demand","right","price","quantity","income"], type:"long" },
      { id:"eco2", title:"Inflation", prompt:"Explain one way unexpected inflation can affect people whose incomes are fixed in cash terms.", marks:2, guidance:"Explain the fall in purchasing power and real income.", keywords:["purchasing power","real income","prices"], type:"short" },
    ],
    alevel: [
      { id:"ecoa1", title:"Market failure", prompt:"Evaluate whether a tax is an effective way to reduce consumption of a product that creates negative externalities.", marks:10, guidance:"Explain external costs and the role of a tax, then evaluate information problems, elasticity, distributional effects and alternatives.", keywords:["external","cost","tax","elasticity","regressive","information"], type:"long" },
      { id:"ecoa2", title:"Macroeconomic policy", prompt:"Assess the possible conflicts between low inflation and high economic growth when monetary policy is tightened.", marks:8, guidance:"Develop transmission channels through interest rates, consumption, investment, aggregate demand and time lags.", keywords:["interest","consumption","investment","aggregate demand","growth","inflation"], type:"long" },
    ],
  },
  Geography: {
    gcse: [
      { id:"geo1", title:"Urban environments", prompt:"Explain two ways rapid urban growth can create challenges for people living in a city in a lower-income country.", marks:4, guidance:"Develop two distinct impacts such as pressure on housing, sanitation, transport, employment or services.", keywords:["housing","sanitation","transport","services","employment"], type:"long" },
      { id:"geo2", title:"Physical landscapes", prompt:"Describe how a river transports its load by saltation and suspension.", marks:3, guidance:"Distinguish bouncing larger particles from fine material carried within the water.", keywords:["bounce","particles","fine","carried","water"], type:"long" },
    ],
    alevel: [
      { id:"geoa1", title:"Coastal systems", prompt:"Evaluate how far hard engineering can provide a sustainable response to coastal erosion and flood risk.", marks:10, guidance:"Compare protection benefits with costs, sediment impacts, environmental effects and longer-term adaptation.", keywords:["erosion","flood","cost","sediment","environment","adaptation"], type:"long" },
      { id:"geoa2", title:"Global systems", prompt:"Explain how globalisation can create uneven development between places.", marks:8, guidance:"Consider investment, trade, employment, value chains, power relationships and uneven distribution of gains.", keywords:["investment","trade","employment","value chain","uneven","development"], type:"long" },
    ],
  },
  History: {
    gcse: [
      { id:"his1", title:"Causation", prompt:"Explain two reasons why a government might introduce a major programme of social or economic reform.", marks:6, guidance:"Identify two distinct causes and explain how each contributed to the decision to reform.", keywords:["reason","because","pressure","economy","society","reform"], type:"long" },
      { id:"his2", title:"Historical interpretations", prompt:"What is one limitation of using a single contemporary source to reach a conclusion about a historical event?", marks:3, guidance:"Explain issues such as perspective, purpose, audience, representativeness or missing context.", keywords:["perspective","purpose","audience","context","representative"], type:"long" },
    ],
    alevel: [
      { id:"hisa1", title:"Historical debate", prompt:"Assess the view that economic factors were the most important cause of a major political turning point you have studied.", marks:20, guidance:"Build a sustained argument, weigh economic factors against alternatives and support judgements with precise historical evidence.", keywords:["economic","political","evidence","cause","factor","judgement"], type:"long" },
      { id:"hisa2", title:"Change and continuity", prompt:"To what extent did a period of reform produce lasting social change? Use specific evidence from your course.", marks:20, guidance:"Evaluate both change and continuity across relevant groups and over time, supported by precise evidence.", keywords:["change","continuity","social","evidence","extent","lasting"], type:"long" },
    ],
  },
  "Computer Science": {
    gcse: [
      { id:"cs1", title:"Data representation", prompt:"Explain why a computer uses binary to represent data and describe the role of a bit.", marks:3, guidance:"Explain the two-state representation and identify a bit as one binary digit.", keywords:["binary","two","state","bit","digit"], type:"long" },
      { id:"cs2", title:"Algorithms", prompt:"Describe how a linear search finds a target value in an unordered list.", marks:3, guidance:"Explain checking each item in sequence until the target is found or the list ends.", keywords:["each","item","sequence","target","end"], type:"long" },
    ],
    alevel: [
      { id:"csa1", title:"Algorithmic complexity", prompt:"Explain how time complexity helps compare algorithms and why Big O notation is useful.", marks:6, guidance:"Discuss growth in operations relative to input size and focus on asymptotic behaviour rather than machine-specific timings.", keywords:["input","size","growth","operations","asymptotic"], type:"long" },
      { id:"csa2", title:"Data structures", prompt:"Compare the suitability of a stack and a queue for managing tasks that must be processed in different orders.", marks:6, guidance:"Contrast last-in-first-out with first-in-first-out and apply each to an appropriate use case.", keywords:["last","first","LIFO","FIFO","order"], type:"long" },
    ],
  },
  Psychology: {
    gcse: [
      { id:"psy1", title:"Research methods", prompt:"Explain one strength and one limitation of using a questionnaire to investigate attitudes.", marks:4, guidance:"Consider standardised responses or reach alongside response bias, social desirability or limited depth.", keywords:["standardised","bias","social desirability","depth","responses"], type:"long" },
      { id:"psy2", title:"Memory", prompt:"Describe one way retrieval cues can help a person recall information.", marks:2, guidance:"Explain how a cue provides a prompt associated with the stored memory.", keywords:["cue","prompt","associated","memory"], type:"short" },
    ],
    alevel: [
      { id:"psya1", title:"Research evaluation", prompt:"Evaluate the use of laboratory experiments in psychological research.", marks:12, guidance:"Consider control and replicability alongside artificiality, demand characteristics, ethics and generalisability.", keywords:["control","replicability","artificial","demand","ethics","generalisability"], type:"long" },
      { id:"psya2", title:"Approaches", prompt:"Compare how two psychological approaches explain the development of behaviour, using relevant concepts.", marks:10, guidance:"Accurately explain each approach, compare assumptions and support the discussion with appropriate evidence.", keywords:["approach","assumption","behaviour","evidence","compare"], type:"long" },
    ],
  },
  Sociology: {
    gcse: [
      { id:"soc1", title:"Socialisation", prompt:"Explain how the family can act as an agent of primary socialisation.", marks:4, guidance:"Explain how norms, values, roles and expected behaviour are learned in early life.", keywords:["norms","values","roles","behaviour","learned"], type:"long" },
      { id:"soc2", title:"Research methods", prompt:"Identify one advantage and one disadvantage of using official statistics in sociological research.", marks:4, guidance:"Consider scale and comparability alongside recording practices, definitions and hidden experiences.", keywords:["scale","compare","recording","definition","hidden"], type:"long" },
    ],
    alevel: [
      { id:"soca1", title:"Social inequality", prompt:"Evaluate the view that social class remains the most important influence on life chances in contemporary society.", marks:20, guidance:"Develop a balanced argument using relevant sociological perspectives, evidence and comparisons with other factors.", keywords:["class","life chances","perspective","evidence","gender","ethnicity"], type:"long" },
      { id:"soca2", title:"Methods in context", prompt:"Assess the suitability of interviews for researching a sensitive social issue.", marks:10, guidance:"Evaluate rapport, depth and clarification against interviewer effects, disclosure, ethics and representativeness.", keywords:["rapport","depth","interviewer","ethics","representative"], type:"long" },
    ],
  },
  "Religious Studies": {
    gcse: [
      { id:"rs1", title:"Beliefs and teachings", prompt:"Explain two ways religious beliefs might influence a believer's response to poverty.", marks:4, guidance:"Give two distinct beliefs or teachings and explain how each could shape action.", keywords:["belief","teaching","charity","compassion","action"], type:"long" },
      { id:"rs2", title:"Ethical issues", prompt:"Give one argument for and one argument against the use of capital punishment, explaining each.", marks:4, guidance:"Present two reasoned and contrasting arguments without assuming all believers share one view.", keywords:["sanctity","life","justice","deterrence","wrong"], type:"long" },
    ],
    alevel: [
      { id:"rsa1", title:"Ethical theory", prompt:"Evaluate whether utilitarianism provides a convincing basis for making moral decisions.", marks:20, guidance:"Explain the principle and assess strengths, demanding cases, measurement, justice and competing ethical theories.", keywords:["utility","happiness","consequence","justice","measure","theory"], type:"long" },
      { id:"rsa2", title:"Philosophy of religion", prompt:"Assess the claim that the existence of suffering makes belief in an all-loving, all-powerful God unreasonable.", marks:20, guidance:"Develop and evaluate the problem of evil, possible theodicies and objections with a clear conclusion.", keywords:["suffering","evil","theodicy","free will","God","objection"], type:"long" },
    ],
  },
  "English Language": {
    gcse: [
      { id:"e1", title:"Reading analysis", prompt:"A writer describes a storm as 'the sky clenched its dark fists'. Analyse how the writer uses language to create an impression of the storm.", marks:8, guidance:"Select precise evidence, analyse methods and effects, and develop an interpretation supported by the quotation.", keywords:["personification","metaphor","fists","threat","violent"], type:"long" },
      { id:"e2", title:"Structure", prompt:"Explain how a writer might use a shift from a wide view of a setting to a close focus on one character to engage the reader.", marks:6, guidance:"Discuss focus, sequence, contrast and how the reader's attention or expectations are shaped.", keywords:["focus","contrast","reader","shift"], type:"long" },
      { id:"e3", title:"Writing", prompt:"Write the opening of a description of a place just before a significant event. Use deliberate language and structural choices.", marks:16, guidance:"Reward purposeful structure, vocabulary, sentence control, imagery, accuracy and an engaging voice.", keywords:["structure","vocabulary","sentence","imagery"], type:"long" },
    ],
    alevel: [
      { id:"ea1", title:"Language frameworks", prompt:"Analyse how lexical choices and grammatical structures construct identity in a short spoken interaction of your own choosing.", marks:12, guidance:"Use accurate linguistic terminology, precise examples and a developed interpretation of context and identity.", keywords:["lexical","grammar","context","identity","audience"], type:"long" },
      { id:"ea2", title:"Language change", prompt:"Evaluate the view that digital communication is changing the English language more rapidly than earlier technologies did.", marks:20, guidance:"Develop a balanced argument using relevant linguistic concepts, examples and evaluation of change.", keywords:["change","technology","evidence","evaluate","variation"], type:"long" },
    ],
  },
  "English Literature": {
    gcse: [
      { id:"el1", title:"Character and theme", prompt:"How might a writer present the conflict between individual conscience and social expectations in a studied literary text? Refer closely to the text.", marks:30, guidance:"Develop a clear argument, use relevant textual references and analyse language, form, structure and context.", keywords:["argument","evidence","language","context","structure"], type:"long" },
      { id:"el2", title:"Poetry comparison", prompt:"Compare how two poets present feelings of isolation in poems you have studied.", marks:30, guidance:"Compare methods and meanings, use well-selected references and maintain a coherent comparative argument.", keywords:["compare","poet","language","structure","reference"], type:"long" },
    ],
    alevel: [
      { id:"ela1", title:"Critical interpretation", prompt:"Explore how the presentation of power is shaped by narrative voice and form in a literary text you have studied.", marks:25, guidance:"Sustain a critical argument, analyse form and narrative perspective, and engage with alternative interpretations.", keywords:["narrative","form","power","interpretation","evidence"], type:"long" },
      { id:"ela2", title:"Comparative essay", prompt:"Compare how two literary works use setting to reflect or challenge the values of their societies.", marks:25, guidance:"Develop a conceptual comparison supported by close textual analysis and relevant contextual understanding.", keywords:["setting","compare","context","values","analysis"], type:"long" },
    ],
  },
};

function makeBankPaper(level: Level, board: Board, subject: Subject, tier: string, paperNumber: number): Paper | null {
  const bank = getVerifiedExamSimulatorBank(level, board, subject);
  if (!bank) return null;
  const selected = buildExamSimulatorQuestionSet(bank, tier, paperNumber, 50);
  if (!selected) return null;
  const questions: Question[] = selected.map((q) => ({
    id: q.id,
    title: q.topic,
    prompt: q.question,
    marks: 1,
    guidance: q.explanation,
    keywords: [],
    type: "mcq",
    options: q.answers,
    correctAnswerIndex: q.correctAnswerIndex,
    topic: q.topic,
    difficulty: q.difficulty,
    specificationCode: q.specificationCode,
    specificationReference: q.specificationReference,
    learningObjective: q.learningObjective,
  }));
  return {
    id: [level, board, subject, tier, bank.key, paperNumber, Date.now()].join("-").toLowerCase().replaceAll(" ", "-"),
    level, board, subject, tier,
    title: subject + " · Practice Paper " + paperNumber,
    duration: 75,
    questions,
    format: "board-bank-mcq",
    paperNumber,
    specificationCode: bank.specificationCode,
  };
}
const BOARD_NOTES: Record<Board, string> = {
  AQA: "Independent practice resource · not an official examination paper",
  "Pearson Edexcel": "Independent practice resource · not an official examination paper",
  OCR: "Independent practice resource · not an official examination paper",
  WJEC: "Independent practice resource · not an official examination paper",
  Eduqas: "Independent practice resource · not an official examination paper",
  CCEA: "Independent practice resource · not an official examination paper",
};

const STORAGE_KEY = "ie-exam-simulator-v2";
type SavedPaper = { paper: Paper; answers: Record<string, string>; manualMarks?: Record<string, number>; remainingSeconds?: number; deadlineAt?: number; submitted: boolean; awarded?: number; percent?: number; assessedMaximum?: number; submittedAt?: string };
function readSaved(): Record<string, SavedPaper> {
  try {
    const value = readJsonSafely(localStorage, STORAGE_KEY, {} as Record<string, SavedPaper>);
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}
function persistSaved(value: Record<string, SavedPaper>): boolean {
  try {
    return writeJsonSafely(localStorage, STORAGE_KEY, value);
  } catch {
    return false;
  }
}
function makePaper(level: Level, board: Board, subject: Subject, tier: string): Paper {
  const source = QUESTION_SETS[subject][level === "GCSE" ? "gcse" : "alevel"];
  const questions = source.map((q) => ({ ...q }));
  return { id: [level, board, subject, tier, Date.now()].join("-").toLowerCase().replaceAll(" ", "-"), level, board, subject, tier, title: subject + " · " + (level === "GCSE" ? tier + " tier" : "A-level") + " · Practice Set 1", duration: level === "GCSE" ? 25 : 35, questions };
}

export default function ExamSimulator() {
  const [level, setLevel] = useState<Level>("GCSE");
  const [board, setBoard] = useState<Board>("AQA");
  const [subject, setSubject] = useState<Subject>("Mathematics");
  const [tier, setTier] = useState("Higher");
  const [paper, setPaper] = useState<Paper | null>(null);
  const [showCatalogue, setShowCatalogue] = useState(false);
  const [pendingMock, setPendingMock] = useState<OriginalMockBlueprint | null>(null);
  const [optionalSelections, setOptionalSelections] = useState<Record<string, string[]>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [manualMarks, setManualMarks] = useState<Record<string, number>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [deadlineAt, setDeadlineAt] = useState<number | null>(null);
  const [saved, setSaved] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [savedPapers, setSavedPapers] = useState<Record<string, SavedPaper>>({});
  const [showGuidance, setShowGuidance] = useState<Record<string, boolean>>({});

  useEffect(() => { setSavedPapers(readSaved()); }, []);
  useEffect(() => {
    if (!paper || submitted || saved) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [paper, submitted, saved]);
  useEffect(() => {
    if (!paper || submitted) return;
    setSaved(false);
    const timer = window.setTimeout(() => {
      const previous = readSaved()[paper.id];
      const next = { ...readSaved(), [paper.id]: { paper, answers, manualMarks, remainingSeconds, deadlineAt: deadlineAt ?? undefined, submitted: previous?.submitted ?? false, awarded: previous?.awarded, percent: previous?.percent, submittedAt: previous?.submittedAt } };
      const didSave = persistSaved(next);
      setSavedPapers(next);
      setSaved(didSave);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [answers, manualMarks, paper, submitted, deadlineAt]);

  useEffect(() => {
    if (!paper || submitted || remainingSeconds <= 0 || remainingSeconds % 15 !== 0) return;
    const previous = readSaved();
    const existing = previous[paper.id];
    if (!existing) return;
    const next = { ...previous, [paper.id]: { ...existing, remainingSeconds } };
    const didSave = persistSaved(next);
    if (didSave) setSavedPapers(next);
    setSaved(didSave);
  }, [paper, submitted, remainingSeconds]);

  useEffect(() => {
    if (!paper || !submitted) return;
    const { awarded: score, percentage, assessedMaximum } = markExamPaper(paper.questions, answers, manualMarks);
    const previous = readSaved();
    const existing = previous[paper.id];
    if (!existing?.submitted) return;
    const nextEntry = { ...existing, paper, answers, manualMarks, remainingSeconds, awarded: score, percent: percentage ?? undefined, assessedMaximum };
    const next = { ...previous, [paper.id]: nextEntry };
    const didSave = persistSaved(next);
    setSavedPapers(next);
    setSaved(didSave);
  }, [paper, submitted, answers, manualMarks]);

  useEffect(() => {
    if (!paper || submitted || deadlineAt === null) return;
    const syncClock = () => setRemainingSeconds(getRemainingExamSeconds(deadlineAt, Date.now()));
    syncClock();
    const timer = window.setInterval(syncClock, 1000);
    document.addEventListener("visibilitychange", syncClock);
    window.addEventListener("focus", syncClock);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", syncClock);
      window.removeEventListener("focus", syncClock);
    };
  }, [paper, submitted, deadlineAt]);

  const score = useMemo(
    () => paper ? markExamPaper(paper.questions, answers, manualMarks) : { awarded: 0, maximum: 0, assessedMaximum: 0, percentage: null },
    [paper, answers, manualMarks],
  );
  const totalMarks = score.maximum;
  const answeredCount = paper?.questions.filter(q => (answers[q.id] ?? "").trim().length > 0).length ?? 0;
  const awarded = score.awarded;
  const assessedMaximum = score.assessedMaximum;
  const percent = score.percentage;
  const verifiedBank = getVerifiedExamSimulatorBank(level, board, subject);
  const selectedTier = level === "GCSE" && usesGcseTier(subject) ? tier : "Not applicable";
  const eligibleBankQuestionCount = verifiedBank ? verifiedBank.questions.filter((q) => selectedTier === "Not applicable" || q.tier === "Not applicable" || q.tier === selectedTier).length : 0;
  const availableBankPapers = Math.min(2, Math.floor(eligibleBankQuestionCount / 50));
  const availableFullMockBlueprints = level === "GCSE" ? (GCSE_FULL_MOCKS_BY_BOARD[board]?.[subject] ?? []) : (ALEVEL_FULL_MOCKS_BY_BOARD[board]?.[subject] ?? []);
  const tierMatchedFullMockBlueprints = filterMockBlueprintsForTier(availableFullMockBlueprints, { requiresTier: level === "GCSE" && usesGcseTier(subject), selectedTier });

  function startBoardMockPaper(blueprintId: string, selections: Record<string, string[]> = {}) {
    const blueprint = tierMatchedFullMockBlueprints.find(candidate => candidate.id === blueprintId);
    if (!blueprint) return;
    const selectedQuestions = selectMockBlueprintQuestions(blueprint, selections);
    if (!selectedQuestions) return;
    const optionalSummary = (blueprint.optionalQuestionGroups ?? [])
      .flatMap(group => selections[group.id] ?? [])
      .map(id => selectedQuestions.find(question => question.id === id)?.title)
      .filter((title): title is string => Boolean(title));
    const next: Paper = {
      id: [blueprint.id, Date.now()].join("-"),
      level: blueprint.qualification, board, subject, tier: blueprint.tier !== "Not applicable" ? blueprint.tier : "Not applicable",
      title: blueprint.title + " · Full mock exam" + (optionalSummary.length ? " · " + optionalSummary.join(" / ") : ""), duration: blueprint.durationMinutes,
      questions: selectedQuestions.map(q => ({ ...q, keywords: [], difficulty: "Mixed" })),
      format: "full-mock", paperNumber: blueprint.paperNumber, specificationCode: blueprint.specificationCode,
      topics: blueprint.topics, questionTypes: blueprint.questionTypes, calculatorAllowed: blueprint.calculatorAllowed, sourceMaterial: blueprint.sourceMaterial,
    };
    setPaper(next); setAnswers({}); setManualMarks({}); setDeadlineAt(Date.now() + next.duration * 60 * 1000); setRemainingSeconds(next.duration * 60); setSubmitted(false); setShowGuidance({}); setShowCatalogue(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function requestBoardMockPaper(blueprintId: string) {
    const blueprint = tierMatchedFullMockBlueprints.find(candidate => candidate.id === blueprintId);
    if (!blueprint) return;
    if (blueprint.optionalQuestionGroups?.length) {
      setPendingMock(blueprint);
      setOptionalSelections({});
      return;
    }
    startBoardMockPaper(blueprintId);
  }

  function startPaper() {
    const next = makePaper(level, board, subject, level === "GCSE" ? (usesGcseTier(subject) ? tier : "Not applicable") : "A-level");
    setPaper(next); setAnswers({}); setManualMarks({}); setDeadlineAt(Date.now() + next.duration * 60 * 1000); setRemainingSeconds(next.duration * 60); setSubmitted(false); setShowGuidance({}); setShowCatalogue(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function startBoardPaper(paperNumber: number) {
    const next = makeBankPaper(level, board, subject, selectedTier, paperNumber);
    if (!next) return;
    setPaper(next); setAnswers({}); setManualMarks({}); setDeadlineAt(Date.now() + next.duration * 60 * 1000); setRemainingSeconds(next.duration * 60); setSubmitted(false); setShowGuidance({}); setShowCatalogue(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resumePaper(id: string) {
    const stored = savedPapers[id];
    if (!stored?.paper) return;
    setPaper(stored.paper);
    const restoredDeadline = stored.deadlineAt ?? Date.now() + Math.max(0, stored.remainingSeconds ?? stored.paper.duration * 60) * 1000;
    setDeadlineAt(restoredDeadline);
    setRemainingSeconds(getRemainingExamSeconds(restoredDeadline, Date.now()));
    setAnswers(stored.answers ?? {});
    setManualMarks(stored.manualMarks ?? {});
    setSubmitted(stored.submitted ?? false);
    setShowCatalogue(false);
  }

  function submitPaper() {
    if (!paper) return;
    const score = markExamPaper(paper.questions, answers, manualMarks);
    const next = {
      ...readSaved(),
      [paper.id]: { paper, answers, manualMarks, submitted: true, awarded: score.awarded, percent: score.percentage ?? undefined, assessedMaximum: score.assessedMaximum, submittedAt: new Date().toISOString() },
    };
    const didSave = persistSaved(next);
    setSavedPapers(next);
    setSaved(didSave);
    setSubmitted(true);
    setRemainingSeconds(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function downloadResultsCsv() {
    if (!paper || !submitted) return;
    const csv = buildExamResultCsv({
      paperTitle: paper.title,
      board: paper.board,
      subject: paper.subject,
      specificationCode: paper.specificationCode,
      tier: paper.tier,
      durationMinutes: paper.duration,
      maximumMarks: totalMarks,
      awardedMarks: awarded,
      percentage: percent,
    }, paper.questions.map((question, index) => ({
      number: index + 1,
      title: question.title,
      topic: question.topic ?? "",
      prompt: question.prompt,
      maximumMarks: question.marks,
      awardedMarks: markExamQuestion(question, answers[question.id] ?? "", manualMarks[question.id]),
      markingMethod: question.type === "mcq" ? "Automatically marked" : getWrittenAssessmentStatus(answers[question.id] ?? "", manualMarks[question.id]) === "unanswered" ? "Unanswered" : getWrittenAssessmentStatus(answers[question.id] ?? "", manualMarks[question.id]) === "awaiting-self-assessment" ? "Awaiting self-assessment" : "Self-assessed",
      selfAwardedMark: question.type === "mcq" ? undefined : manualMarks[question.id],
      response: answers[question.id] ?? "",
      guidance: question.guidance,
    })));
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    const filename = (paper.board + "-" + paper.subject + "-" + paper.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    link.href = url;
    link.download = filename + "-results.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  }

  useEffect(() => {
    if (paper && !submitted && remainingSeconds === 0) submitPaper();
  }, [paper, submitted, remainingSeconds]);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#182230]">
      <header className="border-b border-[#E1E6ED] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-3 font-semibold tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#173B5E] text-white"><GraduationCap size={20}/></span><span>INTERACTIVE EDUCATION <span className="ml-1 text-[#718096]">/ EXAM SIMULATOR</span></span></a>
          <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64748B] sm:flex"><ShieldCheck size={15}/> Independent practice resource</span>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        {pendingMock && <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#102A43]/70 p-4" role="presentation">
          <section role="dialog" aria-modal="true" aria-labelledby="optional-paper-title" className="my-8 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#54738E]">Choose your exam route</div>
            <h2 id="optional-paper-title" className="mt-2 text-2xl font-semibold text-[#182230]">{pendingMock.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#526579]">This exam contains optional questions, just like the selected exam-board paper. Choose the required number in each section. Only your selected questions will appear in the exam and count towards the total marks.</p>
            <div className="mt-6 space-y-6">
              {pendingMock.optionalQuestionGroups?.map(group => {
                const selected = optionalSelections[group.id] ?? [];
                return <section key={group.id} className="rounded-xl border border-[#DCE3EA] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-[#182230]">{group.title}</h3>
                    <span className="text-xs font-semibold text-[#315D80]">{group.questionSets?.length ? "Choose one complete topic" : `Choose ${group.requiredCount} of ${group.questionIds.length}`}</span>
                  </div>
                  {group.questionSets?.length ? (
                    <div className="mt-3 space-y-3">
                      {group.questionSets.map((questionSet, setIndex) => {
                        const questions = questionSet.map(id => pendingMock.questions.find(item => item.id === id)).filter((question): question is NonNullable<typeof question> => Boolean(question));
                        const checked = selected.length === questionSet.length && questionSet.every(id => selected.includes(id));
                        return <label key={questionSet[0] ?? setIndex} className={"block cursor-pointer rounded-lg border p-3 " + (checked ? "border-[#527DA0] bg-[#EEF5FA]" : "border-[#E1E6ED] bg-white")}>
                          <span className="flex items-start gap-3">
                            <input type="radio" name={group.id} className="mt-1" checked={checked} onChange={() => setOptionalSelections(previous => ({ ...previous, [group.id]: questionSet }))}/>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold text-[#182230]">{questions[0]?.topic ?? `Option ${setIndex + 1}`} · {questions.reduce((sum, question) => sum + question.marks, 0)} marks</span>
                              {questions.map(question => <span key={question.id} className="mt-2 block text-sm leading-6 text-[#526579]"><strong>{question.title} · {question.marks} marks</strong><span className="block">{question.prompt}</span></span>)}
                            </span>
                          </span>
                        </label>;
                      })}
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {group.questionIds.map(id => {
                        const question = pendingMock.questions.find(item => item.id === id);
                        if (!question) return null;
                        const checked = selected.includes(id);
                        return <label key={id} className={"flex cursor-pointer items-start gap-3 rounded-lg border p-3 " + (checked ? "border-[#527DA0] bg-[#EEF5FA]" : "border-[#E1E6ED] bg-white")}>
                          <input type="checkbox" className="mt-1" checked={checked} disabled={!checked && selected.length >= group.requiredCount} onChange={event => {
                            const isChecked = event.target.checked;
                            setOptionalSelections(previous => {
                              const current = previous[group.id] ?? [];
                              return { ...previous, [group.id]: isChecked ? [...current, id] : current.filter(value => value !== id) };
                            });
                          }}/>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-[#182230]">{question.title} · {question.marks} marks</span>
                            <span className="mt-1 block text-sm leading-6 text-[#526579]">{question.prompt}</span>
                          </span>
                        </label>;
                      })}
                    </div>
                  )}
                </section>;
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => setPendingMock(null)} className="rounded-xl border border-[#C9D5DF] px-4 py-2.5 text-sm font-semibold text-[#526579]">Cancel</button>
              <button type="button" disabled={!pendingMock.optionalQuestionGroups?.every(group => (optionalSelections[group.id] ?? []).length === group.requiredCount)} onClick={() => { startBoardMockPaper(pendingMock.id, optionalSelections); setPendingMock(null); }} className="rounded-xl bg-[#173B5E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245477] disabled:cursor-not-allowed disabled:opacity-50">Start selected mock exam</button>
            </div>
          </section>
        </div>}
        {!paper ? (!showCatalogue ? (
          <>
            <section className="grid gap-8 rounded-[28px] bg-[#102A43] px-6 py-9 text-white sm:px-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#D9EAF7]"><Sparkles size={14}/> EXAM PRACTICE & MOCK EXAMS</div>
                <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Prepare with purpose.<br/><span className="text-[#9CC7E8]">Practise like it matters.</span></h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-[#D3DFEA]">Choose your qualification, exam board and subject. Sit timed mock exams where a complete board-structure paper is available, or build your skills with clearly labelled exam practice and revision papers.</p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#D3DFEA]"><span className="flex items-center gap-2"><CheckCircle2 size={16}/> GCSE & A-level</span><span className="flex items-center gap-2"><CheckCircle2 size={16}/> Your choice of paper</span><span className="flex items-center gap-2"><CheckCircle2 size={16}/> Progress saved locally</span></div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#C7D9E8]"><FileText size={17}/> BUILD YOUR PRACTICE PAPER</div>
                <div className="mt-5 grid gap-4">
                  <label className="grid gap-1.5 text-sm font-medium">Qualification<select value={level} onChange={e => {setLevel(e.target.value as Level); setTier("Higher");}} className="rounded-xl border border-white/20 bg-[#183B59] px-3 py-3 text-white outline-none focus:ring-2 focus:ring-[#9CC7E8]"><option>GCSE</option><option>A-level</option></select></label>
                  <label className="grid gap-1.5 text-sm font-medium">Exam board<select value={board} onChange={e => setBoard(e.target.value as Board)} className="rounded-xl border border-white/20 bg-[#183B59] px-3 py-3 text-white outline-none focus:ring-2 focus:ring-[#9CC7E8]">{BOARDS.map(x=><option key={x}>{x}</option>)}</select></label>
                  <label className="grid gap-1.5 text-sm font-medium">Subject<select value={subject} onChange={e => setSubject(e.target.value as Subject)} className="rounded-xl border border-white/20 bg-[#183B59] px-3 py-3 text-white outline-none focus:ring-2 focus:ring-[#9CC7E8]">{SUBJECTS.map(x=><option key={x}>{x}</option>)}</select></label>
                  {level === "GCSE" && usesGcseTier(subject) && <label className="grid gap-1.5 text-sm font-medium">Tier<select value={tier} onChange={e => setTier(e.target.value)} className="rounded-xl border border-white/20 bg-[#183B59] px-3 py-3 text-white outline-none focus:ring-2 focus:ring-[#9CC7E8]"><option>Higher</option><option>Foundation</option></select></label>}
                  <button onClick={() => setShowCatalogue(true)} className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 font-semibold text-[#102A43] transition hover:bg-[#EAF2F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Show all papers <ArrowRight size={17}/></button>
                </div>
              </div>
            </section>
            <section className="mt-9 grid gap-5 lg:grid-cols-[1fr_340px]">
              <div className="rounded-2xl border border-[#E1E6ED] bg-white p-6 sm:p-7">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#526579]"><BookOpen size={17}/> Your examination, your choice</div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">A focused way to prepare</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">{[{icon:Target,title:"Targeted practice",copy:"Choose the qualification, board, subject and GCSE tier before you begin."},{icon:Clock3,title:"Work at your pace",copy:"Your answers are saved in this browser so you can return to an unfinished paper."},{icon:Trophy,title:"Learn from feedback",copy:"Review indicative feedback and the key ideas a strong answer should address."}].map(item=><div key={item.title} className="rounded-xl bg-[#F5F7FA] p-4"><item.icon className="text-[#315D80]" size={20}/><h3 className="mt-3 font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-6 text-[#65758A]">{item.copy}</p></div>)}</div>
              </div>
              <aside className="rounded-2xl border border-[#E1E6ED] bg-white p-6">
                <h2 className="font-semibold">Why use generated papers?</h2><p className="mt-2 text-sm leading-6 text-[#65758A]">Fresh questions help you practise applying knowledge in unfamiliar contexts, rather than memorising answers to a paper you have already seen.</p><div className="mt-4 flex gap-2 rounded-xl bg-[#EEF5FA] p-3 text-xs leading-5 text-[#315D80]"><Info size={16} className="mt-0.5 shrink-0"/> All questions are independently created and are not official exam-board papers, endorsed materials or predictions of future examinations. Where a verified specification-mapped bank exists, its specification code is shown. Other combinations are clearly labelled as general practice.</div>
              </aside>
            </section>
            {Object.keys(savedPapers).length > 0 && <section className="mt-8 rounded-2xl border border-[#E1E6ED] bg-white p-6"><h2 className="font-semibold">Continue an unfinished paper</h2><div className="mt-3 grid gap-2 sm:grid-cols-2">{Object.entries(savedPapers).filter(([,v])=>!v.submitted).map(([id,v])=><button key={id} onClick={()=>resumePaper(id)} className="flex items-center justify-between rounded-xl border border-[#E1E6ED] p-3 text-left text-sm hover:bg-[#F5F7FA]"><span className="truncate">{v.paper.title} · {v.paper.board}</span><ArrowRight size={16}/></button>)}</div></section>}
            <section className="mt-8 rounded-2xl border border-[#E1E6ED] bg-white p-6"><h2 className="font-semibold">Currently included subjects</h2><p className="mt-1 text-sm text-[#65758A]">The first practice library covers core GCSE and A-level subjects. Coverage and specification alignment will expand as each board and subject bank is reviewed.</p><div className="mt-4 flex flex-wrap gap-2">{SUBJECTS.map(s=><span key={s} className="rounded-full bg-[#F0F3F6] px-3 py-1.5 text-xs font-medium text-[#526579]">{s}</span>)}</div><div className="mt-3 text-xs text-[#7B8794]">Exam-board selector: {BOARDS.join(" · ")}</div></section>
          </>
        ) : (
          <section className="mx-auto max-w-6xl">
            <button onClick={() => setShowCatalogue(false)} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#526579]"><ArrowLeft size={16}/> Back to selection</button>
            <div className="rounded-[26px] bg-[#102A43] p-7 text-white sm:p-9">
              <div className="text-xs font-bold uppercase tracking-[.16em] text-[#BBD4E8]">PAPER LIBRARY</div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight">{level} · {board}</h1>
              <p className="mt-2 text-[#D3DFEA]">{subject}{level === "GCSE" && usesGcseTier(subject) ? " · " + tier + " tier" : ""} · Choose a practice resource below.</p>
            </div>
            <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px]">
              <div className="rounded-2xl border border-[#E1E6ED] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-semibold">Available practice papers</h2><span className="text-xs text-[#718096]">No unlocks · choose freely</span></div>
                {tierMatchedFullMockBlueprints.length === 0 && (
                  <div role="status" className="mt-4 rounded-xl border border-[#E8D9B7] bg-[#FFFCF5] p-4 text-sm leading-6 text-[#725A2E]">
                    <strong>No full-format mock exam is currently listed for this {level} {board} {subject} combination.</strong>
                    {verifiedBank && availableBankPapers > 0
                      ? " A verified specification-mapped question bank is available below, but it is a 50-question multiple-choice revision resource rather than a complete exam-board mock."
                      : " Any general topic sampler shown below is not verified against this exam board's specification and should not be treated as an exam-board paper. Full mock coverage for this combination remains outstanding."}
                  </div>
                )}
                {tierMatchedFullMockBlueprints.length > 0 && (
                  <div className="mb-5">
                    <div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#173B5E] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Full mock exams</span><span className="text-xs text-[#54738E]">Original · {board} {level} {subject} · Specification-aligned · {level === "GCSE" && usesGcseTier(subject) ? `${selectedTier} tier` : "Mixed difficulty"}</span></div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {tierMatchedFullMockBlueprints.map(blueprint => (
                        <article key={blueprint.id} className="rounded-2xl border-2 border-[#315D80] bg-[#F5F9FC] p-5">
                          <h3 className="text-lg font-semibold">{blueprint.title} · Full mock exam</h3>
                          <p className="mt-2 text-sm leading-6 text-[#526579]">A complete timed paper covering {blueprint.topics.join(", ").toLowerCase()}. {board === "AQA" && subject === "Politics" ? "AQA 7152: all three 2-hour, 77-mark papers are compulsory. Paper 1 covers UK politics; Paper 2 covers US politics and comparative politics; Paper 3 covers political ideas. Each paper has three 9-mark questions, a 25-mark extract-based essay and one 25-mark essay chosen from two options. " : board === "Pearson Edexcel" && subject === "Politics" ? "Pearson Edexcel 9PL0: all three 2-hour, 84-mark papers are compulsory. Papers 1 and 2 each require one 30-mark source question, one 30-mark essay and one 24-mark political-ideas essay. Paper 3 is either USA (3A) or Global (3B), with two 12-mark questions and two of three 30-mark essays. " : board === "CCEA" && subject === "Religious Studies" ? "Full Course candidates choose two permitted units: do not combine any two of Units 1, 2 and 3, or any two of Units 3, 4 and 5. Unit 2 Catholic and Protestant papers are alternatives. Short Course candidates choose one unit. " : board === "OCR" && subject === "Religious Studies" ? (blueprint.specificationCode === "J125/01" ? "Short Course: choose two religions from Christianity, Islam and Judaism for Section A, then complete the Relationships and families and Dialogue sections. " : "Full GCSE: choose two different Component Group 1 religions (J625/01–05), then choose the Component Group 2 perspective (J625/06–10) from one of those same two religions. All three components are required. ") : board === "WJEC" && subject === "Religious Studies" ? "Made for Wales specification (not available to centres in England). Unit 1 and Unit 3 are 75-minute, 60-mark written exams. Units 2 and 4 are non-examination assessments and are not presented as mock exam papers. Keep the same Christian/Catholic and world religion choices across all units. " : board === "WJEC" && subject === "History" ? (blueprint.specificationCode.startsWith("3100QS") ? "Legacy WJEC GCSE History 3100QS (not available to centres in England); final full assessment summer 2027, with January 2028 resits subject to demand. Units 1 and 2 are 1-hour, 50-mark written exams plus 3 SPaG marks; Unit 3 is 1 hour 15 minutes, 60 marks plus 4 SPaG marks. Unit 4 is NEA and is not a timed mock. " : "Made for Wales GCSE History 3130QS (not available to centres in England), teaching from 2026 and first awarded in 2028. Units 1 and 3 are 60-minute, 60-mark written exams, each 30% of the qualification. Unit 1 offers six Welsh-history options and Unit 3 offers six world-history options. Units 2 and 4 are NEAs (20% each), not timed written exams, so they are not presented as mock papers. ") : board === "Eduqas" && subject.includes("Religious Studies") ? (subject.includes("Short Course") ? "Route A Short Course: Component 1 covers Relationships and Life and Death; Component 2 is Christianity beliefs and teachings; Component 3 is one selected world faith. Complete all three short papers. " : subject.includes("Route B") ? "Route B is the Catholic pathway: Component 1 covers Foundational Catholic Theology; Component 2 covers Applied Catholic Theology; Component 3 is the compulsory study of Judaism. Complete all three written components. " : "Route A full course: complete all three written components. Component 1 covers all four compulsory themes; Component 2 is Christianity; Component 3 is one selected world faith. ") : board === "Pearson Edexcel" && String(subject) === "Religious Studies B" ? "Choose TWO of the THREE Areas of Study: Paper 1 Religion and Ethics, Paper 2 Religion, Peace and Conflict, or Paper 3 Religion, Philosophy and Social Justice. Your two papers must use different religions; Catholic Christianity and Christianity cannot be combined. Each selected paper is 105 minutes and 102 marks. " : board === "Pearson Edexcel" && String(subject) === "Religious Studies A" ? "Paper 1 and Paper 2 are compulsory. Choose either Paper 3 (Philosophy and Ethics) or Paper 4 (Textual Studies), not both. Paper 2 must use a different religion from Paper 1; Catholic Christianity and Christianity cannot be combined. Paper 3 must use the same religion as Paper 1. " : ""}{level === "A-level" && board === "WJEC" && subject === "Economics" ? "WJEC GCE Economics: complete all four written units. Unit 1 is 75 minutes/55 marks/15%; Unit 2 is 2 hours/80 marks/25%; Unit 3 is 2 hours/80 marks/30%; Unit 4 is 2 hours 30 minutes/90 marks/30%. Unit 1 has 15 compulsory five-option (A–E) MCQs worth 15 marks, followed by structured questions worth 40 marks; Unit 2 has two compulsory 40-mark data-response case studies; Unit 3 has five questions across multiple short data-response case studies (40 marks) and five questions on a larger Singapore/CPTPP synoptic case study (40 marks); Unit 4 requires one complete 30-mark question in each of Microeconomics, Macroeconomics and Trade and Development, with each choice comprising a 10-mark response and a 20-mark essay. " : level === "A-level" && board === "Eduqas" && subject === "Economics" ? "Eduqas A level Economics A520QS: Component 1 is 1 hour 30 minutes/60 marks/30%; Component 2 is 2 hours 30 minutes/80 marks/30%; Component 3 is 2 hours 30 minutes/90 marks/40%. Component 1 contains 20 five-option A–E MCQs and six compulsory structured questions. Component 2 has two compulsory 40-mark data responses. Component 3 requires one complete 30-mark essay in each of Microeconomics, Macroeconomics and Trade and Development. The withdrawn AS B520QS route is not included. " : level === "A-level" && board === "Eduqas" && subject === "Geography" ? "Eduqas A level Geography A110QS: Component 1 is 1 hour 45 minutes/82 marks/20.5%; Component 2 is 2 hours/110 marks/27.5%; Component 3 is 2 hours 15 minutes/128 marks/32%; Component 4 is an 80-mark independent investigation NEA worth 20%, not a timed written paper. Component 1 requires either coastal or glaciated landscapes plus Changing Places; Component 2 has three compulsory sections; Component 3 requires one tectonic hazards essay and two essays from two selected optional themes. " : level === "A-level" && board === "WJEC" && subject === "Psychology" ? "WJEC GCE Psychology 1290QS/2290QS (Welsh qualification; not available to centres in England): Unit 1 and Unit 2 are each 90 minutes/80 marks/20%; Unit 3 is 150 minutes/100 marks/40%; Unit 4 is 90 minutes/60 marks/20%. Unit 3 contains three 25-mark behaviour questions from six and one 25-mark controversy question from two. Unit 4 assesses two prescribed personal investigations in the written examination; the investigations themselves are not separately marked NEA. " : level === "A-level" && board === "CCEA" && subject === "History" ? "CCEA GCE History (2019): complete one option from each of AS 1, AS 2, A2 1 and A2 2. AS 1 and AS 2 are each 90 minutes/60 marks/20%; A2 1 is 75 minutes/40 marks/20%; A2 2 is 150 minutes/80 marks/40%. AS 2 mock routes preserve the complete two-question bundles. A2 2 has a 15-mark Source 1 value question, a 20-mark proposition question using Sources 1 and 2, a 25-mark interpretations question and one 20-mark essay from two choices. AS 2 Option 3 (Ireland 1823–67) cannot be combined with A2 1 Option 2 (Ireland under the Union 1800–1900). " : level === "A-level" && board === "AQA" && subject === "Computer Science" ? "AQA Computer Science 7517: choose one Paper 1 programming-language route (C#, Java, Python or VB.NET), then complete Paper 2. Both are 2 hours 30 minutes, 100 marks and worth 40% each. The computing practical project is a separate 75-mark NEA worth 20%, not a timed mock paper. " : level === "A-level" && board === "OCR" && subject === "History" ? "OCR History A H505: complete one route from each of three written groups (Y101–Y113, Y201–Y224 and Y301–Y321), plus the separate 3,000–4,000-word Y100 NEA. The written papers are 90 minutes/50 marks, 60 minutes/30 marks and 150 minutes/80 marks. Your three chosen topics must span at least 200 years and obey OCR’s restricted combinations. " : level === "A-level" && board === "Pearson Edexcel" && subject === "History" ? "Pearson Edexcel A-level History 9HI0: Paper 1 (2h15, 60 marks, 30%), Paper 2 (1h30, 40 marks, 20%) and Paper 3 (2h15, 60 marks, 30%) are written exams. Paper 1 and Paper 2 must follow one of eight linked routes: your Paper 1 choice fixes the two Paper 2 options available. Paper 3 options are further restricted by the route; check the permitted combinations before selecting. Coursework 9HI0/04 is a separate 40-mark, 20% NEA and is not a timed mock. " : level === "A-level" ? board + " A-level " + subject + " " + blueprint.specificationCode + " · " + blueprint.durationMinutes + " minutes · " + blueprint.maximumMarks + " marks. " : subject === "Mathematics" ? (board === "OCR" ? "OCR GCSE Mathematics " + blueprint.specificationCode + " · " + blueprint.tier + " tier. " + (blueprint.calculatorAllowed ? "Calculator paper." : "Non-calculator paper.") + " 90 minutes, 100 marks." : board === "Pearson Edexcel" ? (blueprint.calculatorAllowed ? "Pearson Edexcel 1MA1 · calculator paper." : "Pearson Edexcel 1MA1 · non-calculator paper.") + " 90 minutes, 80 marks, " + blueprint.tier + " tier." : (blueprint.calculatorAllowed ? "Calculator permitted." : "Non-calculator paper.") + " " + blueprint.tier + " tier. " + (blueprint.calculatorAllowed ? "Calculator permitted." : "Non-calculator paper.") + " All three papers must be taken at the same tier. This is independent practice, not an official AQA paper.") : subject === "Physics" && board === "Pearson Edexcel" ? "Pearson Edexcel GCSE Physics 1PH0 · Foundation and Higher tiers. Two 105-minute, 100-mark papers with calculators permitted." : subject === "Chemistry" && board === "Pearson Edexcel" ? "Pearson Edexcel GCSE Chemistry 1CH0 · Foundation and Higher tiers. Two 105-minute, 100-mark papers with calculators permitted." : subject === "Biology" && board === "Pearson Edexcel" ? "Pearson Edexcel GCSE Biology 1BI0 · Foundation and Higher tiers. Two 105-minute, 100-mark papers with calculators permitted." : subject === "English Language" ? (board === "OCR" ? "OCR J351 · 2 hours, 80 marks. Two unseen texts, 40 marks of reading and 40 marks of original writing; Paper 1 is non-fiction and Paper 2 is prose fiction/creative writing." : "Includes original unseen reading sources, retrieval, language and structure analysis, evaluation and extended writing.") : subject === "Computer Science" && board === "OCR" ? "Two non-calculator papers: Computer systems (80 marks) and Computational thinking, algorithms and programming (80 marks). Paper 2 includes 50 marks of Section A and 30 marks of practical programming in Section B." : subject === "Business" ? (board === "OCR" ? "Two sections: 15 marks of multiple-choice questions and 65 marks of stimulus-based short, calculation, analysis and extended responses." : board === "Pearson Edexcel" ? "Three sections (35, 30 and 25 marks), with original source-booklet business contexts in Sections B and C." : "Three sections: multiple-choice and short answers, then two original case-study/data-response sections with calculations and extended evaluation.") : subject === "Economics" ? "Two sections: ten multiple-choice questions, calculations, short responses and extended data-response evaluation." : subject === "Sociology" ? "Two sections, each with two multiple-choice questions, short answers and extended 12-mark sociological evaluation." : subject === "Psychology" ? "Four 25-mark sections per paper, mixing multiple-choice, short answers, research scenarios and extended evaluation." : subject === "Computer Science" ? "Python programming and computational thinking in Paper 1; computing concepts, SQL, security and impacts in Paper 2." : subject === "Geography" ? "Three 90-minute papers covering physical, human and applied geography, with original resource material and the exam board's optional question routes." : "Includes multiple-choice, structured, calculation, practical-method and extended-response questions."}</p>
                          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#DCE6EE] py-3 text-sm"><div><div className="text-xs text-[#8190A0]">Questions</div><strong>{getMockBlueprintQuestionCount(blueprint)}</strong></div><div><div className="text-xs text-[#8190A0]">Marks</div><strong>{getMockBlueprintMaximumMarks(blueprint)}</strong></div><div><div className="text-xs text-[#8190A0]">Time</div><strong>{blueprint.durationMinutes} min</strong></div></div>
                          <button aria-label={"Start " + board + " " + level + " " + subject + " " + blueprint.specificationCode + " " + blueprint.title + " mock exam"} onClick={() => requestBoardMockPaper(blueprint.id)} className="mt-4 w-full rounded-xl bg-[#173B5E] px-4 py-3 font-semibold text-white hover:bg-[#245477]">Start this mock <ArrowRight size={16} className="ml-1 inline"/></button>
                        </article>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-5 text-[#718096]">These original {board} {level} papers follow the published assessment outline for duration, total marks, topic coverage and broad question mix. They are independently authored practice, not official {board} papers or official {board} mark schemes.</p>
                  </div>
                )}
                {verifiedBank && availableBankPapers > 0 ? (
                  <>
                    <div className="mt-4 rounded-xl bg-[#EEF5FA] p-4 text-sm leading-6 text-[#315D80]">
                      <strong>Verified question bank · {verifiedBank.specificationCode}</strong>
                      <p className="mt-1">These original questions are mapped to the selected specification and have passed the bank's completeness checks. The papers below are 50-question multiple-choice revision papers, not replicas of official examination papers or full-format mocks.</p>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {Array.from({ length: availableBankPapers }, (_, index) => index + 1).map((number) => (
                        <article key={number} className="rounded-xl border border-[#DCE3EA] p-5">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#54738E]">Original practice · Paper {number}</div>
                          <h3 className="mt-2 font-semibold">{subject} · Paper {number}</h3>
                          <p className="mt-1 text-sm text-[#65758A]">A fresh selection of questions from the verified {verifiedBank.specificationCode} bank.</p>
                          <div className="mt-4 space-y-1 border-y border-[#E7EBF0] py-3 text-sm"><div className="flex justify-between"><span className="text-[#8190A0]">Questions</span><strong>50</strong></div><div className="flex justify-between"><span className="text-[#8190A0]">Marks</span><strong>50</strong></div><div className="flex justify-between"><span className="text-[#8190A0]">Suggested time</span><strong>75 min</strong></div></div>
                          <button onClick={() => startBoardPaper(number)} className="mt-4 w-full rounded-xl bg-[#173B5E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#245477]">Start paper {number}</button>
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="mt-4 rounded-xl border border-[#DCE3EA] p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#54738E]">General practice sampler</div>
                    <h3 className="mt-2 text-lg font-semibold">{subject} · Topic sampler</h3>
                    <p className="mt-1 text-sm leading-6 text-[#65758A]">There is not yet a validated question bank for this exact board, qualification and subject combination. This short sampler uses original general questions and must not be treated as board-specific or a full mock examination.</p>
                    <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[#E7EBF0] py-3 text-sm"><div><div className="text-xs text-[#8190A0]">Questions</div><strong>{QUESTION_SETS[subject][level === "GCSE" ? "gcse" : "alevel"].length}</strong></div><div><div className="text-xs text-[#8190A0]">Marks</div><strong>{QUESTION_SETS[subject][level === "GCSE" ? "gcse" : "alevel"].reduce((n,q)=>n+q.marks,0)}</strong></div><div><div className="text-xs text-[#8190A0]">Format</div><strong>Short practice</strong></div></div>
                    <button onClick={startPaper} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#173B5E] px-5 py-3 font-semibold text-white hover:bg-[#245477]">Start general sampler <ArrowRight size={16}/></button>
                  </div>
                )}
              </div>
              <aside className="rounded-2xl border border-[#E1E6ED] bg-white p-6"><h2 className="font-semibold">Your paper history</h2><p className="mt-1 text-sm text-[#65758A]">Submitted scores are saved in this browser.</p><div className="mt-4 space-y-3">{Object.entries(savedPapers).filter(([,v])=>v.paper?.level===level&&v.paper?.board===board&&v.paper?.subject===subject&&v.submitted).length===0?<p className="rounded-lg bg-[#F5F7FA] p-3 text-sm text-[#718096]">No submitted results for this selection yet.</p>:Object.entries(savedPapers).filter(([,v])=>v.paper?.level===level&&v.paper?.board===board&&v.paper?.subject===subject&&v.submitted).map(([id,v])=><div key={id} className="rounded-xl border border-[#E7EBF0] p-3"><div className="flex items-center justify-between gap-2"><strong className="text-sm">{v.paper.title}</strong><span className="text-sm font-bold text-[#315D80]">{v.percent === undefined ? (v.awarded ?? 0) + "/" + (v.assessedMaximum ?? 0) + " assessed" : (v.awarded ?? 0) + "/" + v.paper.questions.reduce((n,q)=>n+q.marks,0)}</span></div><div className="mt-1 text-xs text-[#8190A0]">{v.percent === undefined ? "Written responses awaiting self-assessment" : v.percent + "%"} · {v.submittedAt ? new Date(v.submittedAt).toLocaleDateString() : "Submitted"}</div><button onClick={()=>resumePaper(id)} className="mt-2 text-xs font-semibold text-[#315D80] hover:underline">Review answers and feedback</button></div>)}</div></aside>
            </div>
          </section>
        )) : (
          <div className="mx-auto max-w-4xl">
            <div className="exam-print-hide mb-4 flex flex-wrap items-center justify-between gap-3">
              <button onClick={()=>{setPaper(null);setShowCatalogue(true);}} className="inline-flex items-center gap-2 text-sm font-semibold text-[#526579] hover:text-[#102A43]"><ArrowLeft size={16}/> Back to paper library</button>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-[#C9D5DF] bg-white px-4 py-2.5 text-sm font-semibold text-[#315D80] hover:bg-[#F5F9FC]" aria-label="Print this exam paper"><FileText size={16}/> Print paper</button>
            </div>
            <div className="exam-printable rounded-2xl border border-[#DCE3EA] bg-white shadow-sm">
              <div className="border-b border-[#E1E6ED] px-6 py-6 sm:px-9">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-[.16em] text-[#61758A]">Interactive Education · {paper.format === "full-mock" ? "Independent board-format mock exam" : paper.format === "board-bank-mcq" ? "Specification-mapped practice paper" : "General practice sampler"}</span><span className="flex items-center gap-1.5 text-xs font-semibold text-[#54738E]"><Save size={14}/>{saved ? "Saved in this browser" : "Local saving unavailable"}</span></div>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#182230]">{paper.subject}</h1><p className="mt-1 text-[#526579]">{paper.level} · {paper.board}{paper.level === "GCSE" && paper.tier !== "Not applicable" ? " · " + paper.tier + " tier" : ""} · {paper.title}</p>{paper.specificationCode && <p className="mt-1 text-xs text-[#8190A0]">Specification {paper.specificationCode} · Original, independently written practice questions</p>}{paper.format === "full-mock" && paper.topics && <p className="mt-2 text-xs leading-5 text-[#65758A]">Paper coverage: {paper.topics.join(" · ")}. Question mix: {paper.questionTypes?.join(" · ")}.</p>}{paper.sourceMaterial?.map((source, index) => <section key={source.title} className="mt-5 rounded-xl border border-[#DCE3EA] bg-[#F8FAFC] p-5"><p className="text-xs font-bold uppercase tracking-wider text-[#61758A]">{paper.board === "WJEC" && paper.subject === "History" ? "Historical item " : paper.board === "Pearson Edexcel" && paper.subject === "History" ? "Historical source " : paper.board === "OCR" && paper.subject === "Business" ? "Stimulus material " : paper.board === "Pearson Edexcel" && paper.subject === "Business" ? "Source booklet extract " : "Reading source "}{index + 1}</p><h2 className="mt-1 text-base font-semibold text-[#182230]">{source.title}</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#263746]">{source.text}</p></section>)}
                <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#E7EBF0] py-4 text-sm sm:grid-cols-4"><div><span className="block text-xs text-[#8190A0]">{paper.format === "full-mock" ? "Exam duration" : "Suggested time"}</span><strong>{paper.duration} minutes</strong></div><div><span className="block text-xs text-[#8190A0]">Maximum mark</span><strong>{totalMarks} marks</strong></div><div><span className="block text-xs text-[#8190A0]">Questions</span><strong>{paper.questions.length}</strong></div><div><span className="block text-xs text-[#8190A0]">Time remaining</span><strong className={remainingSeconds < 300 ? "text-red-600 tabular-nums" : "tabular-nums"}>{String(Math.floor(remainingSeconds/3600)).padStart(2,"0")}:{String(Math.floor((remainingSeconds%3600)/60)).padStart(2,"0")}:{String(remainingSeconds%60).padStart(2,"0")}</strong></div></div>
                <p className="mt-4 text-sm leading-6 text-[#65758A]">{paper.format === "board-bank-mcq" ? "Select one answer for each question. These original multiple-choice revision sets use questions mapped to the selected specification; they are not complete replicas of the exam board\u2019s written examination format." : paper.format === "full-mock" ? (paper.subject === "History" && paper.board === "Pearson Edexcel" ? (paper.paperNumber === 1 ? "Answer one 20-mark essay from Section A, one 20-mark essay from Section B, and the compulsory 20-mark Section C interpretation question. Section C requires analysis and evaluation of two historians’ interpretations using your own contextual knowledge. Paper 1 is 2 hours 15 minutes and 60 marks. " : paper.paperNumber === 2 ? "Answer the compulsory 20-mark Section A question using both contemporary sources and your own contextual knowledge, then choose one 20-mark essay from Section B. Paper 2 is 1 hour 30 minutes and 40 marks. " : "Answer the compulsory 20-mark Section A source question, choose one 20-mark essay from Section B on an aspect in depth, and choose one 20-mark essay from Section C on themes in breadth. Paper 3 is 2 hours 15 minutes and 60 marks. Check the permitted route combinations: this option may only be taken with specified Paper 1 and Paper 2 choices. ") + "Coursework 9HI0/04 is a separate 40-mark, 20% NEA and is not part of this timed mock. " : paper.subject === "History" && paper.board === "WJEC" ? ((paper.specificationCode ?? "").startsWith("3100QS") ? "Answer all questions in the selected legacy 3100QS option route. Units 1 and 2 are 1-hour, 50-mark written exams plus 3 SPaG marks; Unit 3 is 1 hour 15 minutes, 60 marks plus 4 SPaG marks. The final extended response includes the SPaG allocation. Unit 4 is a non-examination assessment and is not reproduced as a timed paper. This legacy qualification is distinct from 3130QS and has its final full assessment in summer 2027. It is not available to centres in England. " : "Answer all questions in the selected option route. This is an original WJEC GCSE History 3130QS practice paper for the specified written unit: 1 hour and 60 marks. Unit 1 is a Welsh-history in-depth study; Unit 3 is a world-history breadth study. The live paper presents two topic sections and candidates answer one section. The simulator provides separate topic routes so students practise the exact topic they study. Units 2 and 4 are non-examination assessments and are not reproduced as timed papers. The qualification is made for Wales and is not available to centres in England. ") : paper.subject === "Economics" && paper.board === "Eduqas" ? "Answer all questions according to the selected component. This original Eduqas A520 Economics mock follows the three-paper A-level structure. Component 1 (90 minutes, 60 marks): answer all 20 five-option A–E multiple-choice questions and six structured questions (40 marks). Component 2 (150 minutes, 80 marks): answer both compulsory 40-mark data-response case studies. Component 3 (150 minutes, 90 marks): choose one complete 30-mark essay in each of Microeconomics, Macroeconomics and Trade and Development; each essay has a 10-mark analytical part and a 20-mark evaluative part. The separate AS B520 qualification has been withdrawn and is not represented here. All data in these original practice papers are constructed and illustrative." : paper.subject === "Geography" && paper.board === "Eduqas" ? "Answer all questions according to the chosen route. This original Eduqas A110 Geography practice suite contains two Component 1 routes (Coastal or Glaciated), the three-section Component 2 paper, and Component 3 routes covering all six pairs of optional themes. Component 1: answer the two structured landscape questions and one landscape essay, then the compulsory Changing Places questions and one of two essays (82 marks). Component 2: answer two compulsory 10-mark structured questions and one 20-mark essay in each of Sections A and B, then one 30-mark synoptic essay in Section C (110 marks). Component 3: answer one 38-mark Tectonic Hazards essay and one 45-mark essay from each of two selected optional themes (128 marks). Component 4 is the independent investigation NEA and is intentionally not presented as a timed mock. All resource data in these mocks are constructed and illustrative." : paper.subject === "Psychology" && paper.board === "WJEC" ? "Answer all questions. This original WJEC GCE Psychology mock follows the 1290QS/2290QS unit structure. Unit 1 (90 minutes, 80 marks) covers all five approaches, therapies, classic research and ethics. Unit 2 (90 minutes, 80 marks) has one 20-mark contemporary debate and 60 marks of compulsory research-methods questions. Unit 3 (150 minutes, 100 marks) requires three 25-mark behaviour questions from six and one 25-mark synoptic controversy question from two. Unit 4 (90 minutes, 60 marks) covers two prescribed personal investigations and compulsory novel research scenarios. The 2027 practice contexts are content analysis of post-match interviews and an experiment on social facilitation; they are constructed examples, not a claim that the student personally carried them out. In a real Unit 4 examination, use the investigations you actually completed. This is independent practice, not an official WJEC paper." : paper.subject === "Computer Science" && paper.board === "OCR" ? "Answer all questions. This original OCR GCSE Computer Science J277 " + paper.specificationCode + " paper follows the published 90-minute, 80-mark non-calculator format. Paper 1 covers computer systems and includes one 8-mark extended response. Paper 2 covers computational thinking, algorithms and programming, with 50 marks in Section A and 30 marks of practical programming in Section B. This is independently authored practice, not an official OCR paper." : paper.subject === "Mathematics" ? (paper.board === "OCR" ? "Answer all questions. This original OCR GCSE Mathematics J560 " + paper.specificationCode + " " + paper.tier + " tier mock follows the published format: 90 minutes and 100 marks. " + (paper.calculatorAllowed ? "A calculator is permitted." : "Calculators are not permitted.") + " All three papers must be taken at the same tier. This is independently authored practice, not an official OCR paper." : paper.board === "Pearson Edexcel" ? "Answer all questions. This original Pearson Edexcel GCSE Mathematics 1MA1 " + paper.tier + " Tier paper follows the published format: 90 minutes and 80 marks. " + (paper.calculatorAllowed ? "A calculator is permitted." : "Calculators are not permitted.") + " All three papers are taken at the same tier. This is independently authored practice, not an official Pearson paper." : "Answer all questions. This original AQA GCSE Mathematics 8300 format follows the published 90-minute, 80-mark paper structure. " + (paper.calculatorAllowed ? "A calculator is permitted." : "This is a non-calculator paper.") + " " + paper.tier + " tier. All three papers must be taken at the same tier. This is independently authored practice, not an official AQA paper.") : paper.subject === "English Language" && paper.board === "OCR" ? "Answer all questions. This original OCR GCSE English Language J351 " + paper.specificationCode + " paper follows the published two-hour, 80-mark format: Section A reading (40 marks) and Section B original writing (40 marks). Paper 1 uses two unseen non-fiction texts, including one nineteenth-century-style practice text; Paper 2 uses two original contemporary prose texts. The Spoken Language endorsement is a separate assessment and is not part of this written mock. Written responses are self-assessed against indicative guidance, not officially marked by OCR." : paper.subject === "English Language" && paper.board === "AQA" ? "Answer all questions. This original AQA GCSE English Language mock follows the published 8700 assessment outline: 105 minutes and 80 marks. Use the original unseen source material provided for the reading questions, then complete the extended writing task. This is an independent practice paper, not an official AQA paper." : paper.subject === "English Language" && paper.board === "Pearson Edexcel" ? (paper.paperNumber === 1 ? "Answer all questions. This original Pearson Edexcel GCSE English Language 1EN0/01 practice paper follows the 105-minute, 64-mark format: Section A has four reading questions worth 24 marks, followed by one imaginative writing task worth 40 marks. Choose one of the two writing prompts. Original nineteenth-century-style fiction is provided." : "Answer all questions. This original Pearson Edexcel GCSE English Language 1EN0/02 practice paper follows the 125-minute, 96-mark format: Section A reading across two linked non-fiction texts is worth 56 marks, followed by one transactional writing task worth 40 marks. Choose one of the two writing prompts. Original texts are provided.") + " This is independent practice, not an official Pearson paper." : paper.subject === "Physics" && paper.board === "Pearson Edexcel" ? "Answer all questions. This original Pearson Edexcel GCSE Physics 1PH0 " + paper.specificationCode + " " + paper.tier + " Tier paper follows the published 105-minute, 100-mark format. Calculators are permitted. Paper 1 covers Topics 1–7; Paper 2 covers Topic 1 and Topics 8–15. Students should take both papers at the same tier. This is independently authored practice, not an official Pearson paper." : paper.subject === "Chemistry" && paper.board === "Pearson Edexcel" ? "Answer all questions. This original Pearson Edexcel GCSE Chemistry 1CH0 " + paper.specificationCode + " " + paper.tier + " Tier paper follows the published 105-minute, 100-mark format. Calculators are permitted. Paper 1 covers Topics 1–5; Paper 2 covers Topic 1 and Topics 6–9. Students should take both papers at the same tier. This is independently authored practice, not an official Pearson paper." : paper.subject === "Biology" && paper.board === "Pearson Edexcel" ? "Answer all questions. This original Pearson Edexcel GCSE Biology 1BI0 " + paper.specificationCode + " " + paper.tier + " Tier paper follows the published 105-minute, 100-mark format. Calculators are permitted. Paper 1 covers Topics 1–5; Paper 2 covers Topic 1 and Topics 6–9. Students should take both papers at the same tier. This is independently authored practice, not an official Pearson paper." : paper.subject === "Business" && paper.board === "OCR" ? "Answer all questions. This original OCR GCSE Business J204 paper follows the published 90-minute, 80-mark format. Section A contains 15 multiple-choice marks; Section B contains 65 marks of short, medium and extended stimulus-based responses. Paper 2 also includes synoptic questions drawing on the full course. Calculators may be used. This is independent practice, not an official OCR paper." : paper.subject === "Business" && paper.board === "Pearson Edexcel" ? "Answer all questions. This original Pearson Edexcel GCSE Business 1BS0 paper follows the published 105-minute, 90-mark format: Section A (35 marks), Section B (30 marks) and Section C (25 marks). Use the original source booklet for the business contexts in Sections B and C. Calculators may be used. This is independent practice, not an official Pearson paper." : paper.subject === "Business" ? "Answer all questions. This original AQA GCSE Business 8132 mock follows the published 105-minute, 90-mark format: Section A (20 marks), Section B (approximately 34 marks) and Section C (approximately 36 marks). Use the two original case studies and their data to support your responses, including extended evaluation. This is an independent practice paper, not an official AQA paper." : paper.subject === "Economics" ? "Answer all questions. This original AQA GCSE Economics 8136 mock follows the published 105-minute, 80-mark format. Section A contains ten multiple-choice questions followed by calculation, short and extended responses; Section B contains five calculation, short and extended response questions. Use the original data extracts. This is an independent practice paper, not an official AQA paper." : paper.subject === "Sociology" ? "Answer all questions. This original AQA GCSE Sociology 8192 mock follows the published 105-minute, 100-mark format. Each of the two sections begins with two multiple-choice questions and continues with short and extended sociological responses, including 12-mark evaluation. Use the original stimulus material. This is independent practice, not an official AQA paper." : paper.subject === "Psychology" ? "Answer all questions. This original AQA GCSE Psychology 8182 mock follows the published 105-minute, 100-mark format, with four 25-mark sections. Each section includes multiple-choice, short-answer and extended writing questions. Use the original scenario material. This is independent practice, not an official AQA paper." : paper.subject === "Computer Science" ? "Answer all questions. This original AQA GCSE Computer Science 8525 practice set follows the published assessment format: Paper 1 is 2 hours and 90 marks and uses Python 3 for programming responses; Paper 2 is 1 hour 45 minutes and 90 marks. These are independently authored practice papers, not official AQA questions." : paper.subject === "Geography" ? "Answer all compulsory questions and only the optional questions selected for this route. This original AQA GCSE Geography 8035 mock follows the published 90-minute structure: Papers 1 and 2 are 88 marks; Paper 3 is 76 marks. Paper 1 requires two of three Section C options; Paper 2 requires Question 3 and one of Questions 4, 5 or 6. Paper 3 uses original practice resources, not the official pre-release booklet. This is independent practice, not an official AQA paper." : paper.subject === "Combined Science: Synergy" ? "Answer all questions. This original AQA Combined Science: Synergy 8465 mock follows the four-paper structure: Papers 1 and 2 cover Life and Environmental Sciences; Papers 3 and 4 cover Physical Sciences. Each paper is 105 minutes and 100 marks. Foundation and Higher candidates must take all four papers at the same tier. Papers 2 and 4 emphasise required practicals and AO3 analysis/evaluation. This is independent practice, not an official AQA paper." : "Answer all questions. This independently written AQA GCSE science mock follows the published assessment outline for the selected subject and paper: 105 minutes, 100 marks and a mix of multiple-choice, structured, short-answer, calculation and extended-response questions. It is not an official AQA paper.") : "Answer every question in the spaces provided. Show your working where appropriate. You may leave and return later; your answers are saved automatically in this browser."}</p>
              </div>
              <div className="border-b border-[#E7EBF0] bg-[#F8FAFC] px-6 py-3 sm:px-9"><div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#65758A]"><span>Exam practice · Work independently and keep an eye on the clock.</span><span>{answeredCount}/{paper.questions.length} answered</span></div><div className="mt-2 flex flex-wrap gap-1.5">{paper.questions.map((q,index)=><button key={q.id} type="button" onClick={()=>document.getElementById("exam-question-"+q.id)?.scrollIntoView({behavior:"smooth",block:"start"})} aria-label={"Go to question "+(index+1)} className={"grid h-8 w-8 place-items-center rounded-lg border text-xs font-semibold "+((answers[q.id]??"").trim()?"border-[#315D80] bg-[#315D80] text-white":"border-[#DCE3EA] bg-white text-[#526579]")}>{index+1}</button>)}</div></div><div className="space-y-7 px-6 py-7 sm:px-9">{paper.questions.map((q,index)=>{const mark = markExamQuestion(q, answers[q.id] ?? "", manualMarks[q.id]);return <article id={"exam-question-"+q.id} key={q.id} className="scroll-mt-6 border-b border-[#E7EBF0] pb-7 last:border-0"><div className="flex items-start justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-wider text-[#8190A0]">Question {index+1}{q.difficulty ? " · " + q.difficulty : ""}</div><h2 className="mt-1 text-lg font-semibold">{q.title}</h2></div><span className="shrink-0 rounded-lg bg-[#F0F3F6] px-3 py-1.5 text-sm font-semibold text-[#526579]">{q.spagMarks ? (q.marks - q.spagMarks) + " + " + q.spagMarks + " SPaG marks" : q.marks + " marks"}</span></div><p className="mt-4 whitespace-pre-line leading-7 text-[#27384A]">{q.prompt}</p>{q.type === "mcq" ? (
                  <fieldset className="mt-4 space-y-2"><legend className="mb-2 text-sm font-semibold text-[#526579]">Choose one answer</legend>{q.options?.map((option,optionIndex)=><label key={optionIndex} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-6 transition ${answers[q.id]===String(optionIndex)?"border-[#527DA0] bg-[#EEF5FA]":"border-[#DCE3EA] bg-white hover:bg-[#F8FAFC]"}`}><input type="radio" disabled={submitted} name={q.id} value={optionIndex} checked={answers[q.id]===String(optionIndex)} onChange={()=>setAnswers(prev=>({...prev,[q.id]:String(optionIndex)}))} className="mt-1 accent-[#173B5E]"/><span>{String.fromCharCode(65+optionIndex)}. {option}</span></label>)}</fieldset>
                ) : <label className="mt-4 block text-sm font-semibold text-[#526579]">Your answer<textarea disabled={submitted} value={answers[q.id]??""} onChange={e=>setAnswers(prev=>({...prev,[q.id]:e.target.value}))} rows={q.type==="long"?(q.marks>=10?16:q.marks>=6?10:8):3} placeholder="Write your answer here…" aria-label={"Answer to "+q.title} className="mt-2 w-full resize-y rounded-xl border border-[#DCE3EA] bg-[#FCFDFE] p-4 text-[15px] font-normal leading-7 text-[#182230] outline-none transition focus:border-[#527DA0] focus:ring-2 focus:ring-[#D8E7F2]"/><div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-normal text-[#8190A0]"><span>{countWords(answers[q.id] ?? "")} words</span><span>{q.type==="long"?"Develop your explanation and support points with evidence or examples.":"Keep your response focused on the question."}</span></div> </label>}{submitted&&q.type !== "mcq"&&(answers[q.id]??"").trim()&&<label className="mt-3 flex max-w-sm items-center gap-3 rounded-xl border border-[#DCE3EA] bg-[#F8FAFC] p-3 text-sm font-semibold text-[#526579]">{q.spagMarks ? "Self-awarded mark (including SPaG)" : "Self-awarded mark"} <input type="number" min={0} max={q.marks} step={1} value={manualMarks[q.id] ?? ""} placeholder="—" onChange={e=>setManualMarks(prev=>{const next={...prev};if(e.target.value===""){delete next[q.id];}else{next[q.id]=Math.max(0,Math.min(q.marks,Math.floor(Number(e.target.value)||0)));}return next;})} className="w-20 rounded-lg border border-[#DCE3EA] bg-white px-2 py-1.5 text-center text-base text-[#182230]"/> <span className="font-normal text-[#8190A0]">/ {q.marks}</span></label>}{submitted&&<div className="mt-3 rounded-xl bg-[#F2F7FA] p-4"><div className="font-semibold text-[#315D80]">{q.type === "mcq" ? "Automatically marked" : getWrittenAssessmentStatus(answers[q.id] ?? "", manualMarks[q.id]) === "unanswered" ? "Unanswered" : getWrittenAssessmentStatus(answers[q.id] ?? "", manualMarks[q.id]) === "awaiting-self-assessment" ? "Awaiting self-assessment" : "Self-assessed"} · {mark}/{q.marks} marks</div>{q.type === "mcq" ? <><p className="mt-2 text-sm leading-6 text-[#526579]"><strong>Correct answer:</strong> {q.options?.[q.correctAnswerIndex ?? 0]}</p><p className="mt-2 text-sm leading-6 text-[#526579]">{q.guidance}</p><p className="mt-2 text-xs text-[#718096]">This item is automatically marked against its stored answer and explanation.</p></> : <><p className="mt-2 text-sm leading-6 text-[#526579]">{q.guidance}</p><p className="mt-2 text-xs text-[#718096]">Compare your response with the guidance, then award yourself marks honestly. This is not examiner marking.</p></>}</div>}{(submitted || paper.format !== "full-mock") && <button onClick={()=>setShowGuidance(prev=>({...prev,[q.id]:!prev[q.id]}))} className="mt-3 text-sm font-semibold text-[#315D80] hover:underline">{showGuidance[q.id]?"Hide":"Show"} answer guidance</button>}{showGuidance[q.id]&&<p className="mt-2 rounded-lg bg-[#F7F9FB] p-3 text-sm leading-6 text-[#65758A]">{q.guidance}</p>}</article>})}</div>
              <div className="exam-print-hide border-t border-[#E1E6ED] bg-[#F8FAFC] px-6 py-6 sm:px-9"><div className="flex flex-wrap items-center justify-between gap-3"><div><div className="font-semibold">Paper progress</div><p className="mt-1 text-sm text-[#65758A]">{answeredCount} of {paper.questions.length} questions attempted · {saved?"Saved locally":"Local save unavailable"}</p></div><button onClick={submitPaper} disabled={submitted} className="rounded-xl bg-[#173B5E] px-5 py-3 font-semibold text-white transition hover:bg-[#245477] disabled:cursor-not-allowed disabled:opacity-60">{submitted ? "Submitted" : paper.format === "full-mock" ? "Finish exam & submit" : "Submit for feedback"}</button></div>{submitted&&<div className="mt-5 rounded-xl border border-[#DCE3EA] bg-white p-5"><div className="text-xs font-bold uppercase tracking-wider text-[#718096]">{percent === null ? "Provisional practice result" : "Indicative practice result"}</div><div className="mt-2 flex flex-wrap items-end gap-2"><span className="text-4xl font-semibold text-[#173B5E]">{awarded}/{percent === null ? assessedMaximum : totalMarks}</span><span className="pb-1 text-[#65758A]">· {percent === null ? "marks assessed so far; " + (totalMarks - assessedMaximum) + " remain to be assessed" : percent + "% self-assessed score"}</span></div><p className="mt-3 text-sm leading-6 text-[#526579]">Use this as a prompt to review your responses, not as a predicted GCSE or A-level grade. Written responses are self-marked against the guidance shown for each question; this does not replace examiner or teacher marking. A percentage is shown only once every attempted written response has been self-assessed.</p><button onClick={downloadResultsCsv} className="mt-4 mr-4 inline-flex items-center gap-2 rounded-lg border border-[#C9D5DF] px-3 py-2 text-sm font-semibold text-[#315D80] hover:bg-[#F5F9FC]"><FileText size={15}/> Download results CSV</button><button onClick={()=>{setPaper(null);setSubmitted(false);setShowCatalogue(true);}} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#315D80]">Choose another paper <ArrowRight size={15}/></button></div>}</div>
            </div>
            <p className="mt-4 text-center text-xs leading-5 text-[#8190A0]">{BOARD_NOTES[paper.board]}. This independently produced resource is not affiliated with or endorsed by {paper.board}. {paper.format === "full-mock" ? "Independent original mock exam aligned to the published assessment outline. Not affiliated with or endorsed by " + paper.board + "; indicative written-answer guidance is not an official mark scheme." : paper.format === "board-bank-mcq" ? "The question bank is specification-mapped, but this is a multiple-choice revision format rather than an official paper structure." : "This sampler is not calibrated to the selected board."}</p>
          </div>
        )}
      </main>
      <footer className="mt-12 border-t border-[#E1E6ED] bg-white"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-xs text-[#8190A0]"><span>© {new Date().getFullYear()} Interactive Education</span><a href="/about" className="hover:text-[#315D80]">About · Privacy · Contact</a></div></footer>
    </div>
  );
}
