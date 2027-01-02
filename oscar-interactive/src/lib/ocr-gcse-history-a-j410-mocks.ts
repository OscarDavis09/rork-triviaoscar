import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const REF="https://www.ocr.org.uk/qualifications/gcse/history-a-explaining-the-modern-world-j410-from-2016/specification-at-a-glance/";

type HistoryOption={
  code:string;name:string;focus:string;eventA:string;eventB:string;development:string;sourceA:string;sourceB:string;
};

const depthOptions:HistoryOption[]=[
 {code:"01",name:"China 1950–1981: The people and the state",focus:"the establishment of communist rule, Mao's campaigns and the changing relationship between the Chinese state and its people",eventA:"the land reforms and the Korean War",eventB:"the Great Leap Forward and the Cultural Revolution",development:"the consequences of Mao's policies for ordinary people",sourceA:"A constructed practice extract from a fictional local production report describes communal labour, ambitious output targets and the pressure to meet state plans.",sourceB:"A constructed practice extract from a fictional family account describes changes to farming, education and daily life during political campaigns."},
 {code:"02",name:"Germany 1925–1955: The people and the state",focus:"the Weimar recovery, Nazi dictatorship, wartime Germany, occupation and the division of Germany",eventA:"the impact of the Depression and Nazi electoral growth",eventB:"the division of Germany and the development of the Federal Republic and GDR",development:"the changing relationship between German people and the state",sourceA:"A constructed practice extract from a fictional Weimar newspaper describes economic insecurity, political violence and concern about the future of democracy.",sourceB:"A constructed practice extract from a fictional post-war resident describes occupation, shortages and the emergence of different political systems in East and West Germany."},
 {code:"05",name:"South Africa 1960–1994: The people and the state",focus:"apartheid, resistance, state repression and the transition to majority rule",eventA:"the Sharpeville massacre and the banning of liberation movements",eventB:"the negotiations that led to the 1994 election",development:"the growth of resistance to apartheid and the changing response of the state",sourceA:"A constructed practice extract from a fictional community organiser describes restrictions on movement, political organisation and the effects of apartheid laws.",sourceB:"A constructed practice extract from a fictional negotiation briefing describes pressure for constitutional change and the difficulty of building trust between political groups."},
 {code:"06",name:"USA 1919–1948: The people and the state",focus:"the changing role of government from the 1920s through the Depression and the Second World War",eventA:"the Wall Street Crash and the New Deal",eventB:"the impact of the Second World War on the American state and society",development:"the changing role of federal government in the lives of American people",sourceA:"A constructed practice extract from a fictional 1930s relief office report describes unemployment, hardship and the expansion of federal assistance.",sourceB:"A constructed practice extract from a fictional wartime production report describes federal coordination of industry, labour and resources."},
 {code:"07",name:"USA 1945–1974: The people and the state",focus:"post-war prosperity, civil rights, protest and the changing role of federal government",eventA:"the civil rights movement and federal civil rights legislation",eventB:"the Vietnam War and the growth of protest",development:"the impact of federal policy and protest on American society",sourceA:"A constructed practice extract from a fictional civil rights campaign report describes local activism, legal challenges and resistance to desegregation.",sourceB:"A constructed practice extract from a fictional newspaper report describes disagreement about the Vietnam War and the effects of protest on public debate."}
];

type LinkedOption={code:"08"|"09"|"10";name:string;depthCode:"11"|"12"|"13";depthName:string;site:string;focus:string;eventA:string;eventB:string;development:string;sourceA:string;sourceB:string};
const linkedOptions:LinkedOption[]=[
 {code:"08",name:"Migration to Britain, c1000–2010",depthCode:"11",depthName:"The Impact of Empire on Britain, 1688–c1730",site:"Spitalfields, London: an urban environment and patterns of migration",focus:"migration to Britain and the experiences and contributions of migrant communities across the medieval, early modern and modern periods",eventA:"the settlement of Huguenot and other migrant communities",eventB:"post-war migration from the Caribbean and South Asia",development:"the causes and consequences of migration to Britain",sourceA:"A constructed practice extract from a fictional local record describes the arrival of migrant workers, the trades they practised and the neighbourhoods in which they settled.",sourceB:"A constructed practice extract from a fictional community newspaper describes the contribution of migrant businesses and the discrimination faced by new arrivals."},
 {code:"09",name:"Power: Monarchy and Democracy in Britain, c1000–2014",depthCode:"12",depthName:"The English Reformation, c1520–c1550",site:"Kenilworth Castle: form and function, c1000–1750",focus:"the development of political power, the changing authority of monarchs and the growth of democratic participation",eventA:"the limits placed on royal authority by Magna Carta and Parliament",eventB:"the extension of the parliamentary franchise and democratic reform",development:"the changing balance of power between the monarch, Parliament and the people",sourceA:"A constructed practice extract from a fictional parliamentary petition argues that rulers should be subject to law and that taxation requires consent.",sourceB:"A constructed practice extract from a fictional government statement argues that political authority should remain stable and that reform must be carefully controlled."},
 {code:"10",name:"War and British Society, c790–2010",depthCode:"13",depthName:"Personal Rule to Restoration, 1629–1660",site:"Kenilworth Castle: form and function, c1000–1750",focus:"the causes, conduct and consequences of war and the changing relationship between warfare and British society",eventA:"the impact of the Norman Conquest and medieval warfare",eventB:"the effects of the two World Wars on British civilians",development:"the impact of warfare on government, society and the lives of ordinary people",sourceA:"A constructed practice extract from a fictional wartime government report describes mobilisation, taxation and the organisation of resources.",sourceB:"A constructed practice extract from a fictional civilian account describes displacement, shortages and the effects of military conflict on family life."}
];

const PERIOD_INTERPRETATION_A="One interpretation argues that international relations between 1918 and 1975 were shaped mainly by ideological rivalry. It emphasises the conflict between liberal democracy, fascism and communism, and the way these competing systems influenced diplomacy and security.";
const PERIOD_INTERPRETATION_B="A contrasting interpretation argues that national interest and security concerns were more important than ideology. It stresses changing alliances, economic pressures, decolonisation and the decisions of political leaders in shaping international relations.";

function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spagMarks?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:"long",...(spagMarks?{spagMarks}:{})};
}
function sourcePack(section:string,option:{code:string;name:string;sourceA:string;sourceB:string}){
 return [
  {title:`${section} · ${option.code} · Practice source A`,text:`${option.sourceA} This is a constructed practice source, not an authentic historical document.`},
  {title:`${section} · ${option.code} · Practice source B`,text:`${option.sourceB} This is a constructed practice source, not an authentic historical document.`},
 ];
}

const periodQuestions:OriginalMockQuestion[]=[
 q("ocr-j410-p1-period-q1","Section A · Q1 Outline a sequence","International relations: the changing international order, 1918–1975",5,"Outline the main events that led from the end of the First World War to the establishment of the League of Nations.","Select, organise and communicate a coherent sequence of relevant events. Award for accurate chronological knowledge and clear links between events."),
 q("ocr-j410-p1-period-q2","Section A · Q2 Explain a development","International relations: the changing international order, 1918–1975",10,"Explain why the international order changed significantly between 1939 and 1949.","Explain relevant causes and consequences, including the Second World War, the decline of European powers, the emergence of the USA and USSR as superpowers and the creation of new international institutions."),
 q("ocr-j410-p1-period-q3","Section A · Q3 Compare interpretations","International relations: the changing international order, 1918–1975",25,"Study Interpretations 1 and 2. Compare the different views about what most influenced international relations between 1945 and 1975. Use the interpretations and your knowledge of the historical context.","Analyse the arguments, emphasis and evidence in both interpretations. Explain similarities and differences, test the claims against accurate contextual knowledge and reach a supported comparison. Reward analysis of how interpretations are constructed, not a simple summary."),
 q("ocr-j410-p1-period-q4","Section A · Q4 Extended essay using interpretations","International relations: the changing international order, 1918–1975",25,"How far do you agree that ideological conflict was the main reason for changes in international relations between 1918 and 1975? Use both interpretations and your knowledge of the historical context.","Evaluate ideological conflict against security, economic interests, nationalism, decolonisation and decisions by leaders. Use both interpretations and precise contextual evidence, sustain a line of reasoning and reach a substantiated judgement. Up to 5 SPaG marks for accurate spelling, punctuation, grammar and specialist terminology.",5),
];

function buildDepthOption(option:HistoryOption):OriginalMockQuestion[]{
 const id=`ocr-j410-depth-${option.code.toLowerCase()}`;
 return [
  q(`${id}-q5`,`${option.code} · Section B Q5 Describe`,option.name,2,`Describe one feature of ${option.focus}.`,"Award for a precise, accurate feature with relevant detail."),
  q(`${id}-q6`,`${option.code} · Section B Q6 Explain`,option.name,10,`Explain why ${option.eventA} was significant in the development of ${option.name}.`,"Explain relevant causes, consequences or significance with accurate contextual knowledge and developed reasoning."),
  q(`${id}-q7`,`${option.code} · Section B Q7 Source comparison`,option.name,10,`Study Sources A and B. Compare what the sources show about ${option.focus}.`,"Make clear comparisons supported by precise details from both sources. Explain similarities and differences in content and support with relevant contextual knowledge."),
  q(`${id}-q8`,`${option.code} · Section B Q8 Extended essay`,option.name,18,`How far do you agree that ${option.development} was mainly caused by government policy?`,"Evaluate government policy alongside other relevant factors, including leadership, ideology, economic conditions, war, social change and popular action. Use accurate evidence and reach a substantiated judgement."),
 ];
}
const depthRoutes=depthOptions.map(buildDepthOption);
const component1:OriginalMockBlueprint={
 id:"ocr-gcse-history-a-j410-component-1",
 title:"History A · Component Group 1: Period study and non-British depth study",
 qualification:"GCSE",board:"OCR",subject:"History A",specificationCode:"J410/01–07",specificationReferenceUrl:REF,
 paperNumber:1,tier:"Not applicable",durationMinutes:105,maximumMarks:105,calculatorAllowed:false,
 topics:["International relations: the changing international order, 1918–1975",...depthOptions.map(option=>option.name)],
 questionTypes:["Written examination · 1 hour 45 minutes · 105 marks","Section A · common period study: four questions, 65 marks","Section B · choose one non-British depth study: four questions, 40 marks","Interpretations comparison, source comparison, explanation and extended essay","Question 4 includes 5 SPaG marks within the 25-mark tariff"],
 optionalQuestionGroups:[{id:"ocr-j410-component-1-depth-choice",title:"Section B · Select the non-British depth study chosen by your centre",requiredCount:4,questionIds:depthRoutes.flat().map(item=>item.id),questionSets:depthRoutes.map(set=>set.map(item=>item.id))}],
 sourceMaterial:[
  {title:"Section A · Practice interpretation 1",text:`${PERIOD_INTERPRETATION_A} This is an original practice interpretation, not a quotation from a published historian.`},
  {title:"Section A · Practice interpretation 2",text:`${PERIOD_INTERPRETATION_B} This is an original practice interpretation, not a quotation from a published historian.`},
  ...depthOptions.flatMap(option=>sourcePack("Section B",option)),
 ],
 questions:[...periodQuestions,...depthRoutes.flat()],
};

const thematicQuestions=(option:LinkedOption):OriginalMockQuestion[]=>{
 const id=`ocr-j410-theme-${option.code.toLowerCase()}`;
 return [
  q(`${id}-q1`,`${option.code} · Q1 Describe`,option.name,4,`Describe two features of ${option.focus}.`,"Award two marks for each of two accurate features, with relevant supporting detail."),
  q(`${id}-q2`,`${option.code} · Q2 Explain`,option.name,8,`Explain why ${option.eventA} was important in the history of Britain.`,"Explain the significance of the development using accurate knowledge and developed causal or consequential reasoning."),
  q(`${id}-q3`,`${option.code} · Q3 Second-order concept`,option.name,14,`How far did ${option.eventB} represent a change in ${option.focus}?`,"Analyse change and continuity, using precise examples and explaining the extent and significance of change. Develop a supported judgement."),
  q(`${id}-q4`,`${option.code} · Q4 Thematic essay`,option.name,24,`\u2018${option.development} was the most important factor in shaping Britain.\u2019 How far do you agree? Use evidence from at least two periods of the study.`,"Construct a sustained essay across at least two of the three content sections. Evaluate several relevant factors, analyse change and continuity over time and support a substantiated judgement with accurate examples."),
 ];
};
const themeRoutes=linkedOptions.map(thematicQuestions);
const component2:OriginalMockBlueprint={
 id:"ocr-gcse-history-a-j410-component-2",
 title:"History A · Component Group 2: British thematic study",
 qualification:"GCSE",board:"OCR",subject:"History A",specificationCode:"J410/08–10",specificationReferenceUrl:REF,
 paperNumber:2,tier:"Not applicable",durationMinutes:60,maximumMarks:50,calculatorAllowed:false,
 topics:linkedOptions.map(option=>option.name),
 questionTypes:["Written examination · 1 hour · 50 marks","Choose one British thematic study linked to the matching Component Group 3 depth and site study","Four questions: 4, 8, 14 and 24 marks","The final essay assesses change and/or continuity across at least two periods"],
 optionalQuestionGroups:[{id:"ocr-j410-component-2-theme-choice",title:"Select one British thematic study",requiredCount:4,questionIds:themeRoutes.flat().map(item=>item.id),questionSets:themeRoutes.map(set=>set.map(item=>item.id))}],
 sourceMaterial:[],
 questions:themeRoutes.flat(),
};

const britishQuestions=(option:LinkedOption):OriginalMockQuestion[]=>{
 const id=`ocr-j410-british-${option.code.toLowerCase()}`;
 return [
  q(`${id}-q1`,`${option.code} · Section A Q1 Explain`,option.depthName,10,`Explain why ${option.eventA} was significant in ${option.depthName}.`,"Explain relevant causes and consequences with precise contextual knowledge and developed reasoning."),
  q(`${id}-q2`,`${option.code} · Section A Q2 Essay using sources`,option.depthName,25,`How far do you agree that ${option.development} was the most important influence on events in ${option.depthName}? Use Sources A and B and your own knowledge.`,"Use both sources and contextual knowledge to evaluate the stated view. Develop a sustained argument, consider other factors and reach a substantiated judgement. Up to 5 SPaG marks within the 25-mark tariff.",5),
  q(`${id}-q3`,`${option.code} · Section B Q1 Historic environment`,option.site,10,`Explain why ${option.site} is significant for understanding ${option.depthName}.`,"Use accurate site-specific knowledge, including location, function, design, people and the wider historical context. Explain significance rather than listing features."),
  q(`${id}-q4`,`${option.code} · Section B Q2 Source comparison`,option.site,10,`Study Sources A and B. Compare what they show about ${option.site} and its historical context.`,"Compare the sources directly using precise details from each. Explain similarities and differences, consider what each source can reveal and use relevant contextual knowledge."),
 ];
};
const britishRoutes=linkedOptions.map(britishQuestions);
const component3:OriginalMockBlueprint={
 id:"ocr-gcse-history-a-j410-component-3",
 title:"History A · Component Group 3: British depth study and historic environment",
 qualification:"GCSE",board:"OCR",subject:"History A",specificationCode:"J410/11–13",specificationReferenceUrl:REF,
 paperNumber:3,tier:"Not applicable",durationMinutes:75,maximumMarks:55,calculatorAllowed:false,
 topics:linkedOptions.map(option=>`${option.depthName} · ${option.site}`),
 questionTypes:["Written examination · 1 hour 15 minutes · 55 marks","Choose the British depth study and historic environment linked to the Component Group 2 theme","Section A · British depth study: 35 marks (10 + 25, including 5 SPaG)","Section B · historic environment: 20 marks (10 + 10)"],
 optionalQuestionGroups:[{id:"ocr-j410-component-3-british-choice",title:"Select the linked British depth study and historic environment",requiredCount:4,questionIds:britishRoutes.flat().map(item=>item.id),questionSets:britishRoutes.map(set=>set.map(item=>item.id))}],
 sourceMaterial:linkedOptions.flatMap(option=>sourcePack("Component Group 3",option)),
 questions:britishRoutes.flat(),
};

export const OCR_GCSE_HISTORY_A_J410_MOCKS:OriginalMockBlueprint[]=[component1,component2,component3];
