import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const REF="https://www.ocr.org.uk/qualifications/gcse/religious-studies-j625-j125-from-2016/specification-at-a-glance/";
type Religion={code:string;name:string;beliefs:string[];practices:string[];sources:string;};
const religions:Religion[]=[
 {code:"01",name:"Christianity",beliefs:["the nature of God and the Trinity","creation, the Fall and the problem of evil","Jesus Christ, incarnation, crucifixion and resurrection","salvation, atonement and life after death"],practices:["worship, prayer and the sacraments","pilgrimage and religious festivals","the role of the Church and mission","Christian responses to poverty and social responsibility"],sources:"Sources of wisdom and authority include Genesis 1–3, John 1, the Lord's Prayer (Matthew 6), the Ten Commandments, the Apostles' Creed, the Nicene Creed, the Parable of the Good Samaritan and accounts of Jesus' death and resurrection."},
 {code:"02",name:"Islam",beliefs:["Tawhid and the nature of Allah","angels, holy books and prophets","Akhirah, resurrection, heaven and hell","al-Qadr and human responsibility"],practices:["the Five Pillars and the Shahadah","Salah, Zakah, Sawm and Hajj","Jihad and the role of the mosque","festivals, charity and Muslim community life"],sources:"Sources of wisdom and authority include the Qur'an, Hadith, Surah 1, Surah 2, Surah 3, Surah 5, Surah 16, Surah 17 and Surah 112. Distinguish Sunni and Shi'a perspectives where relevant."},
 {code:"03",name:"Judaism",beliefs:["the nature and oneness of God","covenant, Abraham and Moses","the Torah, mitzvot and the Messiah","life after death and judgement"],practices:["synagogue worship, prayer and Shabbat","keeping kosher and Jewish home life","festivals including Pesach, Rosh Hashanah and Yom Kippur","rites of passage and Jewish community life"],sources:"Sources of wisdom and authority include the Torah, Tenakh, Talmud, Shema (Deuteronomy 6:4–9), covenant narratives in Genesis and Exodus, and Jewish teachings interpreted across Orthodox and Reform traditions."},
 {code:"04",name:"Buddhism",beliefs:["the life and enlightenment of the Buddha","the Four Noble Truths and the Three Marks of Existence","the Eightfold Path, karma and rebirth","Nirvana and the nature of ultimate reality"],practices:["meditation and the development of wisdom","the Five Precepts and moral conduct","worship, puja and Buddhist festivals","Sangha, pilgrimage and Buddhist communities"],sources:"Buddhist sources of wisdom include the Dhammapada, teachings on the Four Noble Truths, the Eightfold Path, the Three Marks of Existence and traditions associated with the Buddha. Recognise differences between Theravada and Mahayana traditions."},
 {code:"05",name:"Hinduism",beliefs:["Brahman, atman and the nature of ultimate reality","Samsara, karma and moksha","the nature and forms of Brahman and deities","dharma and the purpose of human life"],practices:["puja, darshan and worship at home and in the mandir","yoga, meditation and paths to liberation","Hindu festivals and pilgrimage","dharma, ahimsa and daily religious life"],sources:"Hindu sources of wisdom include the Vedas, Upanishads, Bhagavad Gita, Ramayana and Mahabharata. Traditions differ in their understanding of Brahman, deities, worship and paths to moksha."}
];
type Theme={code:string;name:string;focus:string;issues:string[];};
const themes:Theme[]=[
 {code:"A",name:"Relationships and families",focus:"relationships, marriage and family life",issues:["the nature and purpose of families in the 21st century","sex, marriage, cohabitation and divorce","roles of men and women, equality and gender prejudice","the importance of family and religious teachings about relationships"]},
 {code:"B",name:"The existence of God, gods and ultimate reality",focus:"the existence and nature of God, gods or ultimate reality",issues:["ways God, gods or ultimate reality may be understood","revelation, visions, miracles and religious experience","arguments and evidence for belief and non-religious critiques","the significance of belief and non-belief for individuals and society"]},
 {code:"C",name:"Religion, peace and conflict",focus:"religion, peace and conflict in the modern world",issues:["violence, war, pacifism, terrorism and just war","holy war, justice, forgiveness and reconciliation","the role of religion in conflict and peacemaking","religious responses to conflict and the protection of human dignity"]},
 {code:"D",name:"Dialogue between religious and non-religious beliefs and attitudes",focus:"dialogue between religious and non-religious beliefs",issues:["religious and non-religious critiques of belief","inclusivist, exclusivist and pluralist approaches","religious diversity and belief in Great Britain","interfaith dialogue, tolerance and responses to disagreement"]}
];
function question(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spagMarks?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:marks<=3?"short":"long",...(spagMarks?{spagMarks}:{})};
}
function buildBeliefsPaper(religion:Religion):OriginalMockBlueprint{
 const id=`ocr-gcse-rs-j625-${religion.code}-beliefs`;
 const focuses=[religion.beliefs[0],religion.practices[0]];
 const tariffs=[[3,3,6,6,15],[3,3,6,6,12]];
 const questions:OriginalMockQuestion[]=[];
 focuses.forEach((focus,index)=>{
  const qid=`${id}-q${index+1}`;
  const marks=tariffs[index];
  const prompts=[
   `State one key teaching about ${focus} in ${religion.name}. (${marks[0]} marks)`,
   `Describe one way in which ${focus} influences the beliefs or lives of ${religion.name} believers. (${marks[1]} marks)`,
   `Explain two ways in which ${focus} is understood within ${religion.name}. (${marks[2]} marks)`,
   `Explain why ${focus} is significant for ${religion.name} individuals and communities. (${marks[3]} marks)`,
   `“${focus} is the most important aspect of ${religion.name} belief and practice.” Discuss this statement. (${marks[4]} marks)`
  ];
  const guidance=[
   "Award accurate, relevant knowledge and a clear statement.",
   "Award a clear description with accurate religious detail.",
   "Explain two distinct teachings or interpretations, using accurate detail and relevant sources of wisdom or authority.",
   "Develop a clear chain of reasoning about significance for belief, identity, worship or daily life. Consider differing views where relevant.",
   `Develop a balanced response with accurate knowledge, relevant sources of wisdom and authority, and reasoned evaluation. Consider alternative views and reach a supported conclusion.${index===0?" The first extended response carries the component's 3 SPaG marks.":""}`
  ];
  for(let part=0;part<5;part++){
   questions.push(question(`${qid}-${String.fromCharCode(97+part)}`,`Question ${index+1}(${String.fromCharCode(97+part)}) · ${["Knowledge","Understanding","Explanation","Analysis","Discuss"][part]}`,focus,marks[part],prompts[part],guidance[part],part===4&&index===0?3:undefined));
  }
 });
 return {
  id,title:`Religious Studies · ${religion.name}: Beliefs and teachings & Practices`,qualification:"GCSE",board:"OCR",subject:"Religious Studies",specificationCode:`J625/${religion.code}`,specificationReferenceUrl:REF,paperNumber:Number(religion.code),tier:"Not applicable",durationMinutes:60,maximumMarks:63,calculatorAllowed:false,
  topics:[...religion.beliefs,...religion.practices],
  questionTypes:["Component Group 1 · 1 hour · 63 marks · 25% of GCSE","Two compulsory five-part questions: one beliefs and teachings focus and one practices focus","OCR command structure: 3-mark AO1 recall, 3-mark AO1 description, 6-mark AO1 explanation, 6-mark AO1 explanation and 15/12-mark extended Discuss response","3 SPaG marks are included in the first extended response","The five-part structure is represented as ten separate answer fields for realistic practice"],
  sourceMaterial:[{title:religion.name+" · Sources of wisdom and authority",text:religion.sources}],
  questions
 };
}
function buildThemesPaper(religion:Religion):OriginalMockBlueprint{
 const id=`ocr-gcse-rs-j625-${religion.code}-themes`;
 const questions:OriginalMockQuestion[]=[];
 themes.forEach((theme,index)=>{
  const qid=`${id}-theme-${theme.code.toLowerCase()}`;
  const spag=index<2?3:undefined;
  const extended=index<2?18:15;
  questions.push(
   question(qid+"a",`Theme ${theme.code}(a) · Short response`,theme.name,3,`State one religious teaching or non-religious viewpoint about ${theme.issues[0]}. (3 marks)`,"Award accurate, relevant knowledge and a clear statement."),
   question(qid+"b",`Theme ${theme.code}(b) · AO1 explanation`,theme.name,6,`Describe two different views about ${theme.issues[1]}. (6 marks)`,"Describe two distinct views accurately, developing each with relevant religious or non-religious detail."),
   question(qid+"c",`Theme ${theme.code}(c) · AO2 analysis`,theme.name,6,`Explain why ${theme.issues[2]} is important for people with religious and non-religious beliefs. (6 marks)`,"Analyse the issue, explain consequences and significance, and support reasoning with appropriate examples."),
   question(qid+"d",`Theme ${theme.code}(d) · Discuss`,theme.name,extended,`“${theme.issues[3]} is the most convincing approach to ${theme.focus}.” Discuss this statement. ( ${extended} marks)`,`Construct a sustained, balanced argument. Apply the chosen religion's teaching and sources of wisdom and authority, consider alternative religious and non-religious perspectives, and reach a reasoned conclusion.${spag?" This is one of the two extended responses carrying the component's 6 SPaG marks.":""}`,spag)
  );
 });
 return {
  id,title:`Religious Studies · ${religion.name}: Religion, philosophy and ethics in the modern world`,qualification:"GCSE",board:"OCR",subject:"Religious Studies",specificationCode:`J625/${String(Number(religion.code)+5).padStart(2,"0")}`,specificationReferenceUrl:REF,paperNumber:Number(religion.code)+5,tier:"Not applicable",durationMinutes:120,maximumMarks:126,calculatorAllowed:false,
  topics:themes.map(theme=>theme.name),
  questionTypes:["Component Group 2 · 2 hours · 126 marks · 50% of GCSE","Four compulsory questions, one for each theme","Each theme question has four parts: 3-mark AO1 recall, 6-mark AO1 description, 6-mark AO2 explanation and an extended Discuss response","The first two extended responses carry 3 SPaG marks each; the final two extended responses do not","AO1 40% and AO2 60% for this component"],
  sourceMaterial:[{title:religion.name+" perspective · Theme sources",text:religion.sources+" Apply the religious perspective to all four themes: relationships and families; existence of God, gods and ultimate reality; religion, peace and conflict; dialogue between religious and non-religious beliefs and attitudes."}],
  questions
 };
}

const shortCourseReligions=religions.filter(religion=>["01","02","03"].includes(religion.code));
const shortCourseThemes=[
 {code:"B",name:"Relationships and families",focus:"relationships and family life"},
 {code:"C",name:"Dialogue between religious and non-religious beliefs and attitudes",focus:"dialogue between religious and non-religious beliefs"}
];
function shortCourseReligionQuestions(religion:Religion,route:string):OriginalMockQuestion[]{
 const id=\`ocr-gcse-rs-j125-\${route}-\${religion.code}\`;
 const focus=[religion.beliefs[0],religion.practices[0]];
 const tariffs=[[3,3,6,6,15],[3,3,6,6,15]];
 return focus.flatMap((topic,index)=>tariffs[index].map((marks,part)=>{
  const prompts=[
   \`State one key teaching about \${topic} in \${religion.name}. (3 marks)\`,
   \`Describe one way in which \${topic} influences \${religion.name} believers. (3 marks)\`,
   \`Explain two ways in which \${topic} is understood in \${religion.name}. (6 marks)\`,
   \`Explain why \${topic} is important for \${religion.name} individuals and communities. (6 marks)\`,
   \`“\${topic} is the most important aspect of \${religion.name} belief and practice.” Discuss. (15 marks)\`
  ];
  const guidance=[
   "Award accurate religious knowledge.",
   "Describe one clear influence with relevant detail.",
   "Explain two distinct teachings or interpretations and support them with sources of wisdom and authority.",
   "Develop a clear explanation of significance for belief, identity, worship or daily life.",
   "Develop a balanced argument, use relevant sources of wisdom and authority, consider alternatives and reach a justified conclusion. This is one of the two extended responses carrying the short course's 6 SPaG marks."
  ];
  return question(\`\${id}-q\${index+1}-\${String.fromCharCode(97+part)}\`,\`Section A · \${religion.name} · Question \${index+1}(\${String.fromCharCode(97+part)})\`,topic,marks,prompts[part],guidance[part],part===4?3:undefined);
 }));
}
const shortCourseRoutes:[string,string,OriginalMockQuestion[]][]=[];
for(let a=0;a<shortCourseReligions.length;a++)for(let b=a+1;b<shortCourseReligions.length;b++){
 const first=shortCourseReligions[a],second=shortCourseReligions[b];
 const route=\`\${first.code}-\${second.code}\`;
 shortCourseRoutes.push([first.name,second.name,[...shortCourseReligionQuestions(first,route),...shortCourseReligionQuestions(second,route)]]);
}
const shortCourseThemeQuestions:OriginalMockQuestion[]=[];
shortCourseThemes.forEach((theme,index)=>{
 const id=\`ocr-gcse-rs-j125-theme-\${theme.code.toLowerCase()}\`;
 const marks=[3,6,6,15];
 const prompts=[
  \`State one religious or non-religious view about \${theme.focus}. (3 marks)\`,
  \`Describe two different views about \${theme.focus}. (6 marks)\`,
  \`Explain why \${theme.focus} is important for people with religious and non-religious beliefs. (6 marks)\`,
  \`“Dialogue and understanding are the best ways to address disagreement about \${theme.focus}.” Discuss this statement. Use the perspective of one of the religions you selected in Section A and refer to non-religious views. (15 marks)\`
 ];
 const guidance=[
  "Award accurate knowledge of a relevant religious or non-religious viewpoint.",
  "Describe two distinct views accurately, with relevant development.",
  "Explain the significance of the issue for religious and non-religious people.",
  "Develop a balanced argument, apply one of the selected religions' teachings and sources of authority, consider non-religious viewpoints and reach a justified conclusion."
 ];
 for(let part=0;part<4;part++)shortCourseThemeQuestions.push(question(\`\${id}-\${String.fromCharCode(97+part)}\`,\`Section \${theme.code} · \${theme.name} · Part \${String.fromCharCode(97+part)}\`,theme.name,marks[part],prompts[part],guidance[part]));
});
export const OCR_GCSE_RELIGIOUS_STUDIES_J125_SHORT_MOCKS:OriginalMockBlueprint[]=[{
 id:"ocr-gcse-rs-j125-short-course",
 title:"Religious Studies · Short Course: Religion, philosophy and ethics in the modern world",
 qualification:"GCSE",board:"OCR",subject:"Religious Studies",specificationCode:"J125/01",specificationReferenceUrl:REF,paperNumber:1,tier:"Not applicable",durationMinutes:120,maximumMarks:126,calculatorAllowed:false,
 topics:["Beliefs and teachings","Relationships and families","Dialogue between religious and non-religious beliefs and attitudes"],
 questionTypes:["OCR GCSE Short Course J125 · 2 hours · 126 marks · 100% of the Short Course","Section A: answer the beliefs and teachings questions for two religions selected from Christianity, Islam and Judaism (60 content marks plus 6 SPaG marks)","Section B: compulsory Relationships and families theme (30 marks)","Section C: compulsory Dialogue between religious and non-religious beliefs and attitudes theme (30 marks)","The Section A extended responses carry the 6 SPaG marks; use one of the two Section A religions as the perspective in Sections B and C"],
 optionalQuestionGroups:[{id:"ocr-gcse-rs-j125-religion-pair",title:"Section A · Select two religions from Christianity, Islam and Judaism",requiredCount:10,questionIds:shortCourseRoutes.flatMap(route=>route[2].map(q=>q.id)),questionSets:shortCourseRoutes.map(route=>route[2].map(q=>q.id))}],
 sourceMaterial:[
  ...shortCourseReligions.map(religion=>({title:religion.name+" · Short Course sources",text:religion.sources})),
  {title:"Section B · Relationships and families",text:"Original practice material on family, marriage, cohabitation, divorce, gender roles, equality and religious/non-religious viewpoints."},
  {title:"Section C · Dialogue",text:"Original practice material on religious and non-religious beliefs, disagreement, dialogue, tolerance and pluralism."}
 ],
 questions:[...shortCourseRoutes.flatMap(route=>route[2]),...shortCourseThemeQuestions]
}];

export const OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS:OriginalMockBlueprint[]=[
 ...religions.map(buildBeliefsPaper),
 ...religions.map(buildThemesPaper)
];
export const OCR_GCSE_RELIGIOUS_STUDIES_J625_COMPONENT_GROUPS={
 group1:["J625/01","J625/02","J625/03","J625/04","J625/05"],
 group2:["J625/06","J625/07","J625/08","J625/09","J625/10"],
 rule:"Choose two different Component Group 1 religions and one Component Group 2 perspective from one of those same two religions."
} as const;
