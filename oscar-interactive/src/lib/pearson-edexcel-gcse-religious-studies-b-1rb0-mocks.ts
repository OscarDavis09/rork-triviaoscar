import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://qualifications.pearson.com/en/qualifications/edexcel-gcses/religious-studies-b-2016.html";
type Faith={code:string;name:string;beliefs:string;practice:string;sources:string;};
const faiths:Faith[]=[
 {code:"A",name:"Catholic Christianity",beliefs:"the Trinity, creation, incarnation, salvation, the Church, the soul and life after death",practice:"Mass, sacraments, prayer, pilgrimage, Catholic Social Teaching and the mission of the Church",sources:"Bible, Catechism of the Catholic Church, Magisterium, Apostolic Tradition and Vatican II."},
 {code:"B",name:"Christianity",beliefs:"the nature of God, creation, Jesus Christ, salvation, scripture and life after death",practice:"worship, prayer, baptism, Eucharist, festivals, pilgrimage and Christian service",sources:"Bible, Nicene Creed, Apostles' Creed, Church tradition and teachings of Jesus."},
 {code:"C",name:"Islam",beliefs:"Tawhid, Allah, prophethood, angels, holy books, Akhirah, al-Qadr and human responsibility",practice:"Five Pillars, Ten Obligatory Acts, Salah, Zakah, Sawm, Hajj, Jihad and festivals",sources:"Qur'an, Hadith, Sunnah, Tawhid and Sunni and Shi'a traditions."},
 {code:"D",name:"Buddhism",beliefs:"the Buddha, Dhamma, Four Noble Truths, Three Marks of Existence, karma, rebirth and Nirvana",practice:"meditation, puja, the Sangha, Five Precepts, festivals and Buddhist community life",sources:"Dhammapada, Four Noble Truths, Eightfold Path, Five Precepts and Theravada/Mahayana sources."},
 {code:"E",name:"Hinduism",beliefs:"Brahman, Bhagavan, Trimurti, atman, karma, samsara, moksha and dharma",practice:"puja, mandir worship, yoga, meditation, festivals, pilgrimage and duties",sources:"Vedas, Upanishads, Bhagavad Gita, Ramayana and Mahabharata."},
 {code:"F",name:"Judaism",beliefs:"the nature of God, covenant, Torah, Messiah, mitzvot and life after death",practice:"synagogue worship, Shabbat, prayer, keeping kosher, festivals and rites of passage",sources:"Torah, Tenakh, Talmud, Shema and covenant narratives in Genesis and Exodus."},
 {code:"G",name:"Sikhism",beliefs:"Ik Onkar, Waheguru, the Gurus, Guru Granth Sahib, karma, rebirth and liberation",practice:"seva, langar, Gurdwara, Five Ks, Amrit and Sikh festivals",sources:"Guru Granth Sahib, Mool Mantar and teachings of Guru Nanak."}
];
type Section={name:string;focus:string;};
const papers=[
 {number:1,code:"1",title:"Religion and Ethics",sections:[
  {name:"Beliefs",focus:"the nature of God, creation, the soul, life after death and sources of religious authority"},
  {name:"Marriage and the Family",focus:"marriage, sexual relationships, family, gender equality, roles and responsibilities"},
  {name:"Living the Religious Life",focus:"worship, prayer, festivals, rites of passage and religious identity"},
  {name:"Matters of Life and Death",focus:"abortion, euthanasia, sanctity of life, creation, environment and afterlife"}
 ]},
 {number:2,code:"2",title:"Religion, Peace and Conflict",sections:[
  {name:"Beliefs",focus:"the nature of God, creation, soul, life after death and religious authority"},
  {name:"Crime and Punishment",focus:"causes of crime, aims of punishment, forgiveness, justice and treatment of criminals"},
  {name:"Living the Religious Life",focus:"worship, prayer, festivals, rites of passage and religious identity"},
  {name:"Peace and Conflict",focus:"peace, justice, violence, war, terrorism, weapons of mass destruction and pacifism"}
 ]},
 {number:3,code:"3",title:"Religion, Philosophy and Social Justice",sections:[
  {name:"Beliefs",focus:"the nature of God, creation, soul, life after death and religious authority"},
  {name:"Philosophy of Religion",focus:"arguments for God's existence, revelation, miracles, religious experience and the problem of evil"},
  {name:"Living the Religious Life",focus:"worship, prayer, festivals, rites of passage and religious identity"},
  {name:"Equality",focus:"human rights, prejudice, discrimination, gender equality, wealth, poverty and social justice"}
 ]}
] as const;
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spag?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:marks<=5?"short":"long",...(spag?{spagMarks:spag}:{})};
}
function routeQuestions(paper:typeof papers[number],faith:Faith):OriginalMockQuestion[]{
 return paper.sections.flatMap((section,index)=>{
  const id="edx-1rb0-p"+paper.number+"-"+faith.code+"-s"+(index+1);
  const spag=index===0||index===2;
  const extended=spag?15:12;
  const marks=[3,4,5,extended];
  const prompts=[
   "Outline three religious teachings or beliefs connected with "+section.focus+". (3 marks)",
   "Explain one religious teaching or practice connected with "+section.focus+" from the perspective of "+faith.name+". (4 marks)",
   "Explain two ways in which "+section.focus+" influences "+faith.name+" believers. (5 marks)",
   "“"+section.focus+" is the most important issue for "+faith.name+" believers.” Evaluate this statement. Refer to sources of wisdom and authority and reach a justified conclusion. (12 marks"+(spag?" plus 3 SPaG marks":"")+")"
  ];
  const guidance=[
   "Award accurate, relevant knowledge and specialist terminology.",
   "Explain one relevant teaching or practice with clear development.",
   "Explain two distinct influences, supported with appropriate religious detail.",
   "Evaluate the statement with a balanced argument, accurate sources of wisdom and authority, alternative viewpoints and a justified conclusion."+(spag?" This extended response carries 3 SPaG marks, included in the 15-mark total.":"")
  ];
  return ["a","b","c","d"].map((part,partIndex)=>q(id+"-"+part,"Question "+(index+1)+" · "+section.name+" · Part ("+part+")",section.name,marks[partIndex],prompts[partIndex],guidance[partIndex],partIndex===3&&spag?3:undefined));
 });
}
function buildPaper(paper:typeof papers[number]):OriginalMockBlueprint{
 const routes=faiths.map(faith=>routeQuestions(paper,faith));
 return {id:"pearson-edexcel-gcse-rs-b-1rb0-paper-"+paper.number,title:"Religious Studies B · Paper "+paper.number+": "+paper.title,qualification:"GCSE",board:"Pearson Edexcel",subject:"Religious Studies B",specificationCode:"1RB0/"+paper.code+"A–"+paper.code+"G",specificationReferenceUrl:REF,paperNumber:paper.number,tier:"Not applicable",durationMinutes:105,maximumMarks:102,calculatorAllowed:false,topics:paper.sections.map(section=>section.name),questionTypes:["Written examination · 1 hour 45 minutes · 102 marks · 50% of qualification","One religion selected from seven options: Catholic Christianity, Christianity, Islam, Buddhism, Hinduism, Judaism or Sikhism","Four compulsory questions covering the four content sections for the selected Area of Study","Each question has parts (a) 3, (b) 4, (c) 5 and (d) 12 marks","Two extended responses carry 3 SPaG marks each","Full qualification: choose two of the three Areas of Study, using different religions; Catholic Christianity and Christianity cannot be combined"],optionalQuestionGroups:[{id:"1rb0-paper-"+paper.number+"-religion",title:"Choose ONE religion for this paper",requiredCount:16,questionIds:routes.flat().map(question=>question.id),questionSets:routes.map(route=>route.map(question=>question.id))}],sourceMaterial:faiths.map(faith=>({title:faith.name+" · Sources of wisdom and authority",text:faith.sources})),questions:routes.flat()};
}
export const PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_MOCKS:OriginalMockBlueprint[]=papers.map(buildPaper);
export const PEARSON_EDEXCEL_GCSE_RELIGIOUS_STUDIES_B_1RB0_RULES={
 required:"Students choose two of the three Areas of Study. Each selected paper must use a different religion.",
 prohibited:"Catholic Christianity and Christianity cannot be combined as the two religions.",
 areas:["Paper 1: Religion and Ethics","Paper 2: Religion, Peace and Conflict","Paper 3: Religion, Philosophy and Social Justice"]
} as const;
