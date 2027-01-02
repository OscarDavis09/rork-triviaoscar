import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://qualifications.pearson.com/en/qualifications/edexcel-gcses/religious-studies-a-2016.html";
type Religion={code:string;name:string;beliefs:string;practices:string;sources:string;expression:string;};
const religions:Religion[]=[
 {code:"1A",name:"Catholic Christianity",beliefs:"the Trinity, creation, incarnation, the Paschal Mystery, salvation, the Church and life after death",practices:"the sacramental nature of reality, liturgical worship, prayer, pilgrimage, Catholic Social Teaching, mission and evangelism",sources:"Bible, Catechism of the Catholic Church, Second Vatican Council, Apostolic Tradition, Magisterium, Church as the Body of Christ and People of God.",expression:"architecture and decoration of Catholic churches, music, sculpture, statues, symbolism and imagery in religious art"},
 {code:"1B",name:"Christianity",beliefs:"the nature of God, creation, Jesus Christ, salvation, the Bible and life after death",practices:"worship, prayer, baptism, Eucharist, pilgrimage, festivals, the Church in the local community and worldwide mission",sources:"Bible, Nicene Creed, Apostles' Creed, Church tradition, the Lord's Prayer and the Ten Commandments.",expression:"Christian identity, church buildings, music, art, symbols, festivals and the role of the Church in society"},
 {code:"1C",name:"Islam",beliefs:"Tawhid, the nature of Allah, prophethood, angels, holy books, Akhirah, al-Qadr and human freedom",practices:"Five Pillars, Ten Obligatory Acts, Salah, Zakah, Sawm, Hajj, Jihad, festivals and commemorations",sources:"Qur'an, Hadith, Sunnah, Tawhid, Qur'an 3:18, 2:136, 2:285, 2:190 and 22:39; Sunni and Shi'a sources.",expression:"mosque architecture, calligraphy, geometric design, the Ummah, Sufism and expressions of Muslim identity"},
 {code:"2A",name:"Catholic Christianity",beliefs:"the Trinity, creation, incarnation, salvation, Church authority and life after death",practices:"Mass, sacraments, prayer, pilgrimage, Catholic Social Teaching and evangelism",sources:"Bible, Catechism, Magisterium, Apostolic Tradition and Vatican II.",expression:"Catholic worship, churches, religious art, symbols, sculpture and music"},
 {code:"2B",name:"Christianity",beliefs:"the nature of God, Jesus Christ, salvation, scripture and afterlife",practices:"worship, prayer, sacraments, festivals, pilgrimage and Christian service",sources:"Bible, creeds, Church teaching and the example of Jesus.",expression:"church buildings, art, music, symbolism and Christian identity"},
 {code:"2C",name:"Islam",beliefs:"Tawhid, Allah, prophethood, angels, holy books, Akhirah and human responsibility",practices:"Five Pillars, Ten Obligatory Acts, prayer, charity, fasting, pilgrimage and festivals",sources:"Qur'an, Hadith and Sunnah; Sunni and Shi'a teachings.",expression:"mosque features, calligraphy, Sufism, Shi'a distinctives and Muslim identity"},
 {code:"2D",name:"Buddhism",beliefs:"the Buddha, Dhamma, Four Noble Truths, Three Marks of Existence, karma, rebirth and Nirvana",practices:"meditation, puja, devotional practice, Buddhist communities, festivals and death rituals",sources:"Dhammapada, Four Noble Truths, Eightfold Path, Five Precepts and Theravada/Mahayana sources.",expression:"Buddhist art, symbols, temples, stupas, images of the Buddha and expressions of Buddhist identity"},
 {code:"2E",name:"Hinduism",beliefs:"Brahman, Bhagavan, Trimurti, atman, karma, samsara, moksha and dharma",practices:"puja, worship, yoga, meditation, festivals, pilgrimage and duties",sources:"Vedas, Upanishads, Bhagavad Gita, Ramayana and Mahabharata.",expression:"mandirs, murtis, sacred symbols, festivals, music, dance and Hindu identity"},
 {code:"2F",name:"Judaism",beliefs:"the nature of God, covenant, Torah, Messiah, mitzvot and afterlife",practices:"synagogue worship, Shabbat, prayer, keeping kosher, festivals and rites of passage",sources:"Torah, Tenakh, Talmud, Shema and covenant narratives.",expression:"synagogue architecture, Torah scrolls, Jewish symbols, festivals and Jewish identity"},
 {code:"2G",name:"Sikhism",beliefs:"Ik Onkar, Waheguru, Gurus, Guru Granth Sahib, karma, rebirth and liberation",practices:"seva, langar, Gurdwara, Five Ks, Amrit and festivals",sources:"Guru Granth Sahib, Mool Mantar and teachings of Guru Nanak.",expression:"Gurdwara, Khanda, Five Ks, Sikh art, music and expressions of Sikh identity"}
];
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spag?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:marks<=5?"short":"long",...(spag?{spagMarks:spag}:{})};
}
function fourPart(id:string,title:string,topic:string,focus:string,extended:number,spag:boolean):OriginalMockQuestion[]{
 const marks=[3,4,5,extended];
 const labels=["a","b","c","d"];
 const prompts=[
  "Give three features or teachings connected with "+focus+". (3 marks)",
  "Explain one religious teaching or practice connected with "+focus+". (4 marks)",
  "Explain two reasons why "+focus+" is significant for believers. (5 marks)",
  "“"+focus+" is the most important aspect of religious life.” Evaluate this statement. Refer to sources of wisdom and authority and reach a justified conclusion. (12 marks"+(spag?" plus 3 SPaG marks":"")+")"
 ];
 const guidance=[
  "Award accurate, relevant knowledge. Credit distinct points and specialist terminology.",
  "Explain one relevant teaching or practice with clear development.",
  "Explain two distinct reasons or influences, supported with appropriate religious detail.",
  "Evaluate the statement with a balanced argument, accurate sources of wisdom and authority, alternative viewpoints and a justified conclusion."+(spag?" This extended response carries 3 SPaG marks, included in the 15-mark total.":"")
 ];
 return labels.map((label,index)=>q(id+"-"+label,title+" · Part ("+label+")",topic,marks[index],prompts[index],guidance[index],index===3&&spag?3:undefined));
}
function paper1Route(religion:Religion):OriginalMockQuestion[]{
 const areas=[["Beliefs and Teachings",religion.beliefs],["Practices",religion.practices],["Sources of Wisdom and Authority",religion.sources],["Forms of Expression and Ways of Life",religion.expression]] as const;
 return areas.flatMap(([area,focus],index)=>fourPart("edx-1ra0-p1-"+religion.code+"-"+index,"Question "+(index+1)+" · "+area,area,focus,index<2?15:12,index<2));
}
const paper1Routes=[religions[0],religions[1],religions[2]].map(paper1Route);
function paper1():OriginalMockBlueprint{
 return {id:"pearson-edexcel-gcse-rs-a-1ra0-paper-1",title:"Religious Studies A · Paper 1: Study of Religion",qualification:"GCSE",board:"Pearson Edexcel",subject:"Religious Studies A",specificationCode:"1RA0/1A–1C",specificationReferenceUrl:REF,paperNumber:1,tier:"Not applicable",durationMinutes:105,maximumMarks:102,calculatorAllowed:false,topics:["Catholic Christianity","Christianity","Islam"],questionTypes:["Written examination · 1 hour 45 minutes · 102 marks · 50% of qualification","Choose ONE option: Catholic Christianity (1A), Christianity (1B) or Islam (1C)","Four compulsory questions covering Beliefs and Teachings; Practices; Sources of Wisdom and Authority; Forms of Expression and Ways of Life","Each question has parts (a) 3, (b) 4, (c) 5 and (d) 12 marks","Two extended responses carry 3 SPaG marks each"],optionalQuestionGroups:[{id:"1ra0-paper-1-religion",title:"Choose ONE religion for Paper 1",requiredCount:16,questionIds:paper1Routes.flat().map(q=>q.id),questionSets:paper1Routes.map(route=>route.map(q=>q.id))}],sourceMaterial:religions.slice(0,3).map(r=>({title:r.name+" · Sources of wisdom and authority",text:r.sources})),questions:paper1Routes.flat()};
}
function paper2Route(religion:Religion):OriginalMockQuestion[]{
 return [
  ...fourPart("edx-1ra0-p2-"+religion.code+"-beliefs","Question 1 · Beliefs and Teachings","Beliefs and Teachings",religion.beliefs,15,true),
  ...fourPart("edx-1ra0-p2-"+religion.code+"-practices","Question 2 · Practices","Practices",religion.practices,12,false)
 ];
}
const secondReligionOptions=religions.slice(3);
function paper2():OriginalMockBlueprint{
 const routes=secondReligionOptions.map(paper2Route);
 return {id:"pearson-edexcel-gcse-rs-a-1ra0-paper-2",title:"Religious Studies A · Paper 2: Study of Second Religion",qualification:"GCSE",board:"Pearson Edexcel",subject:"Religious Studies A",specificationCode:"1RA0/2A–2G",specificationReferenceUrl:REF,paperNumber:2,tier:"Not applicable",durationMinutes:50,maximumMarks:51,calculatorAllowed:false,topics:secondReligionOptions.map(r=>r.name),questionTypes:["Written examination · 50 minutes · 51 marks · 25% of qualification","Choose ONE second religion, different from the religion selected for Paper 1","Options: Catholic Christianity, Christianity, Islam, Buddhism, Hinduism, Judaism or Sikhism","Students who choose Catholic Christianity or Christianity for Paper 1 cannot choose either as their second religion","Two compulsory questions: Beliefs and Teachings; Practices","One extended response carries 3 SPaG marks"],optionalQuestionGroups:[{id:"1ra0-paper-2-second-religion",title:"Choose ONE second religion for Paper 2",requiredCount:8,questionIds:routes.flat().map(q=>q.id),questionSets:routes.map(route=>route.map(q=>q.id))}],sourceMaterial:secondReligionOptions.map(r=>({title:r.name+" · Sources of wisdom and authority",text:r.sources})),questions:routes.flat()};
}
const philosophyOptions=[religions[0],religions[1],religions[2]];
function paper3Route(religion:Religion):OriginalMockQuestion[]{
 return [
  ...fourPart("edx-1ra0-p3-"+religion.code+"-god","Question 1 · Arguments for the Existence of God","Arguments for the Existence of God",religion.name==="Islam"?"arguments for the existence of Allah, revelation, visions, miracles, design and cosmological arguments, and the problem of evil":"revelation, visions, miracles, design and cosmological arguments, and the problem of evil",15,true),
  ...fourPart("edx-1ra0-p3-"+religion.code+"-relationships","Question 2 · Religious Teachings on Relationships and Families","Relationships and Families","religious teachings on relationships, marriage, sexual relationships, family life, gender roles and equality",12,false)
 ];
}
const paper3Routes=philosophyOptions.map(paper3Route);
function paper3():OriginalMockBlueprint{
 return {id:"pearson-edexcel-gcse-rs-a-1ra0-paper-3",title:"Religious Studies A · Paper 3: Philosophy and Ethics",qualification:"GCSE",board:"Pearson Edexcel",subject:"Religious Studies A",specificationCode:"1RA0/3A–3C",specificationReferenceUrl:REF,paperNumber:3,tier:"Not applicable",durationMinutes:50,maximumMarks:51,calculatorAllowed:false,topics:["Arguments for the Existence of God","Religious Teachings on Relationships and Families in the 21st Century"],questionTypes:["Written examination · 50 minutes · 51 marks · 25% of qualification","Alternative to Paper 4: students take Paper 3 OR Paper 4, not both","Choose the same religion as Paper 1: Catholic Christianity (3A), Christianity (3B) or Islam (3C)","Two compulsory questions: arguments for God's existence (Allah in Islam) and religious teachings on relationships and families","One extended response carries 3 SPaG marks"],optionalQuestionGroups:[{id:"1ra0-paper-3-religion",title:"Choose the same religion as Paper 1",requiredCount:8,questionIds:paper3Routes.flat().map(q=>q.id),questionSets:paper3Routes.map(route=>route.map(q=>q.id))}],sourceMaterial:philosophyOptions.map(r=>({title:r.name+" · Philosophy and ethics sources",text:r.sources})),questions:paper3Routes.flat()};
}
const textualOptions=[
 {code:"4A",name:"Mark's Gospel",a:"Who is Jesus?",b:"The nature of discipleship",sources:"Mark's Gospel; the identity and authority of Jesus, miracles, parables, discipleship, the passion narrative, crucifixion and resurrection."},
 {code:"4B",name:"The Qur'an",a:"Beliefs and teachings of Islam",b:"The lives of the Prophets and others",sources:"The Qur'an; its nature and authority, revelation, key beliefs and teachings, and the lives and significance of prophets and other key figures."}
];
function paper4Route(option:typeof textualOptions[number]):OriginalMockQuestion[]{
 return [
  ...fourPart("edx-1ra0-p4-"+option.code+"-a","Question 1 · "+option.a,option.a,option.sources,15,true),
  ...fourPart("edx-1ra0-p4-"+option.code+"-b","Question 2 · "+option.b,option.b,option.sources,12,false)
 ];
}
const paper4Routes=textualOptions.map(paper4Route);
function paper4():OriginalMockBlueprint{
 return {id:"pearson-edexcel-gcse-rs-a-1ra0-paper-4",title:"Religious Studies A · Paper 4: Textual Studies",qualification:"GCSE",board:"Pearson Edexcel",subject:"Religious Studies A",specificationCode:"1RA0/4A–4B",specificationReferenceUrl:REF,paperNumber:4,tier:"Not applicable",durationMinutes:50,maximumMarks:51,calculatorAllowed:false,topics:["Mark's Gospel","The Qur'an"],questionTypes:["Written examination · 50 minutes · 51 marks · 25% of qualification","Alternative to Paper 3: students take Paper 3 OR Paper 4, not both","Choose ONE textual study: Mark's Gospel (4A) or the Qur'an (4B)","Two compulsory questions covering the selected textual study","One extended response carries 3 SPaG marks"],optionalQuestionGroups:[{id:"1ra0-paper-4-text",title:"Choose ONE textual study for Paper 4",requiredCount:8,questionIds:paper4Routes.flat().map(q=>q.id),questionSets:paper4Routes.map(route=>route.map(q=>q.id))}],sourceMaterial:textualOptions.map(t=>({title:t.name+" · Textual study",text:t.sources})),questions:paper4Routes.flat()};
}
export const PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_MOCKS:OriginalMockBlueprint[]=[paper1(),paper2(),paper3(),paper4()];
export const PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_A_1RA0_RULES={
 required:"Paper 1 and Paper 2 are compulsory; choose either Paper 3 or Paper 4.",
 paper2:"Paper 2 must use a different religion from Paper 1. Catholic Christianity and Christianity cannot be combined as the two religions.",
 paper3:"Paper 3 must use the same religion as Paper 1.",
 paper4:"Paper 4 is a choice of Mark's Gospel or the Qur'an and replaces Paper 3."
} as const;
