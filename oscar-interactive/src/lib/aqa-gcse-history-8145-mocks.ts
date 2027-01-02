import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC = "8145";
const REF = "https://www.aqa.org.uk/subjects/history/gcse/history-8145/specification/specification-at-a-glance";

type Option = {
  code: string;
  name: string;
  focus: string;
  development: string;
  interpretationA: string;
  interpretationB: string;
  sourceA: string;
  sourceB: string;
  site2027?: string;
  site2028?: string;
};

const periodOptions: Option[] = [
  {
    code: "AA", name: "America, 1840–1895: Expansion and consolidation",
    focus: "westward expansion, sectional tensions, the Civil War and Reconstruction",
    development: "the consequences of the Civil War and Reconstruction for formerly enslaved people",
    interpretationA: "One interpretation emphasises the economic and political ambitions that drove continental expansion. It argues that the growth of the United States created opportunities for settlers and strengthened national power, while also intensifying disputes over slavery and the rights of Native American communities.",
    interpretationB: "A second interpretation places greater emphasis on conflict and exclusion. It argues that expansion was secured through the displacement of Native American peoples and the extension of sectional divisions, making the growth of the United States a source of instability as well as national consolidation.",
    sourceA: "An original practice reconstruction of a nineteenth-century settler's account describes fertile land, new transport links and the hope of economic independence. The writer welcomes federal support for settlement but gives little attention to the people already living on the land.",
    sourceB: "An original practice reconstruction of a reform campaigner's account describes the loss of Indigenous land, forced movement and the use of federal power to secure settlement. The writer argues that national growth came at a severe human cost."
  },
  {
    code: "AB", name: "Germany, 1890–1945: Democracy and dictatorship",
    focus: "the Kaiserreich, the First World War, the Weimar Republic and the Nazi dictatorship",
    development: "the impact of the Depression and Nazi consolidation of power on German society",
    interpretationA: "One interpretation argues that the Weimar Republic was undermined mainly by structural weaknesses: the legacy of defeat, constitutional instability, political extremism and the burden of economic crises. It presents the Republic as vulnerable from its creation.",
    interpretationB: "A contrasting interpretation argues that the Republic had genuine democratic achievements and that its collapse was not inevitable. It places greater weight on decisions by conservative elites, the effects of the Depression and the failure of political leaders to defend democratic government.",
    sourceA: "An original practice reconstruction of a Weimar newspaper commentary welcomes parliamentary government and cultural change but warns that coalition disputes and street violence are weakening public confidence.",
    sourceB: "An original practice reconstruction of a conservative political statement blames parliamentary parties for instability and calls for stronger executive authority, presenting authoritarian rule as a solution to crisis."
  },
  {
    code: "AC", name: "Russia, 1894–1945: Tsardom and communism",
    focus: "the Tsarist state, the revolutions of 1905 and 1917, Lenin's rule and Stalin's dictatorship",
    development: "the effects of collectivisation and industrialisation on Soviet people",
    interpretationA: "One interpretation stresses the transformation of Russia through revolution and state-led modernisation. It argues that central planning increased industrial capacity and helped the Soviet Union become a major power, despite immense disruption.",
    interpretationB: "A second interpretation stresses coercion and human suffering. It argues that rapid transformation depended on forced collectivisation, political terror and the removal of individual freedoms, so the achievements of the state came at a devastating human cost.",
    sourceA: "An original practice reconstruction of a Soviet factory report celebrates rising industrial output and new machinery, while describing long shifts and demanding production targets as necessary sacrifices.",
    sourceB: "An original practice reconstruction of a rural family's account describes the loss of livestock, pressure to join collective farms and fear of punishment for resisting state policy."
  },
  {
    code: "AD", name: "America, 1920–1973: Opportunity and inequality",
    focus: "the economic boom of the 1920s, the Great Depression, the New Deal and the struggle for civil rights",
    development: "the impact of federal civil rights measures on African Americans",
    interpretationA: "One interpretation presents the post-war decades as a period in which federal action gradually widened opportunity. It emphasises economic recovery, New Deal intervention and the significance of civil rights legislation in challenging discrimination.",
    interpretationB: "A contrasting interpretation stresses the limits of reform. It argues that prosperity was uneven, racial segregation persisted, and federal action often followed pressure from grassroots campaigns rather than leading change.",
    sourceA: "An original practice reconstruction of a 1960s federal policy briefing describes legislation and court action as important tools for removing formal barriers to equality.",
    sourceB: "An original practice reconstruction of a civil rights organiser's account stresses local resistance, intimidation and the continuing gap between legal rights and everyday experience."
  }
];

const worldOptions: Option[] = [
  {
    code: "BA", name: "Conflict and tension: The First World War, 1894–1918",
    focus: "alliances, imperial rivalry, the July Crisis, trench warfare and the end of the war",
    development: "the relationship between the Schlieffen Plan, the Western Front and the widening of the conflict",
    interpretationA: "One interpretation gives greatest weight to the decisions taken during the July Crisis. It argues that leaders' choices, mobilisation plans and the failure of diplomacy turned a regional dispute into a European war.",
    interpretationB: "A second interpretation places greater weight on longer-term tensions, including alliance commitments, imperial competition, militarism and nationalism. It argues that the crisis became dangerous because the Great Powers had already created a fragile international system.",
    sourceA: "An original practice reconstruction of a diplomatic memorandum expresses concern that mobilisation by one power will trigger action by its allies and leave little time for negotiation.",
    sourceB: "An original practice reconstruction of a soldier's letter describes the effects of artillery, mud, disease and repeated attacks on the daily experience of the Western Front."
  },
  {
    code: "BB", name: "Conflict and tension: The inter-war years, 1918–1939",
    focus: "the peace settlement, the League of Nations, international crises and the outbreak of war in 1939",
    development: "the failure of collective security and the policy of appeasement",
    interpretationA: "One interpretation argues that the peace settlement created lasting resentment and instability. It emphasises territorial disputes, reparations and the weakness of the new international order.",
    interpretationB: "A contrasting interpretation argues that the settlement alone did not make another war inevitable. It stresses the choices of later leaders, the economic crisis and the failure of the League and the Great Powers to respond effectively to aggression.",
    sourceA: "An original practice reconstruction of a post-war diplomatic statement argues that a durable peace must balance security, self-determination and fair treatment of defeated states.",
    sourceB: "An original practice reconstruction of a 1930s diplomatic briefing warns that concessions to aggressive expansion may encourage further demands and weaken collective security."
  },
  {
    code: "BC", name: "Conflict and tension between East and West, 1945–1972",
    focus: "the origins of the Cold War, Berlin, the arms race, Cuba, Czechoslovakia and détente",
    development: "the Cuban Missile Crisis and its consequences for superpower relations",
    interpretationA: "One interpretation presents the Cold War as the result of incompatible ideologies and security aims. It argues that mutual suspicion grew from the end of the Second World War and the division of Europe.",
    interpretationB: "A second interpretation places greater emphasis on individual decisions and misunderstandings. It argues that leaders' responses to crises, rather than ideology alone, shaped the level of tension and the opportunities for negotiation.",
    sourceA: "An original practice reconstruction of a 1962 policy briefing describes the missiles in Cuba as an immediate security threat and recommends firm action to prevent further deployment.",
    sourceB: "An original practice reconstruction of a diplomatic note argues that direct communication and a negotiated settlement are necessary to prevent a regional crisis becoming a nuclear war."
  },
  {
    code: "BD", name: "Conflict and tension in Asia, 1950–1975",
    focus: "the Korean War, the spread of communism in Asia and the Vietnam War",
    development: "the escalation of US involvement in Vietnam and its consequences",
    interpretationA: "One interpretation argues that US intervention was driven by containment and the fear that communist expansion would destabilise the region. It emphasises the strategic importance attached to South-East Asia.",
    interpretationB: "A contrasting interpretation stresses the limits of military power and the importance of Vietnamese nationalism. It argues that local political conditions and public opposition made a decisive US victory increasingly difficult.",
    sourceA: "An original practice reconstruction of a US policy briefing describes military assistance as necessary to prevent the collapse of an allied government and wider regional instability.",
    sourceB: "An original practice reconstruction of a civilian account describes displacement, disrupted farming and the consequences of bombing for communities in Vietnam."
  },
  {
    code: "BE", name: "Conflict and tension in the Gulf and Afghanistan, 1990–2009",
    focus: "the Gulf crisis, the wars in Afghanistan and Iraq, international terrorism and attempts to resolve conflict",
    development: "the consequences of the 2003 invasion of Iraq for regional stability",
    interpretationA: "One interpretation argues that intervention was intended to remove a threat and create conditions for a more stable political order. It emphasises international security and the stated aims of coalition governments.",
    interpretationB: "A contrasting interpretation stresses the consequences of intervention, including weakened institutions, civilian insecurity and regional instability. It argues that military success did not guarantee a durable political settlement.",
    sourceA: "An original practice reconstruction of a government statement presents intervention as a response to serious security concerns and promises a transition to representative government.",
    sourceB: "An original practice reconstruction of a humanitarian briefing describes the disruption of public services, population displacement and the difficulty of rebuilding institutions after conflict."
  }
];

const thematicOptions: Option[] = [
  {
    code: "AA", name: "Britain: Health and the people, c1000 to the present day",
    focus: "medieval care, the Renaissance, the Industrial Revolution, public health reform and modern medicine",
    development: "the changing role of government in improving public health",
    interpretationA: "One interpretation presents improvements in health as the result of scientific discovery and the work of pioneering individuals. It stresses changing medical knowledge, new treatments and advances in technology.",
    interpretationB: "A contrasting interpretation places greater weight on living conditions, public pressure and government action. It argues that sanitation, housing, clean water and public policy were essential to improving health across society.",
    sourceA: "An original practice reconstruction of a nineteenth-century public health report describes overcrowded housing and contaminated water as major causes of preventable disease.",
    sourceB: "An original practice reconstruction of a medical lecture summary describes the importance of experimentation, clinical observation and the development of new treatments."
  },
  {
    code: "AB", name: "Britain: Power and the people, c1170 to the present day",
    focus: "the development of royal power, challenges to authority, parliamentary change, reform movements and the extension of rights",
    development: "the changing relationship between protest movements and political reform",
    interpretationA: "One interpretation argues that political rights in Britain expanded gradually through constitutional change and negotiation. It emphasises parliamentary reform and the growing acceptance of representative government.",
    interpretationB: "A contrasting interpretation stresses popular pressure and protest. It argues that many changes occurred because ordinary people organised, petitioned, campaigned and sometimes confronted the authorities.",
    sourceA: "An original practice reconstruction of a reform petition demands wider representation and argues that political authority should be accountable to those affected by its decisions.",
    sourceB: "An original practice reconstruction of a government response warns that rapid change could threaten public order and argues for cautious reform."
  },
  {
    code: "AC", name: "Britain: Migration, empires and the people, c790 to the present day",
    focus: "migration to and from Britain, the growth and decline of empire, trade, slavery and post-war migration",
    development: "the changing impact of empire and migration on British society",
    interpretationA: "One interpretation stresses the economic and cultural influence of migration and empire. It argues that movement of people, goods and ideas helped shape British society and global connections.",
    interpretationB: "A contrasting interpretation focuses on inequality and coercion. It argues that imperial expansion and migration were often shaped by unequal power, exploitation, discrimination and contested ideas of belonging.",
    sourceA: "An original practice reconstruction of a port authority report describes the movement of people and goods as central to Britain's commercial connections and urban growth.",
    sourceB: "An original practice reconstruction of a campaigner's account describes exclusion, unequal treatment and the struggle of migrant communities to secure rights and recognition."
  }
];

const britishOptions: Option[] = [
  {
    code: "BA", name: "Norman England, c1066–c1100",
    focus: "the conquest, control, Norman government, everyday life and the Church",
    development: "the ways castles and royal power helped William I establish control",
    site2027: "The Battle of Hastings",
    site2028: "The White Tower",
    interpretationA: "One interpretation presents the Norman Conquest as a decisive break that transformed government, landholding and the relationship between the Crown and the Church.",
    interpretationB: "A contrasting interpretation stresses continuity. It argues that many local practices and aspects of everyday life remained recognisable, even as a new ruling elite took control.",
    sourceA: "An original practice reconstruction of a landholder's account describes new lords, castle building and changes in obligations after the conquest.",
    sourceB: "An original practice reconstruction of a monastic account describes the continued use of local customs alongside changes in church leadership and royal authority."
  },
  {
    code: "BB", name: "Medieval England: the reign of Edward I, 1272–1307",
    focus: "royal government, relations with Parliament, society, law and campaigns in Wales and Scotland",
    development: "Edward I's campaigns and their consequences for Wales and Scotland",
    site2027: "The Battle of Stirling Bridge",
    site2028: "Acton Burnell Castle",
    interpretationA: "One interpretation presents Edward I as an effective ruler who strengthened royal government, developed law and extended the authority of the Crown.",
    interpretationB: "A contrasting interpretation stresses the costs of Edward's ambitions. It argues that taxation, military campaigns and coercive policies created opposition and imposed heavy burdens on communities.",
    sourceA: "An original practice reconstruction of a royal administrative record describes taxation and military organisation as necessary to maintain royal authority.",
    sourceB: "An original practice reconstruction of a local petition complains about the demands placed on communities to fund royal campaigns."
  },
  {
    code: "BC", name: "Elizabethan England, c1568–1603",
    focus: "Elizabeth's court and Parliament, life in Elizabethan England, poverty, religion and conflict abroad",
    development: "the threats posed by religious conflict and foreign policy",
    site2027: "The Spanish Armada",
    site2028: "Kenilworth Castle",
    interpretationA: "One interpretation presents Elizabeth's reign as a period of national confidence, cultural achievement and growing international influence.",
    interpretationB: "A contrasting interpretation stresses the pressures of the reign, including religious division, poverty, political uncertainty and the threat of foreign invasion.",
    sourceA: "An original practice reconstruction of a court observer's account celebrates royal ceremony, patronage and the display of wealth as signs of political stability.",
    sourceB: "An original practice reconstruction of a parish official's account describes poverty, religious suspicion and concern about the security of the realm."
  },
  {
    code: "BD", name: "Restoration England, 1660–1685",
    focus: "the restored monarchy, Parliament, religion, society, trade and conflict",
    development: "the relationship between Charles II's authority, Parliament and religious divisions",
    site2027: "The Dutch Raid on the Medway, June 1667",
    site2028: "St Paul's Cathedral",
    interpretationA: "One interpretation presents the Restoration as a period of renewed cultural life and political stability after years of conflict and republican government.",
    interpretationB: "A contrasting interpretation stresses continuing instability, religious division, financial pressures and the limits of royal authority.",
    sourceA: "An original practice reconstruction of a London merchant's account describes renewed trade, theatre and commercial activity after the return of the monarchy.",
    sourceB: "An original practice reconstruction of a parliamentary observer's account describes disputes over religion, taxation and the conduct of royal government."
  }
];

function question(
  id: string,
  title: string,
  topic: string,
  marks: number,
  prompt: string,
  guidance: string,
  spagMarks?: number,
): OriginalMockQuestion {
  return {
    id, title, topic, marks, prompt, guidance, type: "long",
    ...(spagMarks ? { spagMarks } : {}),
  };
}

function sourcePack(section: string, option: Option) {
  return [
    {
      title: `${section} · ${option.code} · Original practice interpretation A`,
      text: `${option.interpretationA} This is an independently written practice interpretation, not a quotation from a historical source or published historian.`,
    },
    {
      title: `${section} · ${option.code} · Original practice interpretation B`,
      text: `${option.interpretationB} This is an independently written practice interpretation, not a quotation from a historical source or published historian.`,
    },
    {
      title: `${section} · ${option.code} · Original practice source A`,
      text: `${option.sourceA} This is a constructed practice source for skills practice, not an authentic contemporary document.`,
    },
    {
      title: `${section} · ${option.code} · Original practice source B`,
      text: `${option.sourceB} This is a constructed practice source for skills practice, not an authentic contemporary document.`,
    },
  ];
}

function buildPeriodQuestions(option: Option): OriginalMockQuestion[] {
  const id = `aqa-history-8145-p1-period-${option.code.toLowerCase()}`;
  const topic = option.name;
  return [
    question(`${id}-q1`, `${option.code} · 1. How do interpretations differ?`, topic, 4,
      `Study the two interpretations in the practice resource booklet. What is the main difference between the interpretations of ${option.focus}?`,
      "Award for a clear, accurate difference between the interpretations, supported by precise reference to both. Do not simply paraphrase one interpretation."),
    question(`${id}-q2`, `${option.code} · 2. Why do interpretations differ?`, topic, 4,
      `Explain one reason why the two interpretations of ${option.focus} differ.`,
      "Explain a relevant difference in emphasis, purpose, perspective or selection of evidence. Support the explanation with contextual knowledge and the content of both interpretations."),
    question(`${id}-q3`, `${option.code} · 3. How convincing are interpretations?`, topic, 8,
      `Which interpretation of ${option.focus} is more convincing? Explain your answer using both interpretations and your own knowledge.`,
      "Evaluate both interpretations, test their claims against accurate contextual knowledge, identify support and limitations, and reach a reasoned judgement. Reward explanation rather than unsupported assertion."),
    question(`${id}-q4`, `${option.code} · 4. Describe two key features`, topic, 4,
      `Describe two key features of ${option.focus}.`,
      "Award up to two marks for each accurate, relevant feature with a clear description. Precise knowledge is required; avoid generalised statements."),
    question(`${id}-q5`, `${option.code} · 5. Explain change`, topic, 8,
      `In what ways was a group or aspect of society affected by ${option.development}? Explain your answer.`,
      "Explain two developed ways, using accurate supporting knowledge and clear links between the development and its effects. Credit explanation of different experiences where relevant."),
    question(`${id}-q6`, `${option.code} · 6. Extended historical judgement`, topic, 12,
      `\u2018${option.development} was the most important influence on the period.\u2019 How far do you agree? Explain your answer.`,
      "Indicative levels: 10–12 sustained, accurate analysis of more than one factor with a clear, substantiated judgement; 7–9 developed explanation and a supported conclusion; 4–6 relevant explanation with some analysis; 1–3 limited relevant knowledge. Accept other valid factors and interpretations."),
  ];
}

function buildWorldQuestions(option: Option): OriginalMockQuestion[] {
  const id = `aqa-history-8145-p1-world-${option.code.toLowerCase()}`;
  const topic = option.name;
  return [
    question(`${id}-q1`, `${option.code} · 1. Source analysis`, topic, 4,
      `Study Source A. What can you learn from this source about ${option.focus}? Use the source and your own knowledge.`,
      "Make a valid inference from the source, support it with a precise detail and add relevant contextual knowledge. Credit two developed inferences where appropriate."),
    question(`${id}-q2`, `${option.code} · 2. Source usefulness`, topic, 12,
      `How useful are Sources A and B for an enquiry into ${option.focus}? Explain your answer using the sources and your own knowledge.`,
      "Evaluate content, provenance, purpose and historical context for both sources. Explain what each can and cannot reveal, use accurate own knowledge, and reach a balanced judgement. Do not assume a source is useful or useless solely because of its origin."),
    question(`${id}-q3`, `${option.code} · 3. Narrative account`, topic, 8,
      `Write an account of how ${option.development} developed and explain the key causes and consequences.`,
      "Provide a coherent chronological account with accurate events and developed links of cause and/or consequence. Reward sequencing and explanation, not a disconnected list."),
    question(`${id}-q4`, `${option.code} · 4. Extended historical judgement`, topic, 20,
      `\u2018${option.development} was the main reason why conflict developed or proved difficult to resolve.\u2019 How far do you agree?`,
      "Indicative levels: 16–20 sustained, well-supported analysis, balanced evaluation and a clear judgement; 12–15 developed explanation of several factors; 7–11 relevant knowledge and some analysis; 1–6 limited relevant points. Award up to 4 SPaG marks for accurate spelling, punctuation, grammar and specialist terminology. Accept alternative substantiated judgements.", 4),
  ];
}

function buildThematicQuestions(option: Option): OriginalMockQuestion[] {
  const id = `aqa-history-8145-p2-theme-${option.code.toLowerCase()}`;
  const topic = option.name;
  return [
    question(`${id}-q1`, `${option.code} · 1. Source utility`, topic, 8,
      `Study Source A. How useful is this source for an enquiry into ${option.focus}? Explain your answer using the source and your own knowledge.`,
      "Evaluate content, provenance, purpose and context. Use specific source details and accurate own knowledge to explain both value and limitations."),
    question(`${id}-q2`, `${option.code} · 2. Significance`, topic, 8,
      `Explain the significance of ${option.development} in the history of Britain.`,
      "Explain why the development mattered at the time and/or over the longer term. Support the explanation with accurate knowledge and clear reasoning."),
    question(`${id}-q3`, `${option.code} · 3. Similarity and difference`, topic, 8,
      `Explain two ways in which the impact of ${option.focus} was similar to and/or different from another period in the study.`,
      "Make two clear comparative points, supported by accurate examples from relevant periods. Explain the nature and significance of each similarity or difference."),
    question(`${id}-q4`, `${option.code} · 4. Extended thematic judgement`, topic, 20,
      `\u2018${option.development} was the most important factor in shaping change in Britain.\u2019 How far do you agree?`,
      "Indicative levels: 16–20 sustained analysis across relevant periods, balanced evaluation and a substantiated judgement; 12–15 developed explanation and supported conclusion; 7–11 relevant knowledge with some analysis; 1–6 limited relevant points. Award up to 4 SPaG marks for accurate spelling, punctuation, grammar and specialist terminology.", 4),
  ];
}

function buildBritishQuestions(option: Option): OriginalMockQuestion[] {
  const id = `aqa-history-8145-p2-british-${option.code.toLowerCase()}`;
  const topic = option.name;
  const site = `For the historic-environment part, use the site specified for the exam year: 2027 – ${option.site2027}; 2028 – ${option.site2028}. The practice material is not a substitute for the current AQA site resource pack.`;
  return [
    question(`${id}-q1`, `${option.code} · 1. Interpretation analysis`, topic, 8,
      `How convincing is Interpretation A about ${option.focus}? Explain your answer using the interpretation and your own knowledge.`,
      "Evaluate the interpretation's claims using accurate contextual knowledge. Explain what is convincing and identify limitations or omitted factors. Reach a substantiated judgement."),
    question(`${id}-q2`, `${option.code} · 2. Explain historical change`, topic, 8,
      `Explain the importance of ${option.development} to the development of ${option.name}.`,
      "Explain relevant causes, consequences, change or continuity with precise supporting knowledge. Develop linked reasoning rather than listing facts."),
    question(`${id}-q3`, `${option.code} · 3. Narrative account`, topic, 8,
      `Write an account of the events and developments that shaped ${option.focus}.`,
      "Provide an accurate, coherent and appropriately sequenced account. Explain links of cause, consequence, change and/or continuity."),
    question(`${id}-q4`, `${option.code} · 4. Historic environment extended response`, topic, 16,
      `Using the specified historic environment, explain how the site reflects and was affected by wider events and developments in ${option.name}. ${site}`,
      "Use accurate site-specific knowledge of location, function, structure, design and people connected with the site. Explain links to wider political, military, social, economic or religious developments and reach a substantiated judgement. This is a 16-mark response; no SPaG marks are added separately."),
  ];
}

const periodSets = periodOptions.map(option => buildPeriodQuestions(option));
const worldSets = worldOptions.map(option => buildWorldQuestions(option));
const thematicSets = thematicOptions.map(option => buildThematicQuestions(option));
const britishSets = britishOptions.map(option => buildBritishQuestions(option));

function flatten<T>(sets: T[][]): T[] {
  return sets.flat();
}

const paper1Questions = flatten([...periodSets, ...worldSets]);
const paper2Questions = flatten([...thematicSets, ...britishSets]);

const paper1: OriginalMockBlueprint = {
  id: "aqa-gcse-history-8145-paper-1",
  title: "History · Paper 1: Understanding the modern world",
  qualification: "GCSE",
  board: "AQA",
  subject: "History",
  specificationCode: "8145/1",
  specificationReferenceUrl: REF,
  paperNumber: 1,
  tier: "Not applicable",
  durationMinutes: 120,
  maximumMarks: 84,
  calculatorAllowed: false,
  topics: [
    ...periodOptions.map(option => option.name),
    ...worldOptions.map(option => option.name),
    "Historical interpretations", "Contemporary sources", "Causation and consequence", "Change and continuity",
  ],
  questionTypes: [
    "Written examination · 2 hours · 84 marks",
    "Section A · choose one period study: six compulsory questions (40 marks)",
    "Section B · choose one wider-world depth study: four compulsory questions (44 marks)",
    "Includes interpretation analysis, source evaluation, narrative account and extended judgement",
    "Question bundles preserve the complete tariff for each declared option",
  ],
  optionalQuestionGroups: [
    {
      id: "aqa-history-8145-p1-period-choice",
      title: "Section A · Select the period study declared for your course",
      requiredCount: 6,
      questionIds: periodSets.flat().map(item => item.id),
      questionSets: periodSets.map(set => set.map(item => item.id)),
    },
    {
      id: "aqa-history-8145-p1-world-choice",
      title: "Section B · Select the wider-world depth study declared for your course",
      requiredCount: 4,
      questionIds: worldSets.flat().map(item => item.id),
      questionSets: worldSets.map(set => set.map(item => item.id)),
    },
  ],
  sourceMaterial: [
    ...periodOptions.flatMap(option => sourcePack("Paper 1 · Period study", option)),
    ...worldOptions.flatMap(option => sourcePack("Paper 1 · Wider-world depth study", option)),
  ],
  questions: paper1Questions,
};

const paper2: OriginalMockBlueprint = {
  id: "aqa-gcse-history-8145-paper-2",
  title: "History · Paper 2: Shaping the nation",
  qualification: "GCSE",
  board: "AQA",
  subject: "History",
  specificationCode: "8145/2",
  specificationReferenceUrl: REF,
  paperNumber: 2,
  tier: "Not applicable",
  durationMinutes: 120,
  maximumMarks: 84,
  calculatorAllowed: false,
  topics: [
    ...thematicOptions.map(option => option.name),
    ...britishOptions.map(option => option.name),
    "Historical sources", "Historical interpretations", "Similarity and difference", "Significance", "Historic environment",
  ],
  questionTypes: [
    "Written examination · 2 hours · 84 marks",
    "Section A · choose one thematic study: four compulsory questions (44 marks)",
    "Section B · choose one British depth study: four compulsory questions (40 marks)",
    "Includes source utility, significance, comparison, interpretation analysis and historic-environment judgement",
    "Historic-environment prompts identify the AQA site for 2027 and 2028; check the exam-year resource pack",
  ],
  optionalQuestionGroups: [
    {
      id: "aqa-history-8145-p2-thematic-choice",
      title: "Section A · Select the thematic study declared for your course",
      requiredCount: 4,
      questionIds: thematicSets.flat().map(item => item.id),
      questionSets: thematicSets.map(set => set.map(item => item.id)),
    },
    {
      id: "aqa-history-8145-p2-british-choice",
      title: "Section B · Select the British depth study declared for your course",
      requiredCount: 4,
      questionIds: britishSets.flat().map(item => item.id),
      questionSets: britishSets.map(set => set.map(item => item.id)),
    },
  ],
  sourceMaterial: [
    ...thematicOptions.flatMap(option => sourcePack("Paper 2 · Thematic study", option)),
    ...britishOptions.flatMap(option => sourcePack("Paper 2 · British depth study", option)),
  ],
  questions: paper2Questions,
};

export const AQA_GCSE_HISTORY_8145_MOCKS: OriginalMockBlueprint[] = [paper1, paper2];
