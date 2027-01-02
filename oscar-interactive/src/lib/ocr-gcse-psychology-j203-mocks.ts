import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";

const reference = "https://www.ocr.org.uk/qualifications/gcse/psychology-j203-from-2017/specification-at-a-glance/";
const q = (id: string, title: string, topic: string, marks: number, prompt: string, guidance: string, type: "short" | "long" | "calculation" | "mcq" = "long", options?: [string,string,string,string], correctAnswerIndex?: number) => ({
  id, title, topic, marks, prompt, guidance, type, ...(options ? { options, correctAnswerIndex } : {}),
});

/**
 * Original OCR GCSE Psychology J203 practice components.
 * Assessment structure is based on OCR's published specification at a glance:
 * two compulsory 90-mark, 90-minute components, each worth 50%.
 * Questions and indicative guidance are independently authored.
 */
export const OCR_GCSE_PSYCHOLOGY_J203_MOCKS: OriginalMockBlueprint[] = [
  {
    id: "ocr-gcse-psychology-j203-component-01",
    title: "Studies and applications in psychology 1",
    qualification: "GCSE",
    board: "OCR",
    subject: "Psychology",
    specificationCode: "J203/01",
    specificationReferenceUrl: reference,
    paperNumber: 1,
    tier: "Not applicable",
    durationMinutes: 90,
    maximumMarks: 90,
    topics: ["Criminal psychology", "Development", "Psychological problems", "Research methods", "Core areas of psychology"],
    questionTypes: ["Multiple choice", "Short-answer knowledge and understanding", "Application to scenarios", "Research methods and investigation design", "Extended evaluation"],
    sourceMaterial: [{
      title: "Research scenario · A school study of eyewitness memory",
      text: "A researcher recruits 30 volunteers aged 14–16 from one secondary school. Each participant watches the same short video showing a cyclist passing through a busy crossing. Half the participants are asked, ‘How fast was the cyclist travelling when they passed the pedestrian?’ The other half are asked, ‘How fast was the cyclist travelling when they collided with the pedestrian?’ Participants then estimate the cyclist’s speed in kilometres per hour. The researcher records each estimate and compares the two group means. Participants are told that the task concerns memory for everyday events, but the precise prediction is explained during a debrief."
    }],
    questions: [
      q("ocr-j203-c1-q01","Question 1 · Criminal psychology","Criminal psychology",4,"Identify two psychological explanations that could be used to explain offending behaviour. Briefly describe each explanation.","Award up to 2 marks for each distinct, accurately described explanation. Accept relevant biological, social-learning, cognitive or personality explanations; descriptions must make clear how the explanation could contribute to offending.","short"),
      q("ocr-j203-c1-q02","Question 2 · Applying an explanation","Criminal psychology",6,"A teenager begins shoplifting after spending time with peers who boast about stealing and receive approval from their friends. Use social learning theory to explain how this behaviour might develop.","Indicative points: observation of a model; attention to the behaviour; retention; reproduction; motivation; vicarious reinforcement or direct reinforcement; peer approval increases likelihood of imitation. Apply points to the scenario. Up to 6.","long"),
      q("ocr-j203-c1-q03","Question 3 · Development","Development",8,"Explain how a psychologist could investigate whether children’s understanding of conservation changes with age. Include a suitable task, sample, procedure and one ethical consideration.","Award for an age-appropriate sample and recruitment; standardised conservation task (for example, comparing equal quantities after one is transformed); consistent instructions/materials; recording responses; comparison between age groups; consent/assent, parental consent, right to withdraw or protection from distress. Up to 8.","long"),
      q("ocr-j203-c1-q04","Question 4 · Psychological problems","Psychological problems",6,"Describe two ways in which a psychological approach may explain the development or maintenance of depression.","Award up to 3 marks for each developed explanation. Accept relevant cognitive explanations (negative schemas, automatic thoughts, attributional style), behavioural explanations (reduced positive reinforcement/avoidance) or biological explanations (genetic or neurochemical factors), accurately described.","long"),
      q("ocr-j203-c1-q05","Question 5 · Research methods","Research methods",8,"Using the research scenario, identify the independent variable and dependent variable. Explain how the researcher has operationalised each variable and state one control variable.","IV: wording of the leading question (speed wording versus collision wording); DV: estimated speed in km/h; operationalisation must describe the two exact question versions and numerical speed estimate; control variable may include same video, viewing conditions, instructions, timing or equipment. Up to 8.","short"),
      q("ocr-j203-c1-q06","Question 6 · Evaluating a method","Research methods",10,"Evaluate the use of an independent groups design in the eyewitness-memory investigation. Refer to at least two strengths and two limitations.","Indicative points: avoids order effects and demand from seeing both conditions; each participant experiences only one wording; individual differences between groups may affect estimates; needs sufficient participants and random allocation/matching; practical and ethical considerations. Develop each point and reach a reasoned judgement. Up to 10.","long"),
      q("ocr-j203-c1-q07","Question 7 · Sampling","Research methods",6,"The researcher recruits volunteers from one school. Identify the sampling method and explain one strength and two limitations of using this sample.","Volunteer/self-selected sample. Strength: willing participants/cooperation or practical recruitment. Limitations: volunteer bias; narrow age and school context; limited representativeness/generalisation. Up to 6.","short"),
      q("ocr-j203-c1-q08","Question 8 · Data handling","Research methods",8,"The mean speed estimate in the first condition is 24 km/h and in the second condition is 31 km/h. Calculate the difference between the means. Explain what this difference might suggest and why it does not, by itself, prove that wording caused the difference.","Difference = 7 km/h (1–2 marks for method and answer). Interpretation: collision wording may lead to higher speed estimates, consistent with a wording effect. Caution: sample differences, chance, uncontrolled variables, sample size and inferential testing; correlation/mean difference alone does not establish causation. Up to 8.","calculation"),
      q("ocr-j203-c1-q09","Question 9 · Core areas","Core areas of psychology",8,"Explain how cognitive and social approaches could offer different explanations for the same behaviour. Use an example to support your answer.","Cognitive approach explains behaviour through mental processes such as attention, memory, interpretation or beliefs; social approach emphasises influence of other people, groups, norms or models. Apply both to one coherent example and make the distinction clear. Up to 8.","long"),
      q("ocr-j203-c1-q10","Question 10 · Ethics","Research methods",10,"Discuss the ethical issues raised by the eyewitness-memory investigation and explain how the researcher could address them without invalidating the study.","Discuss informed consent/assent and parental consent where required; deception or incomplete disclosure and prompt debrief; right to withdraw data; protection from psychological harm; confidentiality; safeguarding; avoid unnecessary distress. Explain practical safeguards and the balance with demand characteristics. Up to 10.","long"),
      q("ocr-j203-c1-q11","Question 11 · Application and evaluation","Development",8,"A school introduces a reward system to encourage younger pupils to complete reading activities. Explain how learning theory could account for any change in reading behaviour and evaluate one limitation of relying on rewards.","Positive reinforcement increases behaviour when a valued consequence follows it; specify contingency and behaviour; distinguish immediate and sustained effects. Limitation may include dependence on external rewards, reduced intrinsic motivation, individual differences or generalisation. Up to 8.","long"),
      q("ocr-j203-c1-q12","Question 12 · Synoptic evaluation","Psychological problems",8,"A psychologist claims that one explanation is sufficient to account for every case of an anxiety disorder. Evaluate this claim using at least two psychological perspectives and consider individual differences.","Challenge single-cause account; biological, cognitive, behavioural and social explanations may contribute and interact; consider vulnerability, learning history, context, culture and individual differences; evaluate strengths/limitations of reductionism and interactionist explanations. Up to 8.","long"),
    ],
  },
  {
    id: "ocr-gcse-psychology-j203-component-02",
    title: "Studies and applications in psychology 2",
    qualification: "GCSE",
    board: "OCR",
    subject: "Psychology",
    specificationCode: "J203/02",
    specificationReferenceUrl: reference,
    paperNumber: 2,
    tier: "Not applicable",
    durationMinutes: 90,
    maximumMarks: 90,
    topics: ["Social influence", "Memory", "Sleep and dreaming", "Research methods", "The brain and neuropsychology", "Core areas of psychology"],
    questionTypes: ["Multiple choice", "Short-answer knowledge and understanding", "Application to scenarios", "Novel-source interpretation", "Research methods and evaluation"],
    sourceMaterial: [{
      title: "Novel source · A classroom memory experiment",
      text: "A teacher gives two groups of students a list of 20 unrelated words to study for one minute. Group A completes a quiet number-search task immediately afterwards. Group B completes the same task after a ten-minute interval spent discussing an unrelated lesson. Both groups then write down as many list words as they can remember in any order. The teacher records the number of correctly recalled words. The groups are similar in size, but students are allocated by existing tutor group rather than individually at random."
    }],
    questions: [
      q("ocr-j203-c2-q01","Question 1 · Memory","Memory",4,"Define the terms encoding and retrieval, using a brief example to distinguish them.","Encoding is the process of putting information into a memory system; retrieval is accessing stored information. Award for accurate distinction and a relevant example. Up to 4.","short"),
      q("ocr-j203-c2-q02","Question 2 · Social influence","Social influence",6,"Explain how conformity may occur when a student changes an answer after hearing that most classmates chose a different option.","Indicative points: normative social influence (desire for approval/avoid rejection) and/or informational social influence (belief others are correct); public response/private belief distinction; apply to scenario. Up to 6.","long"),
      q("ocr-j203-c2-q03","Question 3 · Sleep and dreaming","Sleep and dreaming",8,"Describe the main features of a typical sleep cycle and explain why sleep is important for everyday functioning.","Describe non-REM stages and REM sleep in an appropriate sequence, changing cycle across the night; links to physical restoration, memory consolidation, learning, attention, mood or health. Avoid claiming dreams occur only in REM. Up to 8.","long"),
      q("ocr-j203-c2-q04","Question 4 · The brain and neuropsychology","The brain and neuropsychology",6,"Explain how evidence from brain imaging or studies of brain injury can help psychologists investigate the relationship between brain areas and behaviour. Give one limitation.","Award for a valid method (e.g. MRI/fMRI/EEG or case study of injury), what it measures or reveals, a behaviour link, and a limitation such as correlational evidence, artificial tasks, individual differences or difficulty isolating one region. Up to 6.","long"),
      q("ocr-j203-c2-q05","Question 5 · Interpreting a novel source","Research methods",8,"Using the novel source, identify the independent variable and dependent variable. Explain why the teacher's design may not allow a confident causal conclusion.","IV: delay/interval condition (immediate versus ten-minute interval); DV: number of correctly recalled words; allocation by tutor group creates participant/group differences and potential confounds; other variables such as rehearsal, attention and time may affect recall. Up to 8.","short"),
      q("ocr-j203-c2-q06","Question 6 · Memory processes","Memory",10,"Explain how interference and rehearsal could affect the results of the classroom memory experiment. Refer to both groups.","Explain rehearsal as repetition/maintenance of list items; intervening discussion may create retroactive interference or disrupt rehearsal; the number-search task may occupy attention; discuss whether the interval and activity differ and how this affects recall. Apply carefully to both conditions. Up to 10.","long"),
      q("ocr-j203-c2-q07","Question 7 · Research design","Research methods",6,"Suggest one improvement to the allocation procedure and explain how it would improve the validity of the experiment.","Random allocation of individuals, or matched participants on relevant memory/age variables, to reduce systematic group differences. Explain how the change reduces confounding and improves internal validity. Up to 6.","short"),
      q("ocr-j203-c2-q08","Question 8 · Social influence research","Social influence",8,"Describe how a psychologist could investigate the effect of group size on conformity while keeping other factors as consistent as possible.","Operationalise group size and conformity; use a standardised judgement task and scripted confederates or controlled group conditions; consistent instructions/stimuli; record public responses; consider sample, allocation and ethics. Up to 8.","long"),
      q("ocr-j203-c2-q09","Question 9 · Research methods and data","Research methods",8,"Group A recalls a mean of 13 words and Group B recalls a mean of 9 words. Calculate the difference and explain two reasons why the result should be interpreted cautiously.","Difference = 4 words. Cautions: existing tutor groups/non-random allocation; small or unrepresentative sample; individual differences; uncontrolled rehearsal or discussion; no inferential test or spread data. Up to 8.","calculation"),
      q("ocr-j203-c2-q10","Question 10 · Sleep and memory","Sleep and dreaming",10,"Evaluate the claim that sleep is essential for memory consolidation. Use psychological evidence or concepts and consider alternative explanations.","Explain consolidation and possible role of sleep stages; link to learning/recall; evaluate evidence from deprivation, correlations or controlled studies; consider confounds, individual differences, direction of causality and that memory also depends on attention/encoding/practice. Up to 10.","long"),
      q("ocr-j203-c2-q11","Question 11 · Core areas","Core areas of psychology",8,"A person avoids speaking in class after receiving negative comments from peers. Explain the behaviour using both a social and a cognitive perspective.","Social: peer reactions, norms, modelling or reinforcement; cognitive: expectations, beliefs, interpretation of threat, attention to negative feedback; apply both and distinguish perspectives. Up to 8.","long"),
      q("ocr-j203-c2-q12","Question 12 · Synoptic evaluation","Social influence",8,"Discuss why findings from a controlled laboratory study of conformity may not fully explain behaviour in everyday settings.","Consider control and replicability as strengths; artificial tasks, demand characteristics, low stakes, cultural/historical context and ecological validity as limitations; apply to real-world group decisions; balanced conclusion. Up to 8.","long"),
    ],
  },
];
