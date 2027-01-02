import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://www.eduqas.co.uk/media/xqlaj4yq/eduqas-gcse-rs-spec-short-from-2016-e-1609.pdf";
type Faith={code:string;name:string;beliefs:string;sources:string};
const faiths:Faith[]=[
 {code:"01",name:"Buddhism",beliefs:"the Buddha, Four Noble Truths, Three Marks of Existence, Eightfold Path, karma, rebirth, Nirvana and the ideals of Arhat and Bodhisattva",sources:"Dhammapada; Four Noble Truths; Eightfold Path; Five Precepts; Nagasena and the Chariot; Theravada and Mahayana interpretations."},
 {code:"02",name:"Hinduism",beliefs:"Brahman, Bhagavan, Trimurti, atman, karma, samsara, moksha, dharma and the four aims of life",sources:"Vedas; Upanishads; Bhagavad Gita; Ramayana; Mahabharata; ahimsa, dharma, karma and moksha."},
 {code:"03",name:"Islam",beliefs:"Tawhid, Allah, prophethood, angels, Akhirah, al-Qadr, human freedom and the foundations of faith",sources:"Qur'an and Hadith; Tawhid; Qur'an 3:18, 2:136, 2:285; Five Pillars; Ten Obligatory Acts; Sunni and Shi'a perspectives."},
 {code:"04",name:"Judaism",beliefs:"the nature of God, Shekinah, Messiah, covenant, Torah, mitzvot and life after death",sources:"Torah, Tenakh, Talmud, Shema, covenant narratives in Genesis and Exodus, and Orthodox and Reform interpretations."},
 {code:"05",name:"Sikhism",beliefs:"Ik Onkar, Waheguru, the Gurus, Guru Granth Sahib, karma, rebirth, liberation and equality",sources:"Guru Granth Sahib; Mool Mantar; teachings of Guru Nanak; Ik Onkar; seva; langar and the Five Ks."}
];
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spag?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:marks<=5?"short":"long",...(spag?{spagMarks:spag}:{})};
}
function fourParts(id:string,title:string,topic:string,focus:string,extended:number,spag:boolean):OriginalMockQuestion[]{
 const marks=[2,5,8,extended];
 const labels=["a","b","c","d"];
 const prompts=[
  "What is meant by the key term connected with "+focus+"? (2 marks)",
  "Describe religious and non-religious beliefs about "+focus+". (5 marks)",
  "Explain two different perspectives on "+focus+". (8 marks)",
  "“"+focus+" is the most important issue for religious believers today.” Discuss this statement, using different viewpoints and sources of wisdom and authority. (15 marks"+(spag?" plus 3 SPaG marks":"")+")"
 ];
 const guidance=[
  "Award accurate, concise knowledge of the key concept.",
  "Describe relevant religious and non-religious views with clear development and appropriate terminology.",
  "Explain two distinct perspectives, showing how beliefs influence individuals, communities or society. Use appropriate sources of wisdom and authority.",
  "Develop a balanced AO2 evaluation using more than one perspective, relevant sources of wisdom and authority and a justified conclusion."+(spag?" This response carries up to 3 SPaG/specialist terminology marks, included in the 18-mark total.":"")
 ];
 return labels.map((label,index)=>q(id+"-"+label,title+" · Part ("+label+")",topic,marks[index],prompts[index],guidance[index],index===3&&spag?3:undefined));
}
function component1():OriginalMockBlueprint{
 const relationships=fourParts("eduqas-c125-c1-relationships","Issues of Relationships","Issues of Relationships","marriage, sexual relationships, gender roles, family responsibilities and equality",18,true);
 const life=fourParts("eduqas-c125-c1-life-death","Issues of Life and Death","Issues of Life and Death","creation, environmental responsibility, abortion, euthanasia, the value of human life and beliefs about death and the afterlife",15,false);
 return {id:"eduqas-gcse-rs-c125-short-component-1",title:"Religious Studies · Short Course Component 1: Religious, Philosophical and Ethical Studies",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies Short Course",specificationCode:"C125QT-U10",specificationReferenceUrl:REF,paperNumber:1,tier:"Not applicable",durationMinutes:60,maximumMarks:63,calculatorAllowed:false,topics:["Issues of Relationships","Issues of Life and Death"],questionTypes:["Written examination · 1 hour · 60 AO marks plus 3 SPaG/specialist terminology marks · 50% of Short Course","Both themes are compulsory: Issues of Relationships and Issues of Life and Death","Each theme follows (a) 2, (b) 5, (c) 8 and (d) 15 marks","The first extended response carries 3 SPaG marks, included in the 18-mark tariff"],sourceMaterial:[{title:"Relationships · key content",text:"Christian and Jewish views on family, marriage, cohabitation, adultery, divorce, contraception, same-sex relationships, gender equality and roles in worship and authority."},{title:"Life and Death · key content",text:"Christian, Jewish, Muslim, Hindu, Sikh and Buddhist views on creation, environmental stewardship, evolution, abortion, euthanasia, sanctity and quality of life, afterlife and funerals; Humanist and atheist perspectives."}],questions:[...relationships,...life]};
}
const christian={name:"Christianity",beliefs:"God's nature and the Trinity; creation; Jesus' incarnation, crucifixion, resurrection and salvation; scripture, sin, grace and the afterlife",sources:"Genesis 1–3; Exodus 7–14; Psalm 86:15; John 1, 3:16 and 10:30; Matthew 25:31–46; Luke 24:1–9; 1 Corinthians 15; the Lord's Prayer and Ten Commandments."};
function component2():OriginalMockBlueprint{
 const questions=fourParts("eduqas-c125-c2-christianity","Christianity · Beliefs and teachings","Christianity",christian.beliefs,18,true);
 return {id:"eduqas-gcse-rs-c125-short-component-2",title:"Religious Studies · Short Course Component 2: Study of Christianity",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies Short Course",specificationCode:"C125QT-U20",specificationReferenceUrl:REF,paperNumber:2,tier:"Not applicable",durationMinutes:35,maximumMarks:33,calculatorAllowed:false,topics:["Christian beliefs and teachings"],questionTypes:["Written examination · 35 minutes · 30 AO marks plus 3 SPaG/specialist terminology marks · 25% of Short Course","One compulsory question on Christian beliefs and teachings","Covers beliefs in Britain, nature of God, creation, Jesus Christ, salvation and the afterlife","The extended response carries 3 SPaG marks, included in the 18-mark tariff"],sourceMaterial:[{title:"Christianity · Sources of wisdom and authority",text:christian.sources}],questions};
}
const worldRoutes=faiths.map(faith=>fourParts("eduqas-c125-c3-"+faith.code,faith.name,faith.name,faith.beliefs,15,false));
function component3():OriginalMockBlueprint{
 return {id:"eduqas-gcse-rs-c125-short-component-3",title:"Religious Studies · Short Course Component 3: Study of a World Faith",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies Short Course",specificationCode:"C125QT-U30",specificationReferenceUrl:REF,paperNumber:3,tier:"Not applicable",durationMinutes:35,maximumMarks:30,calculatorAllowed:false,topics:faiths.map(f=>f.name),questionTypes:["Written examination · 35 minutes · 30 marks · 25% of Short Course","Answer the compulsory question for ONE world faith: Buddhism, Hinduism, Islam, Judaism or Sikhism","Beliefs and teachings only; no practices content in this Short Course component","No SPaG marks are allocated to Component 3"],optionalQuestionGroups:[{id:"eduqas-c125-short-world-faith",title:"Choose ONE world faith for Component 3",requiredCount:4,questionIds:worldRoutes.flat().map(q=>q.id),questionSets:worldRoutes.map(route=>route.map(q=>q.id))}],sourceMaterial:faiths.map(f=>({title:f.name+" · Sources of wisdom and authority",text:f.sources})),questions:worldRoutes.flat()};
}
export const EDUQAS_GCSE_RELIGIOUS_STUDIES_C125_SHORT_MOCKS:OriginalMockBlueprint[]=[component1(),component2(),component3()];
