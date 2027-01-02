import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://www.eduqas.co.uk/qualifications/religious-studies-gcse/";
type Faith={code:string;name:string;belief:string;practice:string;sources:string};
const christian:Faith={code:"christian",name:"Christianity",belief:"the nature of God, the Trinity, creation, Jesus Christ, salvation and the afterlife",practice:"worship, prayer, sacraments, pilgrimage, festivals and the worldwide Church",sources:"Genesis 1–3; Exodus 7–14; Psalm 86:15; John 1, 3:16, 10:30; Matthew 25:31–46; Luke 24:1–9; 1 Corinthians 15; the Lord's Prayer and the Ten Commandments."};
const faiths:Faith[]=[
 {code:"01",name:"Buddhism",belief:"the Buddha, Four Noble Truths, Three Marks of Existence, Eightfold Path, karma, rebirth and Nirvana",practice:"meditation, puja, temples, devotional practices, death and mourning, Wesak and Kathina",sources:"Dhammapada; Four Noble Truths; Eightfold Path; Five Precepts; Nagasena and the Chariot; Theravada and Mahayana interpretations."},
 {code:"02",name:"Hinduism",belief:"Brahman, Bhagavan, Trimurti, atman, karma, samsara, moksha, dharma and the four aims of life",practice:"puja, worship and meditation, mandir, Diwali, Holi, pilgrimage to Varanasi and social concern",sources:"Vedas; Upanishads; Bhagavad Gita; Ramayana; Mahabharata; ahimsa, dharma, karma and moksha; Vaishnava and Shaiva views."},
 {code:"03",name:"Islam",belief:"Tawhid, Allah, prophethood, angels, Akhirah, al-Qadr, human freedom and the foundations of faith",practice:"Five Pillars, Ten Obligatory Acts, Jihad, Id-ul-Fitr, Id-ul-Adha, Ashura and the Night of Power",sources:"Qur'an and Hadith; Tawhid; Qur'an 3:18, 2:136, 2:285; Five Pillars; Ten Obligatory Acts; Sunni and Shi'a perspectives."},
 {code:"04",name:"Judaism",belief:"the nature of God, Shekinah, Messiah, covenant, Torah, mitzvot and life after death",practice:"synagogue worship, Shabbat, prayer, keeping kosher, festivals, rites of passage and community",sources:"Torah, Tenakh, Talmud, Shema, covenant narratives in Genesis and Exodus, and Orthodox and Reform interpretations."},
 {code:"05",name:"Sikhism",belief:"Ik Onkar, Waheguru, the Gurus, Guru Granth Sahib, karma, rebirth, liberation and equality",practice:"seva, langar, Gurdwara, Five Ks, Amrit, festivals and Sikh ceremonies",sources:"Guru Granth Sahib; Mool Mantar; teachings of Guru Nanak; Ik Onkar; seva; langar and the Five Ks."}
];
type Theme={code:string;name:string;concepts:[string,string,string]};
const themes:Theme[]=[
 {code:"1",name:"Issues of Relationships",concepts:["adultery, divorce and cohabitation","commitment, contraception and gender equality","responsibilities and roles in marriage, family and sexual relationships"]},
 {code:"2",name:"Issues of Life and Death",concepts:["abortion, euthanasia and the sanctity of life","stewardship, creation and the origin and value of human life","heaven, hell, resurrection, judgement and life after death"]},
 {code:"3",name:"Issues of Good and Evil",concepts:["goodness, evil and suffering","natural evil, moral evil and the problem of evil","crime, punishment, forgiveness and justice"]},
 {code:"4",name:"Issues of Human Rights",concepts:["human rights, personal conviction and freedom of expression","prejudice, discrimination and extremism","poverty, wealth, racial equality and social justice"]}
];
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spag?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:marks<=5?"short":"long",...(spag?{spagMarks:spag}:{})};
}
function parts(id:string,title:string,topic:string,focus:string,spag:boolean):OriginalMockQuestion[]{
 const marks=[2,5,8,spag?21:15];
 const labels=["a","b","c","d"];
 const prompts=[
  "What is meant by the key term connected with "+focus+"? (2 marks)",
  "Describe relevant religious and non-religious beliefs about "+focus+". (5 marks)",
  "Explain two different perspectives on "+focus+". (8 marks)",
  "“"+focus+" is the most important issue for religious believers today.” Discuss this statement, using different viewpoints and sources of wisdom and authority. (15 marks"+(spag?" plus 6 SPaG marks":"")+")"
 ];
 const guidance=[
  "Award accurate, concise knowledge of the key concept.",
  "Describe relevant religious and non-religious views with clear development and appropriate terminology.",
  "Explain two distinct perspectives, showing how beliefs influence individuals, communities or society. Use appropriate sources of wisdom and authority.",
  "Develop a balanced AO2 evaluation using more than one perspective, relevant sources of wisdom and authority and a justified conclusion."+(spag?" The first extended response carries up to 6 SPaG/specialist terminology marks, included in the 21-mark total.":"")
 ];
 return labels.map((label,index)=>q(id+"-"+label,title+" · Part ("+label+")",topic,marks[index],prompts[index],guidance[index],index===3&&spag?6:undefined));
}
function component1():OriginalMockBlueprint{
 const questions=themes.flatMap((theme,index)=>parts("eduqas-c120-a-c1-t"+theme.code,theme.name,theme.name,theme.concepts.join("; "),index===0));
 return {id:"eduqas-gcse-rs-c120-route-a-component-1",title:"Religious Studies · Route A Component 1: Religious, Philosophical and Ethical Studies in the Modern World",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies",specificationCode:"C120U10",specificationReferenceUrl:REF,paperNumber:1,tier:"Not applicable",durationMinutes:120,maximumMarks:126,calculatorAllowed:false,topics:themes.map(t=>t.name),questionTypes:["Written examination · 2 hours · 120 AO marks plus 6 SPaG/specialist terminology marks · 50% of qualification","All four themes are compulsory: Relationships; Life and Death; Good and Evil; Human Rights","Each theme follows (a) 2, (b) 5, (c) 8 and (d) 15 marks","The first extended response carries the 6 SPaG marks; the total is 126","Consider at least two religious traditions and non-religious perspectives where specified"],sourceMaterial:[{title:"Component 1 · Themes and concepts",text:"Relationships: adultery, divorce, cohabitation, commitment, contraception, gender equality, responsibilities and roles. Life and Death: abortion, euthanasia, stewardship, origin and value of human life, death and afterlife. Good and Evil: goodness, evil, suffering, crime, punishment, forgiveness and justice. Human Rights: censorship, discrimination, extremism, personal conviction, prejudice, poverty and social justice."}],questions};
}
function religionQuestions(faith:Faith,component:"2"|"3"):OriginalMockQuestion[]{
 const id="eduqas-c120-route-a-c"+component+"-"+faith.code;
 const topics=[faith.belief,faith.practice];
 return topics.flatMap((topic,index)=>parts(id+"-q"+(index+1),faith.name+" · "+(index===0?"Beliefs and teachings":"Practices"),topic,topic,index===0&&component==="2"));
}
function component2():OriginalMockBlueprint{
 const questions=religionQuestions(christian,"2");
 return {id:"eduqas-gcse-rs-c120-route-a-component-2",title:"Religious Studies · Route A Component 2: Study of Christianity",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies",specificationCode:"C120U20",specificationReferenceUrl:REF,paperNumber:2,tier:"Not applicable",durationMinutes:60,maximumMarks:66,calculatorAllowed:false,topics:["Christian beliefs and teachings","Christian practices"],questionTypes:["Written examination · 1 hour · 60 AO marks plus 6 SPaG/specialist terminology marks · 25% of qualification","All questions are compulsory","Beliefs and teachings: nature of God, creation, Jesus Christ, salvation and afterlife","Practices: worship, prayer, sacraments, pilgrimage, festivals, Church in Britain and worldwide Church","The first extended response carries 6 SPaG marks"],sourceMaterial:[{title:"Christianity · Sources of wisdom and authority",text:christian.sources}],questions};
}
const worldRoutes=faiths.map(faith=>religionQuestions(faith,"3"));
function component3():OriginalMockBlueprint{
 return {id:"eduqas-gcse-rs-c120-route-a-component-3",title:"Religious Studies · Route A Component 3: Study of a World Faith",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies",specificationCode:"C120U30",specificationReferenceUrl:REF,paperNumber:3,tier:"Not applicable",durationMinutes:60,maximumMarks:60,calculatorAllowed:false,topics:faiths.map(f=>f.name),questionTypes:["Written examination · 1 hour · 60 marks · 25% of qualification","Answer the compulsory questions for ONE world faith: Buddhism, Hinduism, Islam, Judaism or Sikhism","Each option assesses beliefs and teachings and religious practices","No SPaG marks are allocated to Component 3"],optionalQuestionGroups:[{id:"eduqas-c120-route-a-world-faith",title:"Choose ONE world faith for Component 3",requiredCount:8,questionIds:worldRoutes.flat().map(q=>q.id),questionSets:worldRoutes.map(route=>route.map(q=>q.id))}],sourceMaterial:faiths.map(f=>({title:f.name+" · Sources of wisdom and authority",text:f.sources})),questions:worldRoutes.flat()};
}
export const EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_A_MOCKS:OriginalMockBlueprint[]=[component1(),component2(),component3()];
