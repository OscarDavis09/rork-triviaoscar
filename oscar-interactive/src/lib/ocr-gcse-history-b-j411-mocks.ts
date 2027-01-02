import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const REF="https://www.ocr.org.uk/qualifications/gcse/history-b-schools-history-project-j411-from-2016/specification-at-a-glance/";

type Option={code:string;name:string;focus:string;eventA:string;eventB:string;development:string;sourceA:string;sourceB:string;interpretationA:string;interpretationB:string;interpretationC?:string};

const thematicOptions:Option[]=[
 {code:"51",name:"The People's Health, c.1250 to the present",focus:"changing ideas about the causes of illness, prevention, treatment and public health",eventA:"the Black Death and medieval responses to plague",eventB:"the development of public health reform and modern medicine",development:"government action and scientific knowledge in improving public health",sourceA:"A constructed practice extract from a fictional medieval town record describes attempts to isolate the sick and manage burial during an outbreak.",sourceB:"A constructed practice extract from a fictional nineteenth-century public health report describes overcrowding, contaminated water and the need for organised sanitation.",interpretationA:"One interpretation argues that medical progress has depended mainly on scientific discovery and the work of individuals who challenged accepted ideas.",interpretationB:"A contrasting interpretation argues that improvements in health have depended mainly on changes in living conditions, government action and public pressure."},
 {code:"52",name:"Crime and Punishment, c.1250 to the present",focus:"definitions of crime, law enforcement, punishment and the changing role of the state",eventA:"the use of public punishment and local justice in the medieval period",eventB:"the growth of professional policing and the development of prisons",development:"the changing role of government and technology in controlling crime",sourceA:"A constructed practice extract from a fictional parish record describes local responsibility for maintaining order and dealing with suspected offenders.",sourceB:"A constructed practice extract from a fictional police report describes the use of fingerprints, photography and organised detective work.",interpretationA:"One interpretation argues that changes in crime control have been driven mainly by new technology and professional methods of policing.",interpretationB:"A contrasting interpretation argues that changes in social attitudes, political priorities and the power of the state have been more influential."},
 {code:"53",name:"Migrants to Britain, c.1250 to the present",focus:"the reasons people migrated to Britain, their experiences and their contributions to society",eventA:"the arrival and settlement of Huguenot and Jewish communities",eventB:"post-war migration from the Caribbean and South Asia",development:"the changing experiences and contributions of migrant communities in Britain",sourceA:"A constructed practice extract from a fictional port record describes the arrival of migrant families, their occupations and the reasons they gave for settling in Britain.",sourceB:"A constructed practice extract from a fictional community newspaper describes local businesses, cultural organisations and experiences of discrimination.",interpretationA:"One interpretation stresses the economic and cultural contribution of migrants and the ways in which migration has shaped British society.",interpretationB:"A contrasting interpretation focuses on exclusion, prejudice and the barriers migrants have faced when trying to settle and gain equal rights."}
];

const britishOptions:Option[]=[
 {code:"41",name:"The Norman Conquest, 1065–1087",focus:"the succession crisis, conquest, Norman control and resistance",eventA:"the Battle of Hastings and William's claim to the throne",eventB:"the Harrying of the North and the building of castles",development:"William's methods of securing control over England",sourceA:"A constructed practice extract from a fictional Anglo-Saxon landholder describes the arrival of Norman officials and changes to landholding.",sourceB:"A constructed practice extract from a fictional monastic account describes destruction and disruption in northern England after rebellion.",interpretationA:"One interpretation presents William as a ruthless conqueror who used violence and fear to establish control.",interpretationB:"A contrasting interpretation argues that William's actions should be understood in the context of medieval warfare and the practical challenges of ruling a conquered kingdom.",interpretationC:"A third interpretation stresses the combination of military force, castles, land redistribution and administrative change in creating Norman control."},
 {code:"42",name:"The Elizabethans, 1580–1603",focus:"Elizabethan government, religion, society, foreign threats and cultural life",eventA:"the Catholic threat and the plots against Elizabeth",eventB:"the Spanish Armada and the conflict with Spain",development:"the threats to Elizabeth's authority and the ways they were managed",sourceA:"A constructed practice extract from a fictional court report describes concern about Catholic plots and the security of the queen.",sourceB:"A constructed practice extract from a fictional naval officer's account describes preparations against the Spanish Armada and the importance of English ships.",interpretationA:"One interpretation presents Elizabeth's government as skilful in managing threats and maintaining political stability.",interpretationB:"A contrasting interpretation stresses the risks and weaknesses of the regime, including religious division, financial pressures and uncertainty over succession.",interpretationC:"A third interpretation argues that Elizabeth's success depended on a combination of careful political management, public support and favourable circumstances."},
 {code:"43",name:"Britain in Peace and War, 1900–1918",focus:"British society, political tensions, military preparedness and the impact of the First World War",eventA:"the growth of social and political tensions before 1914",eventB:"the impact of the First World War on British society and government",development:"the ways in which war changed the lives of people in Britain",sourceA:"A constructed practice extract from a fictional 1914 newspaper describes debates about military preparedness and the country's responsibilities in Europe.",sourceB:"A constructed practice extract from a fictional wartime local authority report describes recruitment, industrial work, rationing and the effects of casualties on communities.",interpretationA:"One interpretation argues that the First World War accelerated social and political change in Britain.",interpretationB:"A contrasting interpretation stresses continuity, arguing that many inequalities and traditional institutions remained influential despite wartime disruption.",interpretationC:"A third interpretation emphasises the uneven impact of war, with different experiences for men, women, workers and communities."}
];

const periodOptions:Option[]=[
 {code:"71",name:"Viking Expansion, c.750–c.1050",focus:"Viking raiding, settlement, trade, exploration and political power",eventA:"the first Viking raids on Britain and Ireland",eventB:"Viking settlement in Iceland, Greenland and the North Atlantic",development:"the reasons for Viking expansion and the different forms it took",sourceA:"A constructed practice extract from a fictional monastery account describes the arrival of Viking raiders and the impact on a coastal community.",sourceB:"A constructed practice extract from a fictional trading record describes routes, goods and links between Scandinavian settlements." ,interpretationA:"One interpretation stresses the importance of wealth, land and political ambition in Viking expansion.",interpretationB:"A contrasting interpretation places greater weight on trade, migration, environmental pressures and the search for new opportunities."},
 {code:"72",name:"The Mughal Empire, 1526–1707",focus:"the establishment, expansion and government of the Mughal Empire",eventA:"Babur's victory at Panipat and the establishment of Mughal rule",eventB:"Akbar's policies and the expansion of the empire",development:"the reasons for the growth and stability of Mughal power",sourceA:"A constructed practice extract from a fictional court chronicle describes military organisation and the establishment of a new ruling dynasty.",sourceB:"A constructed practice extract from a fictional administrative record describes taxation, local officials and the management of a diverse population.",interpretationA:"One interpretation argues that Mughal success depended mainly on military power and the authority of strong rulers.",interpretationB:"A contrasting interpretation emphasises administration, alliances, religious policy and the ability to work with local elites."},
 {code:"73",name:"The Making of America, 1789–1900",focus:"the expansion of the United States, slavery, civil war, Reconstruction and the settlement of the West",eventA:"the growth of sectional tensions and the Civil War",eventB:"westward expansion and conflict over land and resources",development:"the reasons for the expansion and transformation of the United States",sourceA:"A constructed practice extract from a fictional settler's account describes migration west, the search for land and the challenges of travel.",sourceB:"A constructed practice extract from a fictional political statement describes disputes over slavery, federal authority and the rights of states.",interpretationA:"One interpretation presents American expansion as a story of opportunity, economic growth and national development.",interpretationB:"A contrasting interpretation stresses the conflict, displacement and inequality that accompanied expansion."}
];

const worldOptions:Option[]=[
 {code:"81",name:"The First Crusade, c.1070–1100",focus:"the origins, preaching, leadership and consequences of the First Crusade",eventA:"Pope Urban II's call for a crusade and the mobilisation of western Christians",eventB:"the capture of Jerusalem and the establishment of crusader states",development:"the reasons people joined the First Crusade and the consequences of its success",sourceA:"A constructed practice extract from a fictional pilgrim's account describes religious motivation and the hardships of travelling east.",sourceB:"A constructed practice extract from a fictional eastern Mediterranean chronicle describes the arrival of crusader armies and the consequences for local communities.",interpretationA:"One interpretation argues that religious belief was the main reason people joined the First Crusade.",interpretationB:"A contrasting interpretation stresses a combination of religious belief, political ambition, land, wealth and social pressures."},
 {code:"82",name:"Aztecs and the Spanish Conquest, 1519–1535",focus:"Aztec society, Spanish arrival, conquest and the establishment of colonial rule",eventA:"Cortés's arrival in Mexico and the formation of alliances",eventB:"the siege and fall of Tenochtitlan",development:"the reasons for the Spanish conquest of the Aztec Empire",sourceA:"A constructed practice extract from a fictional Spanish account describes the first meetings, the search for allies and the use of military technology.",sourceB:"A constructed practice extract from a fictional Indigenous community account describes the effects of warfare, disease and the collapse of political authority.",interpretationA:"One interpretation gives greatest weight to Spanish weapons, horses and military organisation in explaining the conquest.",interpretationB:"A contrasting interpretation stresses Indigenous alliances, political divisions, disease and the decisions of leaders."},
 {code:"83",name:"Living under Nazi Rule, 1933–1945",focus:"Nazi dictatorship, propaganda, repression, everyday life, persecution and war",eventA:"the consolidation of Nazi dictatorship and the removal of political opposition",eventB:"the persecution of Jewish people and other targeted groups",development:"the ways the Nazi state controlled and influenced German people",sourceA:"A constructed practice extract from a fictional school report describes changes to teaching, youth organisations and the promotion of Nazi ideology.",sourceB:"A constructed practice extract from a fictional personal account describes restrictions, fear and the effects of persecution on a family.",interpretationA:"One interpretation argues that Nazi control was effective because propaganda, institutions and popular support shaped everyday life.",interpretationB:"A contrasting interpretation stresses coercion, fear, private dissent and the limits of the regime's ability to control people's beliefs."}
];

function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spagMarks?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:"long",...(spagMarks?{spagMarks}:{})};
}
function pack(section:string,option:Option){
 return [
  {title:`${section} · ${option.code} · Practice source A`,text:`${option.sourceA} This is a constructed practice source, not an authentic historical document.`},
  {title:`${section} · ${option.code} · Practice source B`,text:`${option.sourceB} This is a constructed practice source, not an authentic historical document.`},
  {title:`${section} · ${option.code} · Practice interpretation A`,text:`${option.interpretationA} This is an original practice interpretation, not a quotation from a published historian.`},
  {title:`${section} · ${option.code} · Practice interpretation B`,text:`${option.interpretationB} This is an original practice interpretation, not a quotation from a published historian.`},
  ...(option.interpretationC?[{title:`${section} · ${option.code} · Practice interpretation C`,text:`${option.interpretationC} This is an original practice interpretation, not a quotation from a published historian.`}]:[]),
 ];
}

function buildThematicRoute(option:Option,essay:"a"|"b"):OriginalMockQuestion[]{
 const id=`ocr-j411-g1-theme-${option.code.toLowerCase()}-${essay}`;
 const topic=option.name;
 return [
  q(`${id}-q1a`,`${option.code} · Section A Q1(a)`,topic,1,`Give one example of a way people tried to improve ${option.focus}.`,"Award one mark for one accurate, relevant example."),
  q(`${id}-q1b`,`${option.code} · Section A Q1(b)`,topic,1,`Name one individual, organisation or development connected with ${option.focus}.`,"Award one mark for an accurate, relevant example. Do not repeat Q1(a)."),
  q(`${id}-q1c`,`${option.code} · Section A Q1(c)`,topic,1,`Give one example of a change in ${option.focus} during the modern period.`,"Award one mark for a specific, accurate example."),
  q(`${id}-q2`,`${option.code} · Section A Q2 Summary`,topic,9,`Write a clear and organised summary that analyses how ${option.development} changed over time. Support your summary with examples.`,"Select, organise and analyse examples across different periods. Explain change and continuity rather than listing events. Use accurate evidence and a coherent structure."),
  q(`${id}-q3`,`${option.code} · Section A Q3 Explanation`,topic,10,`Why did ${option.eventA} become significant? Explain your answer.`,"Explain relevant causes and consequences with developed reasoning and precise contextual knowledge."),
  ...(essay==="a"?[
   q(`${id}-q4`,`${option.code} · Section A Q4 Extended judgement`,topic,18,`‘${option.eventA} was the most important influence on ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated factor against other relevant developments across the period. Use accurate examples, sustain a clear argument and reach a substantiated judgement."),
  ]:[
   q(`${id}-q5`,`${option.code} · Section A Q5 Extended judgement`,topic,18,`‘${option.eventB} had the greatest impact on ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated development against other relevant changes and continuities across the period. Use accurate evidence and reach a substantiated judgement."),
  ]),
 ];
}

function buildBritishRoute(option:Option,essay:"a"|"b"):OriginalMockQuestion[]{
 const id=`ocr-j411-g1-british-${option.code.toLowerCase()}-${essay}`;
 const topic=option.name;
 return [
  q(`${id}-q6a`,`${option.code} · Section B Q6(a) Interpretation`,topic,3,`In Interpretation A, the author gives a particular impression of ${option.focus}. Identify and explain one way in which the author does this.`,"Identify a clear feature of the interpretation and explain how a precise word, phrase or idea creates the stated impression."),
  q(`${id}-q6b`,`${option.code} · Section B Q6(b) Further research`,topic,5,`If you were asked to do further research on one aspect of Interpretation A, what would you choose to investigate? Explain how this would help you to analyse and understand ${option.name}.`,"Identify a focused and valid research enquiry, explain what evidence could be examined and show how it would deepen or test understanding of the period."),
  q(`${id}-q7`,`${option.code} · Section B Q7 Compare interpretations`,topic,12,`Interpretations B and C both focus on ${option.development}. How far do they differ and what might explain any differences?`,"Compare the interpretations directly, explain similarities and differences in their views, and analyse reasons for differences such as purpose, audience, context, evidence selected and historical debate."),
  ...(essay==="a"?[
   q(`${id}-q8`,`${option.code} · Section B Q8 Extended judgement`,topic,20,`‘${option.eventA} was the most important factor in shaping ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated factor against other political, military, religious, economic and social factors. Use accurate knowledge, sustain a balanced argument and reach a substantiated judgement."),
  ]:[
   q(`${id}-q9`,`${option.code} · Section B Q9 Extended judgement`,topic,20,`‘${option.eventB} was the most important factor in shaping ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated factor against other relevant developments. Use accurate evidence, consider alternative explanations and reach a substantiated judgement."),
  ]),
 ];
}

const thematicRoutes=thematicOptions.flatMap(option=>(["a","b"] as const).map(essay=>buildThematicRoute(option,essay)));
const britishRoutes=britishOptions.flatMap(option=>(["a","b"] as const).map(essay=>buildBritishRoute(option,essay)));
const component1:OriginalMockBlueprint={
 id:"ocr-gcse-history-b-j411-component-1",
 title:"History B · Component Group 1: British history",
 qualification:"GCSE",board:"OCR",subject:"History B",specificationCode:"J411/11–19",specificationReferenceUrl:REF,
 paperNumber:1,tier:"Not applicable",durationMinutes:105,maximumMarks:80,calculatorAllowed:false,
 topics:[...thematicOptions.map(option=>option.name),...britishOptions.map(option=>option.name)],
 questionTypes:["Written examination · 1 hour 45 minutes · 80 marks","Section A · choose one thematic study: 40 marks","Section B · choose one British depth study: 40 marks","Thematic questions: three 1-mark recall tasks, 9-mark summary, 10-mark explanation and one 18-mark essay","British depth questions: interpretation analysis, further research, comparison of interpretations and one 20-mark essay"],
 optionalQuestionGroups:[
  {id:"ocr-j411-g1-thematic-choice",title:"Section A · Select one British thematic study and one of its two essay questions",requiredCount:6,questionIds:thematicRoutes.flat().map(item=>item.id),questionSets:thematicRoutes.map(set=>set.map(item=>item.id))},
  {id:"ocr-j411-g1-british-choice",title:"Section B · Select one British depth study and one of its two essay questions",requiredCount:4,questionIds:britishRoutes.flat().map(item=>item.id),questionSets:britishRoutes.map(set=>set.map(item=>item.id))},
 ],
 sourceMaterial:[...britishOptions.flatMap(option=>pack("Component Group 1 · British depth",option))],
 questions:[...thematicRoutes.flat(),...britishRoutes.flat()],
};

const historyAroundUsPrompts=[
 {code:"a",title:"Q1 · Reconstructing the site's past",prompt:"Imagine you are a guide at your site. If you wanted visitors to understand how people first used the site, which features of the site and/or its surroundings would you point out and why? Use physical features of the site as well as your knowledge to support your answer.",guidance:"Identify a relevant time period, select physical features and explain what they reveal about original function, people, resources and the wider context."},
 {code:"b",title:"Q2 · Explaining change in use",prompt:"Explain the reasons why your site's uses have changed over time. Use physical features of the site as well as your knowledge to support your answer.",guidance:"Explain multiple causes of changing use, linking physical evidence to political, military, economic, religious, social or technological developments. Specify the periods discussed."},
 {code:"c",title:"Q3 · Enquiry from physical remains",prompt:"What historical questions could someone ask after studying your site's physical remains? Explain your answer referring to different parts of your site's physical remains. Use physical features of the site as well as your knowledge to support your answer.",guidance:"Develop valid historical enquiries based on different physical features. Explain what each feature can reveal, what further evidence might be needed and how the site can be interpreted."},
];
const siteRoutes=[
 [historyAroundUsPrompts[0],historyAroundUsPrompts[1]],
 [historyAroundUsPrompts[0],historyAroundUsPrompts[2]],
 [historyAroundUsPrompts[1],historyAroundUsPrompts[2]],
].map((route,index)=>route.map(item=>q(`ocr-j411-hau-route-${index+1}-${item.code}`,item.title,"History Around Us · Centre-approved local site",25,item.prompt,item.guidance+" This question carries 5 SPaG marks within its 25-mark total.",5)));
const component2:OriginalMockBlueprint={
 id:"ocr-gcse-history-b-j411-component-2",
 title:"History B · Component Group 2: History Around Us",
 qualification:"GCSE",board:"OCR",subject:"History B",specificationCode:"J411/21",specificationReferenceUrl:REF,
 paperNumber:2,tier:"Not applicable",durationMinutes:60,maximumMarks:50,calculatorAllowed:false,
 topics:["Centre-approved local historical site","Physical remains and historical enquiry","Changing use and significance of a site","Local, national and wider historical context"],
 questionTypes:["Written examination · 1 hour · 50 marks","Candidates must state their centre-approved site and identify the specific periods discussed","Answer any two of three 20-mark questions; each carries 5 SPaG marks (25 marks total)","The site must be approved by OCR and must not be directly linked to the other course topics"],
 optionalQuestionGroups:[{id:"ocr-j411-hau-two-of-three",title:"Answer any two of the three History Around Us questions",requiredCount:2,questionIds:siteRoutes.flat().map(item=>item.id),questionSets:siteRoutes.map(set=>set.map(item=>item.id))}],
 sourceMaterial:[{title:"Candidate-specific site material required",text:"This component is deliberately site-neutral. The learner must use the centre's OCR-approved local site, its physical remains and the precise historical periods studied. No generic or invented site facts are supplied."}],
 questions:siteRoutes.flat(),
};

function buildPeriodRoute(option:Option,essay:"a"|"b"):OriginalMockQuestion[]{
 const id=`ocr-j411-g3-period-${option.code.toLowerCase()}-${essay}`;
 const topic=option.name;
 return [
  q(`${id}-q1a`,`${option.code} · Section A Q1(a)`,topic,1,`Give one example of a belief, practice or feature connected with ${option.focus}.`,"Award one mark for an accurate, relevant example."),
  q(`${id}-q1b`,`${option.code} · Section A Q1(b)`,topic,1,`Name one individual, ruler or group connected with ${option.focus}.`,"Award one mark for an accurate example."),
  q(`${id}-q1c`,`${option.code} · Section A Q1(c)`,topic,1,`Give one example of a change or development in ${option.focus}.`,"Award one mark for an accurate, relevant example."),
  q(`${id}-q2`,`${option.code} · Section A Q2 Summary`,topic,9,`Write a clear and organised summary that analyses ${option.development}. Support your summary with examples.`,"Select, organise and analyse accurate examples. Show patterns, change and continuity rather than listing facts."),
  q(`${id}-q3`,`${option.code} · Section A Q3 Explanation`,topic,10,`Why did ${option.eventA} happen? Explain your answer.`,"Explain relevant causes with developed links and precise contextual knowledge."),
  ...(essay==="a"?[
   q(`${id}-q4`,`${option.code} · Section A Q4 Extended judgement`,topic,18,`‘${option.eventA} was the most important development in ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated development against other relevant events and factors. Use accurate examples, sustain an argument and reach a substantiated judgement."),
  ]:[
   q(`${id}-q5`,`${option.code} · Section A Q5 Extended judgement`,topic,18,`‘${option.eventB} had the greatest impact on ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated development against other relevant events and factors. Use accurate examples, sustain an argument and reach a substantiated judgement."),
  ]),
 ];
}
function buildWorldRoute(option:Option,essay:"a"|"b"):OriginalMockQuestion[]{
 const id=`ocr-j411-g3-world-${option.code.toLowerCase()}-${essay}`;
 const topic=option.name;
 return [
  q(`${id}-q6`,`${option.code} · Section B Q6 Source analysis`,topic,7,`What can Source A tell us about ${option.focus}? Use the source and your own knowledge to support your answer.`,"Make supported inferences from precise details, explain what they reveal and add accurate contextual knowledge. Consider the source's content and origin where relevant."),
  q(`${id}-q7`,`${option.code} · Section B Q7 Source and interpretation utility`,topic,15,`How useful are Sources B and C and Interpretation D for a historian studying ${option.development}? In your answer, refer to all three and your own knowledge.`,"Evaluate all three materials in relation to the enquiry. Analyse content, origin, purpose, context, value and limitations; use precise details and accurate contextual knowledge to reach a balanced judgement."),
  ...(essay==="a"?[
   q(`${id}-q8`,`${option.code} · Section B Q8 Extended judgement`,topic,18,`‘${option.eventA} was the most important reason for the development of ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated factor against other relevant causes and consequences. Use precise knowledge, consider alternative explanations and reach a substantiated judgement."),
  ]:[
   q(`${id}-q9`,`${option.code} · Section B Q9 Extended judgement`,topic,18,`‘${option.eventB} had the greatest impact on ${option.focus}.’ How far do you agree? Give reasons for your answer.`,"Evaluate the stated development against other relevant factors. Use accurate evidence, sustain a clear argument and reach a substantiated judgement."),
  ]),
 ];
}
const periodRoutes=periodOptions.flatMap(option=>(["a","b"] as const).map(essay=>buildPeriodRoute(option,essay)));
const worldRoutes=worldOptions.flatMap(option=>(["a","b"] as const).map(essay=>buildWorldRoute(option,essay)));
const component3:OriginalMockBlueprint={
 id:"ocr-gcse-history-b-j411-component-3",
 title:"History B · Component Group 3: World history",
 qualification:"GCSE",board:"OCR",subject:"History B",specificationCode:"J411/31–39",specificationReferenceUrl:REF,
 paperNumber:3,tier:"Not applicable",durationMinutes:105,maximumMarks:80,calculatorAllowed:false,
 topics:[...periodOptions.map(option=>option.name),...worldOptions.map(option=>option.name)],
 questionTypes:["Written examination · 1 hour 45 minutes · 80 marks","Section A · choose one period study: 40 marks","Section B · choose one world depth study: 40 marks","Period study: three 1-mark recall questions, 9-mark summary, 10-mark explanation and one 18-mark essay","World depth: 7-mark source analysis, 15-mark evaluation of two sources and an interpretation, and one 18-mark essay"],
 optionalQuestionGroups:[
  {id:"ocr-j411-g3-period-choice",title:"Section A · Select one period study and one of its two essay questions",requiredCount:6,questionIds:periodRoutes.flat().map(item=>item.id),questionSets:periodRoutes.map(set=>set.map(item=>item.id))},
  {id:"ocr-j411-g3-world-choice",title:"Section B · Select one world depth study and one of its two essay questions",requiredCount:3,questionIds:worldRoutes.flat().map(item=>item.id),questionSets:worldRoutes.map(set=>set.map(item=>item.id))},
 ],
 sourceMaterial:[...worldOptions.flatMap(option=>pack("Component Group 3 · World depth",option))],
 questions:[...periodRoutes.flat(),...worldRoutes.flat()],
};

export const OCR_GCSE_HISTORY_B_J411_MOCKS:OriginalMockBlueprint[]=[component1,component2,component3];
