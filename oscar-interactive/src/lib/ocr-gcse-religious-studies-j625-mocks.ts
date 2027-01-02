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
 const questionParts:OriginalMockQuestion[]=[];
 religion.beliefs.forEach((belief,index)=>{
  const qid=`${id}-q${index+1}`;
  const first=index===0;
  const last=index===3;
  questionParts.push(
   question(qid+"a",`Question ${index+1}(a) · Knowledge`,belief,3,`State one key teaching about ${belief} in ${religion.name}. (3 marks)`,`Award up to 3 marks for accurate, relevant knowledge and clear development. ${religion.sources}`),
   question(qid+"b",`Question ${index+1}(b) · Understanding`,belief,3,`Describe one way in which ${belief} influences the beliefs or lives of ${religion.name} believers. (3 marks)`,"Award for a clear description with accurate religious detail."),
   question(qid+"c",`Question ${index+1}(c) · Explanation`,belief,6,`Explain two ways in which ${belief} is understood within ${religion.name}. (6 marks)`,"Explain two distinct teachings or interpretations, using accurate detail and relevant sources of wisdom or authority."),
   question(qid+"d",`Question ${index+1}(d) · Analysis`,belief,6,`Explain why ${belief} is significant for ${religion.name} individuals and communities. (6 marks)`,"Develop a clear chain of reasoning about significance for beliefs, identity, worship or daily life. Consider differing views where relevant."),
   question(qid+"e",`Question ${index+1}(e) · Discuss`,belief,last?12:15,`“${belief} is the most important aspect of ${religion.name} belief.” Discuss this statement. ( ${last?12:15} marks)`,`Develop a balanced response with accurate knowledge, relevant sources of wisdom and authority, and reasoned evaluation. Consider alternative views and reach a supported conclusion.${!last?" The first extended response carries the component's 3 SPaG marks.":""}`,!last?3:undefined)
  );
 });
 // The OCR paper is two five-part questions, each with its own topic focus. The two sets are
 // balanced to the published 63-mark tariff: 33 marks for Q1 and 30 for Q2.
 const questions=questionParts;
 return {
  id,title:`Religious Studies · ${religion.name}: Beliefs and teachings & Practices`,qualification:"GCSE",board:"OCR",subject:"Religious Studies",specificationCode:`J625/${religion.code}`,specificationReferenceUrl:REF,paperNumber:Number(religion.code),tier:"Not applicable",durationMinutes:60,maximumMarks:63,calculatorAllowed:false,
  topics:[...religion.beliefs,...religion.practices],
  questionTypes:["Component Group 1 · 1 hour · 63 marks · 25% of GCSE","Two compulsory five-part questions covering beliefs and teachings and practices","OCR command structure: short AO1 recall, AO1 description, AO1/AO2 explanation and a 15-mark extended Discuss response","3 SPaG marks are included in the first extended response","The five-part questions are represented as separate answer fields to support realistic timed practice"],
  sourceMaterial:[{title:religion.name+" · Sources of wisdom and authority",text:religion.sources}],
  questions:questions.map((q,index)=>index===19?{...q,marks:12}:q)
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
export const OCR_GCSE_RELIGIOUS_STUDIES_J625_MOCKS:OriginalMockBlueprint[]=[
 ...religions.map(buildBeliefsPaper),
 ...religions.map(buildThemesPaper)
];
export const OCR_GCSE_RELIGIOUS_STUDIES_J625_COMPONENT_GROUPS={
 group1:["J625/01","J625/02","J625/03","J625/04","J625/05"],
 group2:["J625/06","J625/07","J625/08","J625/09","J625/10"],
 rule:"Choose two different Component Group 1 religions and one Component Group 2 perspective from one of those same two religions."
} as const;
