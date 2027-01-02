import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const REF="https://www.aqa.org.uk/subjects/religious-studies/gcse/religious-studies-8063/specification/specification-at-a-glance/";

type Topic={code:string;name:string;focus:string;beliefs:string[];source:string;mcq:[string,string,string,string]};
const catholicTopics:Topic[]=[
 {code:"creation",name:"Creation",focus:"God as creator, humanity as the image of God and stewardship of creation",beliefs:["God created the universe and everything in it","human beings are made in the image of God","humanity has responsibility to care for creation"],source:"Relevant Catholic sources include Genesis 1–3, the Nicene Creed and Catholic teaching on stewardship and the dignity of human life.",mcq:["Catholics believe God is the creator and humanity has a responsibility to care for creation.","Catholics believe the universe has no creator or purpose.","Catholics believe human beings are unrelated to the image of God.","Catholics believe creation is outside God's concern."]},
 {code:"incarnation",name:"Incarnation",focus:"the belief that God became human in Jesus Christ",beliefs:["Jesus is fully human and fully divine","the incarnation reveals God's love for humanity","Mary's role in the birth of Jesus"],source:"Relevant sources include John 1:1–14, the Annunciation narratives and the Nicene Creed's teaching about Jesus Christ.",mcq:["The incarnation is the belief that God became human in Jesus Christ.","The incarnation means that Jesus was only a prophet and not divine.","The incarnation means that God abandoned the world.","The incarnation is the belief that all people become angels after death."]},
 {code:"triune-god",name:"The Triune God",focus:"the Trinity and the relationship between Father, Son and Holy Spirit",beliefs:["there is one God in three persons","the Father, Son and Holy Spirit are distinct but united","the Trinity is central to Catholic worship and belief"],source:"Relevant sources include Matthew 28:19, the baptism of Jesus and the Nicene Creed.",mcq:["The Trinity is one God understood as Father, Son and Holy Spirit.","The Trinity means that Christians worship three separate gods.","The Trinity means that Jesus was created as an ordinary human only.","The Trinity is a teaching about reincarnation."]},
 {code:"redemption",name:"Redemption",focus:"sin, salvation, the death and resurrection of Jesus and reconciliation with God",beliefs:["sin damages the relationship between humanity and God","Jesus' death and resurrection bring salvation","grace, faith and reconciliation"],source:"Relevant sources include the accounts of the crucifixion and resurrection, Romans 5 and Catholic teaching on grace and salvation.",mcq:["Redemption concerns salvation and the restoration of the relationship between humanity and God through Christ.","Redemption means that sin has no consequences.","Redemption teaches that Jesus did not die or rise again.","Redemption is the Hindu belief in moksha."]},
 {code:"church",name:"Church",focus:"the Church as the people of God, its authority, mission, worship and service",beliefs:["the Church is the body of Christ","the role of the Pope, bishops and Magisterium","the Church's mission to worship, teach and serve"],source:"Relevant sources include Acts 2, Matthew 16:18–19 and Catholic teaching on apostolic succession and the Magisterium.",mcq:["Catholics understand the Church as the body of Christ and a community with a mission to worship, teach and serve.","Catholics believe the Church has no role in worship or service.","Catholics believe the Church is only a building and not a community.","Catholics believe the Church rejects all scripture and tradition."]},
 {code:"eschatology",name:"Eschatology",focus:"death, judgement, heaven, hell, purgatory and the resurrection of the body",beliefs:["individual and final judgement","heaven, hell and purgatory","resurrection and eternal life"],source:"Relevant sources include John 11, 1 Corinthians 15 and Catholic teaching about judgement, resurrection and eternal life.",mcq:["Eschatology concerns death, judgement and beliefs about the final destiny of humanity.","Eschatology is the study of the origins of the universe only.","Eschatology teaches that death ends all religious belief.","Eschatology is a term for the Five Pillars of Islam."]}
];

type Faith={code:"X"|"Y";name:"Islam"|"Judaism";beliefs:string[];practices:string[];beliefSource:string;practiceSource:string};
const faiths:Faith[]=[
 {code:"X",name:"Islam",beliefs:["Tawhid and the nature of Allah","angels, holy books, prophets and Akhirah","predestination and human responsibility"],practices:["the Five Pillars and the Shahadah","Salah, Zakah, Sawm and Hajj","Jihad, Eid and the role of the mosque"],beliefSource:"The Qur'an is the central source of authority for Muslims. Surah 112 expresses the oneness of Allah; the Hadith record the sayings and actions of the Prophet Muhammad.",practiceSource:"The Five Pillars structure Muslim worship and community life: Shahadah, Salah, Zakah, Sawm and Hajj. Sunni and Shi'a traditions share core practices while differing in some details."},
 {code:"Y",name:"Judaism",beliefs:["the nature and unity of God","the covenant with Abraham and Moses","the Torah, mitzvot and the Messiah"],practices:["Shabbat and synagogue worship","keeping kosher and daily religious practice","festivals including Pesach, Rosh Hashanah and Yom Kippur"],beliefSource:"The Torah contains foundational commandments and narratives. Genesis 17 describes the covenant with Abraham; Exodus 19–20 describes the covenant at Sinai.",practiceSource:"Shabbat is observed from Friday evening to Saturday evening. Jewish festivals and practices vary between Orthodox, Reform and other Jewish communities."}
];

type Theme={code:"A"|"B"|"C"|"D"|"E";name:string;focus:string;beliefs:string[];source:string;mcq:[string,string,string,string]};
const themes:Theme[]=[
 {code:"A",name:"Religion, relationships and families",focus:"marriage, family life, gender equality, divorce and the responsibilities of family members",beliefs:["religious views about marriage and commitment","the purposes of family life and the upbringing of children","religious and non-religious views about divorce and gender roles"],source:"Relevant sources include Genesis 1–2, teachings attributed to Jesus about marriage, and Qur'anic guidance about family responsibilities. Interpretations vary within traditions.",mcq:["Religious views about marriage and family may draw on teachings about commitment, care and responsibility.","The theme is about the origins of the universe and the Big Bang.","The theme is about the causes of crime and aims of punishment.","The theme is about the Five Pillars of Islam only."]},
 {code:"B",name:"Religion, peace and conflict",focus:"peace, justice, violence, terrorism, war, weapons of mass destruction and pacifism",beliefs:["religious teachings about peace and justice","just war theory and conditions for the use of force","pacifism, non-violence and conscientious objection"],source:"Relevant sources include the Sermon on the Mount, Qur'anic teachings about justice and protection of life, and Sikh teachings about defending the oppressed.",mcq:["Religious approaches to conflict include pacifism, just war reasoning and teachings about peace and justice.","The theme is about marriage and family relationships only.","The theme is about the authority of the Torah and Shabbat only.","The theme is about the origins of life and medical ethics only."]},
 {code:"C",name:"Religion, human rights and social justice",focus:"human rights, prejudice, discrimination, wealth, poverty and the treatment of vulnerable people",beliefs:["the equal worth and dignity of human beings","religious responses to prejudice and discrimination","wealth, poverty, charity and social responsibility"],source:"Relevant sources include teachings about the equal worth of people, charity, zakah, sewa and care for vulnerable groups.",mcq:["Religious approaches to social justice consider dignity, equality, discrimination, poverty and responsibility for others.","The theme is about the structure of the Trinity only.","The theme is about the historical development of the Roman Empire.","The theme is about the origins of the universe only."]},
 {code:"D",name:"St Mark's Gospel – the life of Jesus",focus:"the ministry, teaching, miracles, death and resurrection of Jesus in St Mark's Gospel",beliefs:["the preparation for Jesus' ministry and his baptism","Jesus' authority, miracles and teaching","the Last Supper, crucifixion and resurrection"],source:"The textual study is based on St Mark's Gospel. Key passages include Mark 1, Mark 4–5, Mark 8–10 and Mark 14–16.",mcq:["St Mark's Gospel describes Jesus' ministry, teaching, miracles, death and resurrection.","St Mark is a text about the Five Pillars of Islam.","St Mark teaches that Jesus never performed miracles.","St Mark is a Hindu text about moksha."]},
 {code:"E",name:"St Mark's Gospel as a source of spiritual truth",focus:"the religious, moral and spiritual truths conveyed through St Mark's Gospel",beliefs:["Jesus' identity and the Kingdom of God","faith, forgiveness, compassion and service","discipleship, sacrifice and the cost of following Jesus"],source:"The textual study is based on St Mark's Gospel. Relevant passages include Mark 2, Mark 8, Mark 10 and Mark 15–16.",mcq:["St Mark conveys spiritual truths through Jesus' identity, teaching, actions, death and resurrection.","St Mark is a legal code of the Roman Senate.","St Mark teaches that forgiveness is impossible.","St Mark is a Buddhist text about the Four Noble Truths."]}
];

function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,options?:[string,string,string,string],correctAnswerIndex?:number,spagMarks?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:options?"mcq":marks>=12?"long":"short",...(options?{options,correctAnswerIndex}:{}),...(spagMarks?{spagMarks}:{})};
}
function catholicRoute(topic:Topic,routeId:string,recordSpag:boolean):OriginalMockQuestion[]{
 const id=`aqa-rs-8063-p1-${routeId}-${topic.code}`;
 const name=`Catholic Christianity · ${topic.name}`;
 return [
  q(`${id}-q1`,`${topic.name} · Q1 Multiple choice`,name,1,`Which statement best represents Catholic teaching about ${topic.focus}?`,topic.source,topic.mcq,0),
  q(`${id}-q2`,`${topic.name} · Q2 Short response`,name,2,`Give two key terms or teachings connected with ${topic.focus}.`,"Award one mark for each accurate key term or concise statement."),
  q(`${id}-q3`,`${topic.name} · Q3 Explain`,name,4,`Explain two Catholic beliefs about ${topic.beliefs[0]}.`,"Explain two accurate beliefs with relevant supporting detail. Develop the explanation rather than listing terms."),
  q(`${id}-q4`,`${topic.name} · Q4 Source of authority`,name,5,`Explain one Catholic teaching about ${topic.beliefs[1]}. Refer to a relevant source of wisdom or authority in your answer.`,"Explain the teaching accurately and apply a relevant source of wisdom or authority. Credit a named scripture passage, creed, Church teaching or other valid authority with explanation."),
  q(`${id}-q5`,`${topic.name} · Q5 Evaluation${recordSpag?" · paper-level best-of SPaG recorded here":""}`,name,recordSpag?15:12,`\u2018${topic.beliefs[2]} is the most important Catholic teaching about ${topic.name.toLowerCase()}.’ Evaluate this statement. In your answer you should: refer to Catholic teaching; give reasoned arguments to support this statement; give reasoned arguments to support a different point of view; reach a justified conclusion.${recordSpag?" For SPaG, use the best performance across the four extended responses in this paper.":""}`,"12 marks for AO2 evaluation plus the paper-level best-of SPaG allocation where indicated. Develop balanced arguments using accurate Catholic teaching and sources of authority, consider different viewpoints and reach a justified conclusion."+ (recordSpag?" Award up to 3 SPaG marks based on the strongest of the four extended responses.":""),undefined,undefined,recordSpag?3:undefined),
 ];
}
const catholicCombos:Topic[][]=[];
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++)catholicCombos.push([catholicTopics[a],catholicTopics[b],catholicTopics[c],catholicTopics[d]]);
const catholicRoutes=catholicCombos.map((combo,index)=>{
 const routeId=`route-${String(index+1).padStart(2,"0")}`;
 return combo.flatMap((topic,topicIndex)=>catholicRoute(topic,routeId,topicIndex===0));
});
const paper1:OriginalMockBlueprint={
 id:"aqa-gcse-rs-8063-paper-1",
 title:"Religious Studies B · Paper 1: Catholic Christianity",
 qualification:"GCSE",board:"AQA",subject:"Religious Studies B",specificationCode:"8063/1",specificationReferenceUrl:REF,
 paperNumber:1,tier:"Not applicable",durationMinutes:105,maximumMarks:99,calculatorAllowed:false,
 topics:catholicTopics.map(topic=>topic.name),
 questionTypes:["Written examination · 1 hour 45 minutes · 99 raw marks (96 content + 3 SPaG)","Four of the six Catholic Christianity topics are assessed; answer all four five-part questions","Each topic question follows the 1, 2, 4, 5 and 12 mark sequence","SPaG is assessed across the four 12-mark evaluation responses; the best 3 SPaG marks count towards the paper total. The simulator records the paper-level best-of allocation on the first selected topic."],
 optionalQuestionGroups:[{id:"aqa-rs-8063-p1-four-topics",title:"Select the four Catholic Christianity topics assessed in this mock paper",requiredCount:20,questionIds:catholicRoutes.flat().map(item=>item.id),questionSets:catholicRoutes.map(set=>set.map(item=>item.id))}],
 sourceMaterial:catholicTopics.map(topic=>({title:`Catholic Christianity · ${topic.name} · Practice notes`,text:topic.source})),
 questions:catholicRoutes.flat(),
};

function faithRoute(faith:Faith,routeId:string):OriginalMockQuestion[]{
 const id=`aqa-rs-8063-p2-${routeId}-faith-${faith.code}`;
 const topic=`Perspectives on faith · ${faith.name}`;
 const belief=[
  q(`${id}-beliefs-q1`,`${faith.name} · Beliefs 1(a)`,topic,1,`Which statement best represents ${faith.name} belief about ${faith.beliefs[0]}?`,faith.beliefSource,faith.name==="Islam"?["Tawhid is the belief in the oneness of Allah.","The Trinity is three separate gods.","The Four Noble Truths are the central Islamic creed.","Moksha is the Islamic belief about salvation."]:["The covenant with Abraham and Moses is central to Jewish identity.","The Five Pillars are the central Jewish duties.","The Trinity is a Jewish teaching about God.","The Four Noble Truths are the Jewish account of suffering."],0),
  q(`${id}-beliefs-q2`,`${faith.name} · Beliefs 1(b)`,topic,2,`Give two key terms or teachings connected with ${faith.beliefs[1]}.`,"Award one mark for each accurate term or concise statement."),
  q(`${id}-beliefs-q3`,`${faith.name} · Beliefs 1(c)`,topic,4,`Explain two ${faith.name} beliefs about ${faith.beliefs[0]}.`,"Explain two distinct beliefs with accurate supporting detail."),
  q(`${id}-beliefs-q4`,`${faith.name} · Beliefs 1(d)`,topic,5,`Explain one ${faith.name} teaching about ${faith.beliefs[2]}. Refer to a relevant source of wisdom or authority.`,"Explain a relevant teaching and apply a named source of wisdom or authority."),
  q(`${id}-beliefs-q5`,`${faith.name} · Beliefs 1(e) Evaluation`,topic,15,`\u2018${faith.beliefs[2]} is the most important ${faith.name} belief.’ Evaluate this statement using religious teaching and reasoned arguments.`,"12 marks for AO2 evaluation plus up to 3 SPaG marks. Develop a balanced argument, use accurate sources of authority and reach a justified conclusion.",undefined,undefined,3),
 ];
 const practice=[
  q(`${id}-practices-q1`,`${faith.name} · Practices 2(a)`,topic,1,`Which practice is most closely connected with ${faith.practices[0]}?`,faith.practiceSource,faith.name==="Islam"?["Salah is the practice of daily prayer.","The Eucharist is the central Jewish sacrament.","Puja is the Islamic pilgrimage to Mecca.","Shabbat is one of the Five Pillars."]:["Shabbat is the Jewish day of rest.","Hajj is a Jewish pilgrimage to Jerusalem.","Baptism is one of the Five Pillars.","Puja is the Jewish weekly service."],0),
  q(`${id}-practices-q2`,`${faith.name} · Practices 2(b)`,topic,2,`Give two examples of ${faith.name} practice connected with ${faith.practices[1]}.`,"Award one mark for each accurate practice or concise statement."),
  q(`${id}-practices-q3`,`${faith.name} · Practices 2(c)`,topic,4,`Explain two ways in which ${faith.practices[0]} influences the lives of believers.`,"Explain two distinct influences with accurate supporting detail."),
  q(`${id}-practices-q4`,`${faith.name} · Practices 2(d)`,topic,5,`Explain one ${faith.name} practice connected with ${faith.practices[2]}. Refer to a relevant source of wisdom or authority.`,"Explain the practice and apply a relevant named source of wisdom or authority."),
  q(`${id}-practices-q5`,`${faith.name} · Practices 2(e) Evaluation`,topic,15,`\u2018${faith.practices[2]} is the most important ${faith.name} practice.’ Evaluate this statement using religious teaching and reasoned arguments.`,"12 marks for AO2 evaluation plus up to 3 SPaG marks. Develop a balanced argument, use accurate sources of authority and reach a justified conclusion.",undefined,undefined,3),
 ];
 return [...belief,...practice];
}
const faithRoutes=faiths.map((faith,index)=>faithRoute(faith,`route-${index+1}`));

function themeRoute(theme:Theme,routeId:string):OriginalMockQuestion[]{
 const id=`aqa-rs-8063-p2-${routeId}-theme-${theme.code.toLowerCase()}`;
 const topic=`Perspectives on faith · ${theme.name}`;
 return [
  q(`${id}-q1`,`${theme.code} · Q1(a) Multiple choice`,topic,1,`Which statement best represents a religious or non-religious view about ${theme.focus}?`,theme.source,theme.mcq,0),
  q(`${id}-q2`,`${theme.code} · Q1(b) Short response`,topic,2,`Give two key terms or teachings connected with ${theme.beliefs[0]}.`,"Award one mark for each accurate term or concise statement."),
  q(`${id}-q3`,`${theme.code} · Q1(c) Explain`,topic,4,`Explain two religious or non-religious views about ${theme.beliefs[1]}.`,"Explain two distinct viewpoints with accurate supporting detail."),
  q(`${id}-q4`,`${theme.code} · Q1(d) Source of authority`,topic,5,`Explain one religious or non-religious teaching about ${theme.beliefs[2]}. Refer to a relevant source of wisdom or authority.`,"Explain the teaching and apply a relevant source of wisdom or authority."),
  q(`${id}-q5`,`${theme.code} · Q1(e) Evaluation`,topic,12,`\u2018${theme.beliefs[2]} is the most convincing view about ${theme.name.toLowerCase()}.’ Evaluate this statement using reasoned arguments and a justified conclusion.`,"Develop a balanced evaluation using accurate religious and non-religious arguments, relevant sources of authority and a justified conclusion."),
 ];
}
const themeCombos:Theme[][]=[
 [themes[0],themes[1]],[themes[0],themes[2]],[themes[1],themes[2]],[themes[3],themes[4]]
];
const themeRoutes=themeCombos.map((combo,index)=>{
 const routeId=`theme-route-${index+1}`;
 return combo.flatMap(theme=>themeRoute(theme,routeId));
});
const paper2:OriginalMockBlueprint={
 id:"aqa-gcse-rs-8063-paper-2",
 title:"Religious Studies B · Paper 2: Perspectives on faith",
 qualification:"GCSE",board:"AQA",subject:"Religious Studies B",specificationCode:"8063/2A–2Y",specificationReferenceUrl:REF,
 paperNumber:2,tier:"Not applicable",durationMinutes:105,maximumMarks:102,calculatorAllowed:false,
 topics:["Islam","Judaism",...themes.map(theme=>theme.name)],
 questionTypes:["Written examination · 1 hour 45 minutes · 102 raw marks","Section A · answer both five-part questions on either Islam or Judaism: 54 marks (48 content + 6 SPaG)","Section B · answer both five-part questions on either two themes A–C or both textual themes D and E: 48 marks","Each five-part question follows the 1, 2, 4, 5 and 12 mark sequence","SPaG is assessed in both Section A 12-mark extended responses (3 marks per response)"],
 optionalQuestionGroups:[
  {id:"aqa-rs-8063-p2-faith-choice",title:"Section A · Select either Islam or Judaism",requiredCount:10,questionIds:faithRoutes.flat().map(item=>item.id),questionSets:faithRoutes.map(set=>set.map(item=>item.id))},
  {id:"aqa-rs-8063-p2-theme-choice",title:"Section B · Select two themes from A–C, or both textual themes D and E",requiredCount:10,questionIds:themeRoutes.flat().map(item=>item.id),questionSets:themeRoutes.map(set=>set.map(item=>item.id))},
 ],
 sourceMaterial:[...faiths.flatMap(faith=>[{title:`${faith.name} · Beliefs practice notes`,text:faith.beliefSource},{title:`${faith.name} · Practices practice notes`,text:faith.practiceSource}]),...themes.map(theme=>({title:`${theme.name} · Practice notes`,text:theme.source}))],
 questions:[...faithRoutes.flat(),...themeRoutes.flat()],
};

export const AQA_GCSE_RELIGIOUS_STUDIES_8063_MOCKS:OriginalMockBlueprint[]=[paper1,paper2];
