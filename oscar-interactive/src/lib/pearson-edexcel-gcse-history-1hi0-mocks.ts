import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const SPEC = "1HI0";
const REF = "https://qualifications.pearson.com/en/qualifications/edexcel-gcses/history-2016.html";

type HistoryOption = {
  code: string;
  name: string;
  focus: string;
  development: string;
  eventA: string;
  eventB: string;
  sourceA: string;
  sourceB: string;
  interpretationA?: string;
  interpretationB?: string;
};

const thematicOptions: HistoryOption[] = [
  {
    code:"10", name:"Crime and punishment in Britain, c1000–present · Whitechapel, c1870–c1900",
    focus:"crime, policing and punishment from medieval England to modern Britain",
    development:"the influence of changing attitudes and technology on the development of policing",
    eventA:"the creation of the Metropolitan Police in 1829 and the development of CID",
    eventB:"the changing treatment of crime and punishment in the twentieth century",
    sourceA:"A constructed extract from a fictional Whitechapel newspaper report describes overcrowded lodging houses, poor street lighting and public concern about violent crime. It notes that police officers struggled to gather reliable witness evidence in narrow courts and alleys.",
    sourceB:"A constructed extract from a fictional police inspector's report describes the use of beat patrols, local informants, sketches, photographs and interviews. It notes that cooperation between different police forces could be difficult."
  },
  {
    code:"11", name:"Medicine in Britain, c1250–present · The British sector of the Western Front, 1914–18",
    focus:"medical knowledge, treatment and public health from medieval Britain to the present",
    development:"the role of science and technology in improving the treatment of illness and injury",
    eventA:"the development of antiseptic and aseptic surgery in the nineteenth century",
    eventB:"the treatment of wounds and infection on the Western Front during the First World War",
    sourceA:"A constructed extract from a fictional wartime medical report describes the effects of shell fragments, infection and delays in evacuation. It notes the use of casualty clearing stations and specialist treatment close to the front.",
    sourceB:"A constructed extract from a fictional surgeon's notes describes improvements in blood transfusion, X-ray location of fragments and reconstructive surgery. It also notes that treatment remained limited by the scale of casualties."
  },
  {
    code:"12", name:"Warfare and British society, c1250–present · London and the Second World War, 1939–45",
    focus:"the changing nature of warfare and its effects on British society",
    development:"the impact of technology and government organisation on civilians during wartime",
    eventA:"the introduction of long-range artillery and the changing experience of warfare",
    eventB:"the Blitz and the organisation of civil defence in London, 1940–41",
    sourceA:"A constructed extract from a fictional London civil-defence report describes air-raid shelters, blackout enforcement, fire watching and the work of rescue services after bombing raids.",
    sourceB:"A constructed extract from a fictional resident's diary describes disrupted transport, damaged housing, evacuation and the contribution of volunteers to local recovery."
  },
  {
    code:"13", name:"Migrants in Britain, c800–present · Notting Hill, c1948–c1970",
    focus:"migration, settlement, identity and the changing experiences of migrant communities in Britain",
    development:"the influence of migration on British society and the experiences of migrant communities",
    eventA:"post-war migration from the Caribbean and the arrival of the Empire Windrush generation",
    eventB:"the development of community organisations and responses to racial discrimination in Notting Hill",
    sourceA:"A constructed extract from a fictional local authority report describes housing shortages, overcrowding and competition for rented rooms in post-war Notting Hill.",
    sourceB:"A constructed extract from a fictional community newspaper describes cultural organisations, local businesses and campaigns against discrimination."
  }
];

const periodOptions: HistoryOption[] = [
  {
    code:"P1", name:"Spain and the ‘New World’, c1490–c1555",
    focus:"Spanish exploration, conquest and the establishment of colonial rule in the Americas",
    development:"the consequences of Spanish conquest for Indigenous peoples and the Spanish Empire",
    eventA:"Columbus's first voyage and the establishment of Spanish settlements in the Caribbean",
    eventB:"the conquest of the Aztec and Inca empires",
    sourceA:"A constructed practice account from a Spanish royal official describes the search for wealth, the use of military force and the creation of colonial settlements.",
    sourceB:"A constructed practice account from an Indigenous community perspective describes the disruption caused by conquest, disease, forced labour and the loss of political independence."
  },
  {
    code:"P2", name:"British America, 1713–83: empire and revolution",
    focus:"the growth of British colonies in North America, imperial government and the American Revolution",
    development:"the causes and consequences of colonial resistance to British rule",
    eventA:"the impact of the Seven Years' War and new imperial taxation",
    eventB:"the Declaration of Independence and the development of the War of Independence",
    sourceA:"A constructed practice extract from a colonial merchant's letter objects to new duties and argues that colonial assemblies should have a greater say in taxation.",
    sourceB:"A constructed practice extract from a British official's memorandum argues that the colonies should contribute to the cost of imperial defence and obey parliamentary law."
  },
  {
    code:"P3", name:"The American West, c1835–c1895",
    focus:"westward migration, the development of the Plains and conflict over land and resources",
    development:"the destruction of the traditional ways of Indigenous peoples of the Plains",
    eventA:"the movement of settlers along the Oregon Trail and the impact of the Gold Rush",
    eventB:"the Battle of Little Bighorn and the Dawes Act",
    sourceA:"A constructed practice extract from a settler's diary describes the search for farmland and the difficulties of crossing the Plains.",
    sourceB:"A constructed practice extract from an Indigenous community account describes pressure on land, the restriction of movement and the impact of federal policy."
  },
  {
    code:"P4", name:"Superpower relations and the Cold War, 1941–91",
    focus:"the development of superpower rivalry from wartime alliance to the end of the Cold War",
    development:"the changing nature of relations between the USA and USSR during the Cold War",
    eventA:"the Berlin Blockade and Airlift, 1948–49",
    eventB:"the Cuban Missile Crisis and the development of détente",
    sourceA:"A constructed practice extract from a US policy briefing describes the Berlin Blockade as an attempt to pressure the Western powers and weaken their position in Germany.",
    sourceB:"A constructed practice extract from a Soviet diplomatic note describes Western policy as a threat to Soviet security and argues that the USSR needed influence in Eastern Europe."
  },
  {
    code:"P5", name:"Conflict in the Middle East, 1945–95",
    focus:"the creation of Israel, Arab-Israeli conflict and attempts to secure peace",
    development:"the causes and consequences of conflict between Israel and neighbouring Arab states",
    eventA:"the end of the British Mandate and the creation of Israel in 1948",
    eventB:"the Yom Kippur War and the development of peace negotiations",
    sourceA:"A constructed practice extract from a fictional diplomatic briefing describes competing national claims, the end of the Mandate and the security concerns of neighbouring states.",
    sourceB:"A constructed practice extract from a fictional humanitarian report describes displacement, civilian insecurity and the long-term consequences of repeated conflict."
  }
];

const britishOptions: HistoryOption[] = [
  {
    code:"B1", name:"Anglo-Saxon and Norman England, c1060–88",
    focus:"the Norman Conquest, the establishment of Norman control and changes in England",
    development:"William I's methods of securing control over England",
    eventA:"the Battle of Hastings and the succession crisis of 1066",
    eventB:"the Harrying of the North and the development of the feudal system",
    sourceA:"A constructed practice extract from a fictional landholder describes the arrival of a new lord, the building of a castle and changes in obligations after 1066.",
    sourceB:"A constructed practice extract from a fictional monastic account describes the effects of royal punishment and disruption on communities in northern England."
  },
  {
    code:"B2", name:"The reigns of King Richard I and King John, 1189–1216",
    focus:"royal government, overseas campaigns, finance and opposition to King John",
    development:"the causes of opposition to King John and the significance of Magna Carta",
    eventA:"Richard I's absence from England and the challenges faced by royal government",
    eventB:"King John's disputes with the Church, the barons' rebellion and Magna Carta",
    sourceA:"A constructed practice extract from a fictional royal official describes the demands of overseas warfare and the need to raise revenue.",
    sourceB:"A constructed practice extract from a fictional baronial statement criticises royal taxation, arbitrary justice and the king's treatment of his tenants-in-chief."
  },
  {
    code:"B3", name:"Henry VIII and his ministers, 1509–40",
    focus:"Henry VIII's government, foreign policy, the break with Rome and religious change",
    development:"the role of Thomas Cromwell in the break with Rome and the royal supremacy",
    eventA:"Wolsey's foreign policy and the development of royal government",
    eventB:"the Reformation Parliament, the Dissolution of the Monasteries and the Pilgrimage of Grace",
    sourceA:"A constructed practice extract from a fictional court observer describes the influence of royal ministers and the importance of patronage.",
    sourceB:"A constructed practice extract from a fictional northern landholder describes concern about religious change and the loss of monastic support."
  },
  {
    code:"B4", name:"Early Elizabethan England, 1558–88",
    focus:"Elizabeth's government, religious settlement, society and foreign threats",
    development:"the reasons for and consequences of threats to Elizabeth's authority",
    eventA:"the Religious Settlement and the challenge posed by Catholic opposition",
    eventB:"the Spanish Armada and the development of English naval power",
    sourceA:"A constructed practice extract from a fictional royal adviser describes the need to balance religious change with political stability.",
    sourceB:"A constructed practice extract from a fictional coastal official describes preparations against invasion and the importance of local militia and naval organisation."
  }
];

const modernOptions: HistoryOption[] = [
  {
    code:"30", name:"Russia and the Soviet Union, 1917–41",
    focus:"the Bolshevik Revolution, Lenin's rule, Stalin's rise and the transformation of Soviet society",
    development:"the effects of Stalin's economic and political policies on Soviet people",
    eventA:"the Bolshevik seizure of power and the establishment of communist government",
    eventB:"collectivisation, the Five-Year Plans and the Great Terror",
    sourceA:"A constructed practice extract from a fictional Soviet industrial report celebrates increased production while noting demanding targets and labour discipline.",
    sourceB:"A constructed practice extract from a fictional rural family account describes the loss of land and livestock during collectivisation.",
    interpretationA:"One interpretation argues that Stalin's policies transformed the Soviet Union into an industrial power and strengthened the state in a dangerous international environment.",
    interpretationB:"A contrasting interpretation argues that industrial growth was achieved through coercion, famine, political terror and the destruction of individual freedoms."
  },
  {
    code:"31", name:"Weimar and Nazi Germany, 1918–39",
    focus:"the establishment and collapse of the Weimar Republic and the creation of Nazi dictatorship",
    development:"the reasons for the Nazi rise to power and the consolidation of dictatorship",
    eventA:"the impact of the Depression and the growth of Nazi electoral support",
    eventB:"the Reichstag Fire, Enabling Act and removal of political opposition",
    sourceA:"A constructed practice extract from a fictional Weimar newspaper describes unemployment, coalition instability and public anxiety during the Depression.",
    sourceB:"A constructed practice extract from a fictional Nazi-era official notice describes the removal of political opponents and the expansion of state control.",
    interpretationA:"One interpretation argues that the weaknesses of the Weimar political system made the Republic vulnerable to collapse and enabled extremist movements to gain support.",
    interpretationB:"A contrasting interpretation argues that the Republic was not doomed and that the Depression, conservative elite decisions and Nazi political strategy were decisive."
  },
  {
    code:"32", name:"Mao’s China, 1945–76",
    focus:"the Chinese Civil War, the establishment of communist rule and Mao's social and economic campaigns",
    development:"the consequences of Mao's Great Leap Forward and Cultural Revolution",
    eventA:"the victory of the Chinese Communist Party and the creation of the People's Republic",
    eventB:"the Great Leap Forward and the Cultural Revolution",
    sourceA:"A constructed practice extract from a fictional local production report describes communal labour, ambitious targets and the drive to increase industrial output.",
    sourceB:"A constructed practice extract from a fictional family account describes disruption to education, work and family life during political campaigns.",
    interpretationA:"One interpretation argues that Mao's rule unified China, expanded state capacity and attempted to transform a deeply unequal society.",
    interpretationB:"A contrasting interpretation stresses the human cost of radical campaigns, including famine, persecution, political violence and long-term disruption."
  },
  {
    code:"33", name:"The USA, 1954–75: conflict at home and abroad",
    focus:"the civil rights movement, social protest and US involvement in the Vietnam War",
    development:"the impact of protest and government policy on American society",
    eventA:"the Montgomery Bus Boycott and the development of non-violent civil rights campaigns",
    eventB:"the escalation of US involvement in Vietnam and the growth of anti-war protest",
    sourceA:"A constructed practice extract from a fictional civil rights organiser describes the use of boycotts, legal challenges and mass demonstrations to challenge segregation.",
    sourceB:"A constructed practice extract from a fictional newspaper report describes opposition to the Vietnam War and disagreement about the government's conduct of foreign policy.",
    interpretationA:"One interpretation argues that federal action and the civil rights movement brought major legal and political changes to American society.",
    interpretationB:"A contrasting interpretation argues that racial inequality persisted and that protest movements exposed deep divisions that government policy did not resolve."
  }
];

function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spagMarks?:number):OriginalMockQuestion {
  return {id,title,topic,type:"long",marks,prompt,guidance,...(spagMarks?{spagMarks}:{})};
}
function pack(section:string,option:HistoryOption) {
  return [
    {title:`${section} · ${option.code} · Practice source A`,text:`${option.sourceA} This is a constructed practice source, not an authentic historical document.`},
    {title:`${section} · ${option.code} · Practice source B`,text:`${option.sourceB} This is a constructed practice source, not an authentic historical document.`},
    ...(option.interpretationA?[{title:`${section} · ${option.code} · Practice interpretation A`,text:`${option.interpretationA} This is an original practice interpretation, not a quotation from a published historian.`}]:[]),
    ...(option.interpretationB?[{title:`${section} · ${option.code} · Practice interpretation B`,text:`${option.interpretationB} This is an original practice interpretation, not a quotation from a published historian.`}]:[]),
  ];
}

function buildPaper1Route(option:HistoryOption,essayChoice:"a"|"b"):OriginalMockQuestion[] {
  const id=\`pearson-history-1hi0-p1-\${option.code.toLowerCase()}-route-\${essayChoice}\`;
  const topic=option.name;
  return [
    q(\`\${id}-q1a\`,\`\${option.code} · Q1(a) Historic environment\`,topic,2,\`Describe one feature of \${option.focus}.\`,"Award one mark for an accurate feature and one for a relevant detail. Accept precise site-specific knowledge."),
    q(\`\${id}-q1b\`,\`\${option.code} · Q1(b) Historic environment\`,topic,2,\`Describe a second feature of \${option.focus}.\`,"Award one mark for an accurate feature and one for a relevant detail. Do not credit repetition of the first answer."),
    q(\`\${id}-q2a\`,\`\${option.code} · Q2(a) Source usefulness\`,topic,8,\`How useful are Sources A and B for an enquiry into \${option.focus}? Explain your answer using the sources and your own knowledge.\`,"Evaluate both sources using precise content, provenance, purpose and historical context. Explain what each source can and cannot reveal for this particular enquiry. Support judgements with own knowledge."),
    q(\`\${id}-q2b\`,\`\${option.code} · Q2(b) Follow-up enquiry\`,topic,4,\`What other source could you use to find out more about \${option.focus}, and what would this source help you to discover?\`,"Identify a relevant, specific source and explain what information it could provide. Credit local/national records, maps, photographs, newspapers, official reports, personal accounts or other appropriate evidence."),
    q(\`\${id}-q3\`,\`\${option.code} · Q3 Similarity or difference over time\`,topic,4,\`Explain one way in which \${option.eventA} was similar to or different from \${option.eventB}.\`,"Make a direct comparison and support it with accurate knowledge from both periods/events. Explain the nature of the similarity or difference."),
    q(\`\${id}-q4\`,\`\${option.code} · Q4 Process of change\`,topic,12,\`Explain why \${option.development} changed over time. You may use the following in your answer: government policy; science, technology or social attitudes.\`,"Explain the process of change through developed causal links. Use accurate evidence across the relevant periods and consider how factors interacted. Do not simply describe developments in chronological order."),
    ...(essayChoice==="a"?[
      q(\`\${id}-q5\`,\`\${option.code} · Q5 Extended judgement\`,topic,20,\`\u2018\${option.eventA} was the most important turning point in \${option.focus}.\u2019 How far do you agree?\`,"Indicative levels: 16–20 sustained analysis of turning points and continuity, accurate evidence across the full period and a substantiated judgement; 11–15 developed explanation and supported conclusion; 6–10 relevant knowledge with some analysis; 1–5 limited relevant points. Up to 4 marks for SPaG and specialist terminology.",4),
    ]:[
      q(\`\${id}-q6\`,\`\${option.code} · Q6 Alternative extended judgement\`,topic,20,\`\u2018\${option.development} was mainly caused by changes in government policy.\u2019 How far do you agree?\`,"Evaluate government policy against other relevant factors such as attitudes, individuals, institutions, science, technology, war, economic conditions or social organisation. Cover the relevant time span, use precise examples and reach a supported judgement. Up to 4 marks for SPaG and specialist terminology.",4),
    ]),
  ];
}

function buildPeriodRoute(option:HistoryOption,combo:"ab"|"ac"|"bc"):OriginalMockQuestion[] {
  const id=\`pearson-history-1hi0-p2-\${option.code.toLowerCase()}-route-\${combo}\`;
  const topic=option.name;
  const significanceParts = {
    a:q(\`\${id}-q3a\`,\`\${option.code} · Booklet P Q3(a) Significance\`,topic,6,\`Explain the importance of \${option.eventA} for the development of \${option.focus}.\`,"Explain the difference it made to the situation and subsequent developments. Support with accurate knowledge."),
    b:q(\`\${id}-q3b\`,\`\${option.code} · Booklet P Q3(b) Significance\`,topic,6,\`Explain the importance of \${option.eventB} for the development of \${option.focus}.\`,"Explain the significance and consequences of the event, with specific contextual evidence."),
    c:q(\`\${id}-q3c\`,\`\${option.code} · Booklet P Q3(c) Significance\`,topic,6,\`Explain the importance of a different individual or development that changed \${option.focus}.\`,"Identify a relevant individual/development, explain the difference it made and support the explanation with accurate knowledge."),
  };
  return [
    q(\`\${id}-q1a\`,\`\${option.code} · Booklet P Q1(a)\`,topic,4,\`Explain one consequence of \${option.eventA}.\`,"Explain one accurate consequence with a developed link between the event and its effect. Award for specific contextual knowledge."),
    q(\`\${id}-q1b\`,\`\${option.code} · Booklet P Q1(b)\`,topic,4,\`Explain one consequence of \${option.eventB}.\`,"Explain one accurate consequence with a developed link between the event and its effect. Do not repeat the consequence used in Q1(a)."),
    q(\`\${id}-q2\`,\`\${option.code} · Booklet P Q2 Analytical narrative\`,topic,12,\`Write an analytical narrative account of \${option.development}.\`,"Create a logical, chronological account with linked explanation of why events unfolded as they did. Include accurate events, connections and consequences; avoid a disconnected list."),
    ...combo.split("").map(key=>significanceParts[key as keyof typeof significanceParts]),
  ];
}

function buildBritishRoute(option:HistoryOption,essayChoice:"a"|"b"):OriginalMockQuestion[] {
  const id=\`pearson-history-1hi0-p2-\${option.code.toLowerCase()}-route-\${essayChoice}\`;
  const topic=option.name;
  return [
    q(\`\${id}-q1a\`,\`\${option.code} · Booklet B Q1(a)\`,topic,2,\`Describe one feature of \${option.focus}.\`,"Award one mark for a valid feature and one for a precise supporting detail."),
    q(\`\${id}-q1b\`,\`\${option.code} · Booklet B Q1(b)\`,topic,2,\`Describe a different feature of \${option.focus}.\`,"Award one mark for a valid feature and one for a precise supporting detail. Do not repeat Q1(a)."),
    q(\`\${id}-q2\`,\`\${option.code} · Booklet B Q2 Causation\`,topic,12,\`Explain why \${option.development}.\`,"Explain at least two relevant reasons or a developed chain of causation, supported by precise knowledge. Show how factors led to the outcome."),
    ...(essayChoice==="a"?[
      q(\`\${id}-q3\`,\`\${option.code} · Booklet B Q3 Judgement\`,topic,16,\`\u2018\${option.eventA} was more important than \${option.eventB}.\u2019 How far do you agree?\`,"Evaluate both developments and any other relevant factor. Use precise evidence, explain relative importance and reach a substantiated judgement."),
    ]:[
      q(\`\${id}-q4\`,\`\${option.code} · Booklet B Q4 Alternative judgement\`,topic,16,\`\u2018The main reason for change in \${option.focus} was the actions of the monarch.\u2019 How far do you agree?\`,"Evaluate royal action against other relevant political, military, religious, economic and social factors. Use accurate evidence and reach a substantiated judgement."),
    ]),
  ];
}

function buildModernRoute(option:HistoryOption,choice:"a"|"b"):OriginalMockQuestion[] {
  const id=\`pearson-history-1hi0-p3-\${option.code.toLowerCase()}-route-\${choice}\`;
  const topic=option.name;
  return [
    q(\`\${id}-q1\`,\`\${option.code} · Q1 Source inference\`,topic,4,\`What can you learn from Source A about \${option.focus}? Use the source and your own knowledge.\`,"Make a supported inference from a precise source detail and add accurate contextual knowledge. Credit two developed inferences."),
    ...(choice==="a"?[
      q(\`\${id}-q2a\`,\`\${option.code} · Q2(a) Explain why\`,topic,12,\`Explain why \${option.eventA} happened.\`,"Explain several relevant reasons with developed causal links and accurate supporting knowledge. Avoid a purely descriptive answer."),
    ]:[
      q(\`\${id}-q2b\`,\`\${option.code} · Q2(b) Explain why\`,topic,12,\`Explain why \${option.eventB} happened.\`,"Explain several relevant reasons with developed causal links and accurate supporting knowledge. Avoid a purely descriptive answer."),
    ]),
    q(\`\${id}-q3a\`,\`\${option.code} · Q3(a) Source utility\`,topic,8,\`How useful are Sources A and B for an enquiry into \${option.development}? Explain your answer using the sources and your own knowledge.\`,"Evaluate both contemporary sources in relation to the enquiry. Analyse content, provenance, purpose and context; explain strengths and limitations with precise evidence."),
    q(\`\${id}-q3b\`,\`\${option.code} · Q3(b) Difference between interpretations\`,topic,4,\`Study Interpretations 1 and 2. Explain one way in which the interpretations differ about \${option.focus}.\`,"Identify a clear difference in the views and support it with precise detail from both interpretations. Do not explain why they differ in this part."),
    q(\`\${id}-q3c\`,\`\${option.code} · Q3(c) Reasons for difference\`,topic,4,\`Suggest one reason why Interpretations 1 and 2 differ about \${option.focus}.\`,"Explain a reason grounded in the interpretations' selection, emphasis or treatment of evidence. Support the explanation with details from the interpretations and relevant source/contextual material."),
    q(\`\${id}-q3d\`,\`\${option.code} · Q3(d) Evaluate an interpretation\`,topic,20,\`How far do you agree with Interpretation 2 about \${option.development}? Use both interpretations and your knowledge of the historical context.\`,"Evaluate the claims in Interpretation 2, explicitly use Interpretation 1 as a contrasting or supporting view, and test both against precise contextual knowledge. Do not treat interpretations as sources or assess their reliability. Reach a substantiated judgement. Up to 4 marks for SPaG and specialist terminology.",4),
  ];
}

const paper1Routes = thematicOptions.flatMap(option => (["a","b"] as const).map(choice => buildPaper1Route(option,choice)));
const paper1Sets = paper1Routes.map(route => route.map(item=>item.id));
const paper1Questions = paper1Routes.flat();

const periodRoutes = periodOptions.flatMap(option => (["ab","ac","bc"] as const).map(combo => buildPeriodRoute(option,combo)));
const periodSets = periodRoutes.map(route => route.map(item=>item.id));

const britishRoutes = britishOptions.flatMap(option => (["a","b"] as const).map(choice => buildBritishRoute(option,choice)));
const britishSets = britishRoutes.map(route => route.map(item=>item.id));

const paper2Questions = [...periodRoutes.flat(),...britishRoutes.flat()];

const modernRoutes = modernOptions.flatMap(option => (["a","b"] as const).map(choice => buildModernRoute(option,choice)));
const modernSets = modernRoutes.map(route => route.map(item=>item.id));
const paper3Questions = modernRoutes.flat();

function optionalGroup(id:string,title:string,sets:string[][]) {
  return {id,title,requiredCount:sets[0]?.length??0,questionIds:[...new Set(sets.flat())],questionSets:sets};
}

const paper1:OriginalMockBlueprint={
  id:"pearson-edexcel-gcse-history-1hi0-paper-1",
  title:"History · Paper 1: Thematic study and historic environment",
  qualification:"GCSE",board:"Pearson Edexcel",subject:"History",specificationCode:"1HI0/10–13",specificationReferenceUrl:REF,
  paperNumber:1,tier:"Not applicable",durationMinutes:80,maximumMarks:52,calculatorAllowed:false,
  topics:thematicOptions.map(option=>option.name),
  questionTypes:["Written examination · 1 hour 20 minutes · 52 marks","Select one linked thematic study and historic environment option","Section A · historic environment: 16 marks (2 + 2 + 8 + 4)","Section B · thematic study: 36 marks (4 + 12 + 16 + 4 SPaG)","Current question numbering and timings from summer 2025 onwards"],
  optionalQuestionGroups:[optionalGroup("pearson-1hi0-p1-option-choice","Select one linked thematic study and historic environment option, then one judgement question",paper1Sets.flat())],
  sourceMaterial:thematicOptions.flatMap(option=>pack("Paper 1",option)),
  questions:paper1Questions,
};

const paper2:OriginalMockBlueprint={
  id:"pearson-edexcel-gcse-history-1hi0-paper-2",
  title:"History · Paper 2: Period study and British depth study",
  qualification:"GCSE",board:"Pearson Edexcel",subject:"History",specificationCode:"1HI0/2A–2W",specificationReferenceUrl:REF,
  paperNumber:2,tier:"Not applicable",durationMinutes:110,maximumMarks:64,calculatorAllowed:false,
  topics:[...periodOptions.map(option=>option.name),...britishOptions.map(option=>option.name)],
  questionTypes:["Written examination · 1 hour 50 minutes · 64 marks","Two separate question-and-answer booklets: P (period study) and B (British depth study)","Booklet P: 32 marks; two consequence questions, analytical narrative and two of three significance parts","Booklet B: 32 marks; two feature questions, causation and one of two judgement essays","Current question numbering and timings from summer 2025 onwards"],
  optionalQuestionGroups:[
    optionalGroup("pearson-1hi0-p2-period-choice","Booklet P · Select one period study and one of the three valid two-part significance combinations",periodSets.flat()),
    optionalGroup("pearson-1hi0-p2-british-choice","Booklet B · Select one British depth study and one judgement question",britishSets.flat()),
  ],
  sourceMaterial:[...periodOptions.flatMap(option=>pack("Paper 2 · Period study",option)),...britishOptions.flatMap(option=>pack("Paper 2 · British depth study",option))],
  questions:paper2Questions,
};

const paper3:OriginalMockBlueprint={
  id:"pearson-edexcel-gcse-history-1hi0-paper-3",
  title:"History · Paper 3: Modern depth study",
  qualification:"GCSE",board:"Pearson Edexcel",subject:"History",specificationCode:"1HI0/30–33",specificationReferenceUrl:REF,
  paperNumber:3,tier:"Not applicable",durationMinutes:90,maximumMarks:52,calculatorAllowed:false,
  topics:modernOptions.map(option=>option.name),
  questionTypes:["Written examination · 1 hour 30 minutes · 52 marks","Select one modern depth study option","Section A: 16 marks · source inference and one of two causation questions","Section B: 36 marks · four-part source and interpretations enquiry","Q3(d) includes 4 SPaG marks; current Q2 choice introduced for summer 2025 onwards"],
  optionalQuestionGroups:[optionalGroup("pearson-1hi0-p3-option-choice","Select one modern depth study and one of the two causation questions",modernSets.flat())],
  sourceMaterial:modernOptions.flatMap(option=>pack("Paper 3",option)),
  questions:paper3Questions,
};

export const PEARSON_EDEXCEL_GCSE_HISTORY_1HI0_MOCKS:OriginalMockBlueprint[]=[paper1,paper2,paper3];
