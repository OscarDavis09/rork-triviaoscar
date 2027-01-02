import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const REF="https://www.aqa.org.uk/subjects/religious-studies/gcse/religious-studies-8062/specification/specification-at-a-glance/";

type Religion={
 code:string;name:string;beliefs:string[];practices:string[];beliefQuestion:string;practiceQuestion:string;beliefSource:string;practiceSource:string;
};
const religions:Religion[]=[
 {code:"11",name:"Buddhism",beliefs:["the Four Noble Truths","the Eightfold Path","the Three Marks of Existence","karma, rebirth and nibbana"],practices:["worship and meditation","the role of the Sangha","puja and Buddhist festivals","the importance of pilgrimage"],beliefQuestion:"Explain two Buddhist beliefs about the nature of suffering and the path to its ending.",practiceQuestion:"Explain two ways in which Buddhist worship or meditation influences the lives of Buddhists.",beliefSource:"Dhammapada 183 is commonly used to summarise the teaching to avoid evil, cultivate good and purify the mind. The Four Noble Truths explain suffering, its origin, its cessation and the path.",practiceSource:"The Five Precepts guide ethical conduct. The Eightfold Path includes right action, right speech and right mindfulness. Practices vary between Theravada and Mahayana traditions."},
 {code:"12",name:"Christianity",beliefs:["the nature of God and the Trinity","creation and the role of Jesus Christ","sin, salvation and atonement","resurrection, judgement and life after death"],practices:["worship, prayer and the sacraments","baptism and the Eucharist","pilgrimage and religious festivals","the role of the Church in the community"],beliefQuestion:"Explain two Christian beliefs about Jesus Christ and salvation.",practiceQuestion:"Explain two ways in which Christian worship or sacraments influence believers.",beliefSource:"Christians refer to the Bible, including John 1:1–14, the accounts of the crucifixion and resurrection, and teachings about salvation. Different denominations interpret some doctrines differently.",practiceSource:"Christian practices include communal and private prayer, baptism and Eucharist/Holy Communion. The form and frequency of sacraments vary between denominations."},
 {code:"13",name:"Catholic Christianity",beliefs:["the Trinity and the nature of God","creation, incarnation and redemption","the Church, the Magisterium and sources of authority","eschatology, judgement and the afterlife"],practices:["the seven sacraments and the Eucharist","prayer, pilgrimage and devotion to Mary and the saints","the role of the Church and religious orders","liturgical seasons and festivals"],beliefQuestion:"Explain two Catholic beliefs about redemption and the role of the Church.",practiceQuestion:"Explain two ways in which the sacraments or devotion to Mary influence Catholic life.",beliefSource:"Catholic teaching draws on scripture and tradition, interpreted through the Magisterium. The Nicene Creed expresses central beliefs about the Trinity and Jesus Christ.",practiceSource:"The seven sacraments are signs of grace. The Eucharist is central to Catholic worship; Marian devotion and the veneration of saints are important but are distinct from worship of God."},
 {code:"14",name:"Hinduism",beliefs:["Brahman, the ultimate reality and the forms of God","atman, karma, samsara and moksha","dharma and the paths to liberation","the Trimurti and the nature of the divine"],practices:["puja at home and in the mandir","the importance of the murti and offerings","pilgrimage and sacred places","Hindu festivals and rites of passage"],beliefQuestion:"Explain two Hindu beliefs about Brahman, atman and the nature of ultimate reality.",practiceQuestion:"Explain two ways in which puja or pilgrimage influences Hindu religious life.",beliefSource:"The Bhagavad Gita and Upanishads explore the relationship between atman and Brahman, duty, devotion and liberation. Hindu traditions contain a range of interpretations.",practiceSource:"Puja may take place at home or in a mandir and can include offerings, prayer and worship before a murti. Pilgrimage to sacred places is an important expression of devotion."},
 {code:"15",name:"Islam",beliefs:["Tawhid and the nature of Allah","angels, holy books, prophets and Akhirah","predestination and human responsibility","the authority of the Qur'an and Sunnah"],practices:["the Five Pillars and the Shahadah","Salah, Zakah, Sawm and Hajj","Jihad and its different meanings","Eid celebrations and the importance of the mosque"],beliefQuestion:"Explain two Muslim beliefs about Tawhid and the authority of the Qur'an.",practiceQuestion:"Explain two ways in which the Five Pillars influence the lives of Muslims.",beliefSource:"The Qur'an is the central source of authority for Muslims. Surah 112 expresses the oneness of Allah; the Hadith record the sayings and actions of the Prophet Muhammad.",practiceSource:"The Five Pillars structure Muslim worship and community life: Shahadah, Salah, Zakah, Sawm and Hajj. Sunni and Shi'a traditions share core practices while differing in some details."},
 {code:"16",name:"Judaism",beliefs:["the nature and unity of God","the covenant with Abraham and Moses","the Torah, mitzvot and the authority of Jewish law","the Messiah, judgement and life after death"],practices:["Shabbat and synagogue worship","keeping kosher and daily religious practice","festivals including Pesach, Rosh Hashanah and Yom Kippur","rites of passage and the role of the family"],beliefQuestion:"Explain two Jewish beliefs about the covenant and the authority of the Torah.",practiceQuestion:"Explain two ways in which Shabbat or Jewish festivals influence Jewish life.",beliefSource:"The Torah contains the foundational commandments and narratives. Genesis 17 describes the covenant with Abraham; Exodus 19–20 describes the covenant at Sinai and the commandments.",practiceSource:"Shabbat is observed from Friday evening to Saturday evening. Jewish festivals and practices vary between Orthodox, Reform and other Jewish communities."},
 {code:"17",name:"Sikhism",beliefs:["Ik Onkar and the nature of Waheguru","the teachings of the Gurus and the Guru Granth Sahib","karma, rebirth, haumai and mukti","equality, sewa and the Khalsa"],practices:["worship in the gurdwara","the Guru Granth Sahib and the role of the sangat","langar and sewa","the Five Ks, festivals and rites of passage"],beliefQuestion:"Explain two Sikh beliefs about Waheguru and the teachings of the Gurus.",practiceQuestion:"Explain two ways in which the gurdwara, langar or sewa influences Sikh life.",beliefSource:"The Mool Mantar introduces central Sikh beliefs about Ik Onkar and Waheguru. The Guru Granth Sahib is the eternal Guru and the central source of spiritual authority.",practiceSource:"The gurdwara is a place of worship and community. Langar expresses equality and service; the Khalsa and Five Ks are important expressions of Sikh commitment."}
];

type Theme={code:string;name:string;focus:string;beliefs:string[];sources:string};
const themes:Theme[]=[
 {code:"A",name:"Relationships and families",focus:"marriage, cohabitation, divorce, sexual relationships, family life, gender equality and the role of parents",beliefs:["different religious views about marriage and commitment","the purposes of family life and the upbringing of children","religious and non-religious views about divorce and remarriage","gender equality and changing family roles"],sources:"Relevant sources include Genesis 1–2, teachings attributed to Jesus on marriage, Qur'anic guidance on family responsibilities and teachings about equality and mutual care. Interpretations vary within traditions."},
 {code:"B",name:"Religion and life",focus:"the origins of the universe and human life, stewardship, the environment, abortion and euthanasia",beliefs:["religious explanations of creation and the origins of life","stewardship, dominion and environmental responsibility","sanctity of life and quality-of-life arguments","religious and non-religious views about abortion and euthanasia"],sources:"Relevant sources include Genesis 1–3, Qur'anic teachings about creation and human responsibility, and teachings about the sanctity of life. Religious traditions differ in how they apply these principles."},
 {code:"C",name:"The existence of God and revelation",focus:"arguments for and against God's existence, revelation, miracles, evil and suffering",beliefs:["design and cosmological arguments","revelation, religious experience and miracles","the problem of evil and suffering","different understandings of God's nature and action"],sources:"Relevant material includes the cosmological and design arguments, accounts of religious experience, and the problem of evil. Religious and non-religious thinkers offer different explanations."},
 {code:"D",name:"Religion, peace and conflict",focus:"peace, justice, violence, terrorism, war, weapons of mass destruction and pacifism",beliefs:["religious teachings about peace and justice","just war principles and conditions for war","pacifism, non-violence and conscientious objection","terrorism, extremism and weapons of mass destruction"],sources:"Relevant sources include the Sermon on the Mount, Qur'anic teachings about justice and the protection of life, and Sikh teachings about defending the oppressed. Context and interpretation matter."},
 {code:"E",name:"Religion, crime and punishment",focus:"causes of crime, suffering, forgiveness, justice, punishment and the treatment of offenders",beliefs:["religious and non-religious explanations of why people commit crime","forgiveness, repentance and reconciliation","the aims of punishment and prison","the death penalty and the protection of society"],sources:"Relevant sources include teachings about forgiveness, justice, repentance and the dignity of human life, including Christian, Islamic, Jewish and Sikh perspectives."},
 {code:"F",name:"Religion, human rights and social justice",focus:"human rights, prejudice, discrimination, wealth, poverty, exploitation and equality",beliefs:["the origins and importance of human rights","religious responses to prejudice and discrimination","wealth, poverty and responsibility for others","social justice, exploitation and the treatment of refugees"],sources:"Relevant sources include teachings about the equal worth of people, charity, zakah, sewa, stewardship and care for vulnerable groups. Traditions may disagree about particular applications."},
 {code:"G",name:"St Mark's Gospel – the life of Jesus",focus:"the ministry, teaching, miracles, death and resurrection of Jesus in St Mark's Gospel",beliefs:["the preparation for Jesus' ministry and his baptism","Jesus' authority, miracles and teaching","discipleship, conflict and the journey to Jerusalem","the Last Supper, crucifixion and resurrection"],sources:"The textual study is based on St Mark's Gospel. Key passages include Mark 1 (the beginning of Jesus' ministry), Mark 4–5 (teaching and miracles), Mark 8–10 (discipleship) and Mark 14–16 (Passion and resurrection)."},
 {code:"H",name:"St Mark's Gospel as a source of religious, moral and spiritual truths",focus:"the religious, moral and spiritual truths conveyed through St Mark's Gospel",beliefs:["Jesus' identity and the Kingdom of God","faith, forgiveness, compassion and service","discipleship, sacrifice and the cost of following Jesus","the significance of the crucifixion and resurrection"],sources:"The textual study is based on St Mark's Gospel. Relevant passages include Mark 2 (forgiveness), Mark 8 (discipleship), Mark 10 (service and sacrifice) and Mark 15–16 (death and resurrection)."}
];

function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,options?:[string,string,string,string],correctAnswerIndex?:number,spagMarks?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:options?"mcq":marks>=12?"long":"short",...(options?{options,correctAnswerIndex}:{}),...(spagMarks?{spagMarks}:{})};
}

function beliefOptionsFor(religion:Religion):[string,string,string,string] {
 const options:Record<string,[string,string,string,string]> = {
  "11":["The Four Noble Truths explain suffering and the path to its cessation.","God is a Trinity of Father, Son and Holy Spirit.","Tawhid means that Allah is one and unique.","The covenant with Abraham is central to Jewish identity."],
  "12":["God is understood as Trinity: Father, Son and Holy Spirit.","Brahman is the ultimate reality and atman is the true self.","The Four Noble Truths explain the origin and cessation of suffering.","The Five Ks identify members of the Khalsa."],
  "13":["The Magisterium has authority to interpret scripture and tradition.","The Eightfold Path is the Buddhist route to the end of suffering.","Tawhid is the Islamic belief in the oneness of Allah.","Moksha is liberation from samsara in Hindu traditions."],
  "14":["Atman is the true self and moksha is liberation from samsara.","The Trinity describes Father, Son and Holy Spirit.","The Torah is the central written source of Jewish law.","The Five Pillars structure Muslim worship."],
  "15":["Tawhid is the belief in the absolute oneness of Allah.","Brahman is the ultimate reality in Hindu traditions.","The Trinity is the Christian understanding of God as three persons.","The Guru Granth Sahib is the eternal Guru in Sikhism."],
  "16":["The covenant and the Torah are central to Jewish belief and practice.","The Four Noble Truths explain the nature of suffering.","The Five Pillars are the central duties of Muslims.","The Trinity is a central Christian doctrine."],
  "17":["Ik Onkar expresses belief in one God, Waheguru.","The Four Noble Truths describe suffering and its cessation.","The covenant with Abraham is central to Judaism.","The Eucharist is a Christian sacrament."],
 };
 return options[religion.code];
}
function practiceOptionsFor(religion:Religion):[string,string,string,string] {
 const options:Record<string,[string,string,string,string]> = {
  "11":["Meditation and puja are important Buddhist practices.","Baptism and the Eucharist are Christian sacraments.","Salah and Zakah are two of the Five Pillars of Islam.","Shabbat and keeping kosher are Jewish practices."],
  "12":["Baptism and the Eucharist are important Christian practices.","Puja and darshan are Hindu practices.","Salah and Hajj are Muslim practices.","Langar and the Five Ks are Sikh practices."],
  "13":["The seven sacraments and the Eucharist are central Catholic practices.","The Five Precepts are Buddhist ethical commitments.","Shabbat and Pesach are Jewish practices.","The Five Pillars are central Islamic practices."],
  "14":["Puja at home or in a mandir is a central Hindu practice.","The Eucharist is a Christian sacrament.","Salah is the Muslim practice of daily prayer.","Langar is the Sikh community kitchen."],
  "15":["Salah, Zakah, Sawm and Hajj are among the Five Pillars.","Puja and pilgrimage to Varanasi are Hindu practices.","Shabbat is the Jewish day of rest.","The Eucharist is a Christian sacrament."],
  "16":["Shabbat, Torah study and keeping kosher are Jewish practices.","The Five Pillars structure Muslim worship.","Puja and darshan are Hindu practices.","Baptism and the Eucharist are Christian practices."],
  "17":["Langar, sewa and the Five Ks are important Sikh practices.","The Eucharist and baptism are Christian sacraments.","Salah and Hajj are Muslim practices.","Shabbat and kosher laws are Jewish practices."],
 };
 return options[religion.code];
}
function themeOptionsFor(theme:Theme):[string,string,string,string] {
 const options:Record<string,[string,string,string,string]> = {
  A:["Marriage and family responsibilities are understood differently across religious traditions.","The cosmological argument is a proof of God's existence.","Just war theory sets conditions for the use of force.","The Five Pillars are duties of Muslim worship."],
  B:["Stewardship and the sanctity of life influence religious views about the environment and medical ethics.","The Trinity describes the Christian understanding of God.","The death penalty is a form of religious pilgrimage.","The Eightfold Path is a theory of the origins of the universe."],
  C:["The design and cosmological arguments offer different reasons for belief in God.","Zakah is the Islamic duty of giving to charity.","The Eucharist is a Christian response to crime.","Shabbat is a Jewish festival celebrating the harvest."],
  D:["Pacifism rejects the use of violence, while just war theory sets conditions for war.","The covenant with Abraham explains marriage and divorce.","The Five Ks are rules for environmental stewardship.","The cosmological argument explains the origins of the universe."],
  E:["Religious views about crime and punishment consider justice, forgiveness and the protection of society.","The Trinity is the Christian understanding of God.","The Hajj is the annual pilgrimage to Mecca.","The design argument is used to explain the origins of life."],
  F:["Human dignity, equality and care for the poor are central to many religious approaches to social justice.","The Four Noble Truths explain the nature of suffering.","The Eucharist is a Christian sacrament.","The Big Bang theory is a religious source of authority."],
  G:["St Mark describes Jesus' ministry, teaching, miracles, death and resurrection.","St Mark is primarily a text about the history of the Roman Empire.","St Mark teaches that Jesus never performed miracles.","St Mark contains the Five Pillars of Islam."],
  H:["St Mark presents religious, moral and spiritual truths through Jesus' teaching and actions.","St Mark is a legal code setting out the laws of the Roman Senate.","St Mark teaches that forgiveness is impossible.","St Mark is a Hindu text about moksha."],
 };
 return options[theme.code];
}

function religionRoute(religion:Religion,routeId:string):OriginalMockQuestion[]{
 const id=`aqa-rs-8062-p1-${routeId}-${religion.code}`;
 const topic=`The study of religions · ${religion.name}`;
 return [
  q(`${id}-beliefs-q1`,`${religion.name} · Beliefs 1(a) Multiple choice`,topic,1,`Which statement best represents a central ${religion.name} belief connected with ${religion.beliefs[0]}?`,`Select the most accurate statement. ${religion.beliefSource}`,[
   ...beliefOptionsFor(religion)
  ],0),
  q(`${id}-beliefs-q2`,`${religion.name} · Beliefs 1(b) Short response`,topic,1,`Give one key term or teaching connected with ${religion.beliefs[1]}.`,"Award one mark for an accurate key term, concept or brief definition."),
  q(`${id}-beliefs-q3`,`${religion.name} · Beliefs 1(c) Influence`,topic,4,`Explain two ways in which ${religion.beliefs[0]} influences the lives of believers.`,"Explain two distinct influences, each supported by accurate religious knowledge. Develop the link between the belief and its effect on believers."),
  q(`${id}-beliefs-q4`,`${religion.name} · Beliefs 1(d) Sources of authority`,topic,6,`Explain two ${religion.name} beliefs about ${religion.beliefs[2]}. Refer to a relevant source of wisdom or authority in your answer.`,"Explain two beliefs with accurate detail. Name a relevant source of wisdom or authority and explain how it supports at least one point. Merely naming a source is insufficient."),
  q(`${id}-beliefs-q5`,`${religion.name} · Beliefs 1(e) Evaluation`,topic,15,`\u2018${religion.beliefs[3]} is the most important belief for ${religion.name} believers.’ Evaluate this statement. In your answer you should: refer to ${religion.name} teaching; give reasoned arguments to support this statement; give reasoned arguments to support a different point of view; reach a justified conclusion.`,"12 marks for AO2 evaluation plus up to 3 SPaG marks. Develop a balanced argument using accurate teachings, sources of authority and contrasting viewpoints. Reach a reasoned conclusion.",undefined,undefined,3),
  q(`${id}-practices-q1`,`${religion.name} · Practices 2(a) Multiple choice`,topic,1,`Which practice is most closely connected with ${religion.practices[0]}?`,`Choose the accurate practice. ${religion.practiceSource}`,[
   ...practiceOptionsFor(religion)
  ],0),
  q(`${id}-practices-q2`,`${religion.name} · Practices 2(b) Short response`,topic,1,`Name one ${religion.name} practice connected with ${religion.practices[1]}.`,"Award one mark for an accurate practice or brief description."),
  q(`${id}-practices-q3`,`${religion.name} · Practices 2(c) Differences`,topic,4,`Explain two differences between ${religion.name} practices in different communities or traditions.`,"Explain two accurate differences, making the contrast clear and supporting each with relevant knowledge. Accept valid differences within the religion."),
  q(`${id}-practices-q4`,`${religion.name} · Practices 2(d) Sources of authority`,topic,6,`Explain two ${religion.name} practices connected with ${religion.practices[2]}. Refer to a relevant source of wisdom or authority in your answer.`,"Explain two practices with accurate detail. Name a relevant source of wisdom or authority and explain its application to at least one practice."),
  q(`${id}-practices-q5`,`${religion.name} · Practices 2(e) Evaluation`,topic,12,`\u2018${religion.practices[3]} is the most important practice for ${religion.name} believers.’ Evaluate this statement. In your answer you should: refer to ${religion.name} teaching; give reasoned arguments to support this statement; give reasoned arguments to support a different point of view; reach a justified conclusion.`,"Develop a balanced evaluation using accurate practice, teaching and sources of authority. Consider different views within the religion and reach a justified conclusion."),
 ];
}
const religionPairs:Religion[][]=[];
for(let i=0;i<religions.length;i++){
 for(let j=i+1;j<religions.length;j++){
  if(religions[i].name==="Christianity" && religions[j].name==="Catholic Christianity") continue;
  religionPairs.push([religions[i],religions[j]]);
 }
}
const religionRoutes=religionPairs.map((pair,index)=>{
 const routeId=`${routeType}-route-${String(index+1).padStart(2,"0")}`;
 return [...religionRoute(pair[0],routeId),...religionRoute(pair[1],routeId)];
});
const paper1:OriginalMockBlueprint={
 id:"aqa-gcse-rs-8062-paper-1",
 title:"Religious Studies A · Paper 1: The study of religions",
 qualification:"GCSE",board:"AQA",subject:"Religious Studies A",specificationCode:"8062/11–17",specificationReferenceUrl:REF,
 paperNumber:1,tier:"Not applicable",durationMinutes:105,maximumMarks:102,calculatorAllowed:false,
 topics:religions.map(religion=>religion.name),
 questionTypes:["Written examination · 1 hour 45 minutes · 102 marks (96 content + 6 SPaG)","Answer two different religion options; Christianity and Catholic Christianity cannot be combined","Each religion option contains two five-part sections: Beliefs and Teachings, then Practices","Each five-part section follows the 2026+ tariff: 1, 1, 4, 6 and 12 marks","SPaG is assessed in the Beliefs 12-mark evaluation question for each religion (3 marks per religion)"],
 optionalQuestionGroups:[{id:"aqa-rs-8062-p1-two-religions",title:"Select two different religion options (Christianity + Catholic Christianity is prohibited)",requiredCount:20,questionIds:religionRoutes.flat().map(item=>item.id),questionSets:religionRoutes.map(set=>set.map(item=>item.id))}],
 sourceMaterial:religions.flatMap(religion=>[
  {title:`${religion.name} · Beliefs and teachings practice notes`,text:religion.beliefSource},
  {title:`${religion.name} · Practices practice notes`,text:religion.practiceSource},
 ]),
 questions:religionRoutes.flat(),
};

function themeRoute(theme:Theme,routeId:string,recordSpag:boolean):OriginalMockQuestion[]{
 const id=`aqa-rs-8062-theme-${routeId}-${theme.code.toLowerCase()}`;
 const topic=`Thematic studies · Theme ${theme.code}: ${theme.name}`;
 return [
  q(`${id}-q1`,`Theme ${theme.code} · 1(a) Multiple choice`,topic,1,`Which statement best represents a religious or non-religious view about ${theme.focus}?`,`Select the most accurate statement. ${theme.sources}`,[
   ...themeOptionsFor(theme)
  ],0),
  q(`${id}-q2`,`Theme ${theme.code} · 1(b) Short response`,topic,1,`Give one key term or teaching connected with ${theme.beliefs[0]}.`,"Award one mark for an accurate key term, concept or brief definition."),
  q(`${id}-q3`,`Theme ${theme.code} · 1(c) Similarity or difference`,topic,4,`Explain one similarity or difference between religious views about ${theme.beliefs[1]}.`,"Make the similarity or difference clear and support it with accurate examples from relevant religious or non-religious viewpoints."),
  q(`${id}-q4`,`Theme ${theme.code} · 1(d) Sources of authority`,topic,6,`Explain two religious or non-religious views about ${theme.beliefs[2]}. Refer to a relevant source of wisdom or authority in your answer.`,"Explain two developed points and refer to a named source of wisdom or authority. Explain how the source supports the view rather than simply naming it."),
  q(`${id}-q5`,`Theme ${theme.code} · 1(e) Evaluation${recordSpag?" · paper-level best-of SPaG recorded here":""}`,topic,recordSpag?15:12,`\u2018${theme.beliefs[3]} is the most convincing view about ${theme.name.toLowerCase()}.’ Evaluate this statement. In your answer you should: refer to religious and non-religious arguments; give reasoned arguments to support this statement; give reasoned arguments to support a different point of view; reach a justified conclusion.${recordSpag?" For the SPaG allocation, use the best performance across all four 12-mark responses in this paper.":""}`,"Develop a balanced evaluation with accurate religious and non-religious arguments, relevant sources of authority, analysis of different views and a justified conclusion."+ (recordSpag?" The 3 SPaG marks are the paper-level best-of allocation; assess the strongest of the four extended responses here.":"") ,undefined,undefined,recordSpag?3:undefined),
 ];
}
const nonTextualThemeCombos:Theme[][]=[];
for(let a=0;a<themes.slice(0,6).length;a++){
 for(let b=a+1;b<6;b++){
  for(let c=b+1;c<6;c++){
   for(let d=c+1;d<6;d++) nonTextualThemeCombos.push([themes[a],themes[b],themes[c],themes[d]]);
  }
 }
}
const textualThemeCombos:Theme[][]=[];
for(let a=0;a<6;a++){
 for(let b=a+1;b<6;b++) textualThemeCombos.push([themes[a],themes[b],themes[6],themes[7]]);
}
function buildThemePaper(id:string,title:string,routeType:"2A"|"2B",combos:Theme[][]):OriginalMockBlueprint{
 const routes=combos.map((combo,index)=>{
  const routeId=`route-${String(index+1).padStart(2,"0")}`;
  return combo.flatMap((theme,themeIndex)=>themeRoute(theme,routeId,themeIndex===0));
 });
 return {
  id,title,qualification:"GCSE",board:"AQA",subject:"Religious Studies A",specificationCode:`8062/${routeType}`,specificationReferenceUrl:REF,
  paperNumber:2,tier:"Not applicable",durationMinutes:105,maximumMarks:99,calculatorAllowed:false,
  topics:(routeType==="2A"?themes.slice(0,6):themes).map(theme=>theme.name),
  questionTypes:[
   "Written examination · 1 hour 45 minutes · 99 marks (96 content + 3 SPaG)",
   routeType==="2A"?"Route 2A · select four themes from A–F (religious, philosophical and ethical studies)":"Route 2B · select two themes from A–F and answer both textual studies themes G and H",
   "Each selected theme has one five-part question: 1, 1, 4, 6 and 12 marks",
   "SPaG is assessed in all 12-mark evaluation responses; AQA includes the best SPaG performance in the paper total. For score accounting, the simulator records the paper-level best-of 3 SPaG marks on the first selected theme only.",
  ],
  optionalQuestionGroups:[{id:`aqa-rs-8062-p2-${routeType}-theme-choice`,title:routeType==="2A"?"Select four themes from A–F":"Select two themes from A–F; Themes G and H are compulsory",requiredCount:20,questionIds:routes.flat().map(item=>item.id),questionSets:routes.map(set=>set.map(item=>item.id))}],
  sourceMaterial:(routeType==="2A"?themes.slice(0,6):themes).map(theme=>({title:`Theme ${theme.code} · ${theme.name} · Practice notes`,text:theme.sources})),
  questions:routes.flat(),
 };
}
const paper2A=buildThemePaper("aqa-gcse-rs-8062-paper-2a","Religious Studies A · Paper 2A: Thematic studies (four religious, philosophical and ethical themes)","2A",nonTextualThemeCombos);
const paper2B=buildThemePaper("aqa-gcse-rs-8062-paper-2b","Religious Studies A · Paper 2B: Thematic and textual studies","2B",textualThemeCombos);

export const AQA_GCSE_RELIGIOUS_STUDIES_8062_MOCKS:OriginalMockBlueprint[]=[paper1,paper2A,paper2B];
