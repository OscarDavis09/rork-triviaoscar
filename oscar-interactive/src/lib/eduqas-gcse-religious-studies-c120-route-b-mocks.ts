import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://www.eduqas.co.uk/qualifications/religious-studies-gcse/";
type Theme={name:string;focus:string;detail:string;sources:string;};
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,spag?:number):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type:marks<=5?"short":"long",...(spag?{spagMarks:spag}:{})};
}
function themeQuestions(id:string,theme:Theme,first:boolean):OriginalMockQuestion[]{
 const marks=[5,10,15,first?21:15];
 const parts=["a","b","c","d"];
 const prompts=[
  "Outline key Catholic beliefs about "+theme.focus+". (5 marks)",
  "Explain two Catholic teachings about "+theme.focus+", referring to relevant sources of wisdom and authority. (10 marks)",
  "Explain how "+theme.detail+" influences Catholic beliefs and practice. (15 marks)",
  "“"+theme.focus+" is the most important issue for Catholic Christians.” Discuss this statement, considering alternative Christian, Jewish and non-religious viewpoints. (15 marks"+(first?" plus 6 SPaG marks":"")+")"
 ];
 const guidance=[
  "Demonstrate accurate knowledge of the specified Catholic teaching and use relevant specialist terminology.",
  "Explain two distinct teachings, developing the reasoning and applying relevant scripture, Church teaching or theologians.",
  "Develop a coherent explanation of the topic's significance for Catholic belief, worship, ethics or lived experience, using relevant sources.",
  "Evaluate the statement with a balanced argument, compare relevant Catholic and alternative viewpoints, use sources of wisdom and authority and reach a justified conclusion."+(first?" This extended response carries up to 6 SPaG/specialist terminology marks, included in the 21-mark total.":"")
 ];
 return parts.map((part,index)=>q(id+"-"+part,theme.name+" · Part ("+part+")",theme.name,marks[index],prompts[index],guidance[index],first&&index===3?6:undefined));
}
const foundationalThemes:Theme[]=[
 {name:"Origins and Meaning",focus:"origins and meaning of the universe and human life",detail:"creation ex nihilo, imago Dei, Genesis creation narratives, evolution and the relationship between scientific and Catholic accounts",sources:"Genesis 1:1–2:3 and 2:4–24; St Augustine, Confessions XII.7; St Catherine of Siena; Pope John Paul II's 1996 message on evolution; Brian Cox; Charles Darwin; Richard Dawkins; Michelangelo's Creation of Adam; San Clemente mosaic; Gaudium et Spes 29 and 78; CAFOD and SVP."},
 {name:"Good and Evil",focus:"the origins and nature of good and evil and the problem of suffering",detail:"Original Sin, evil as privation, natural and moral evil, free will, the Trinity, Incarnation, Natural Law, conscience and Christ's suffering",sources:"St Augustine, Enchiridion 3.11 and De Trinitate 8.10; Isaiah 53; John 1:1–18; Philippians 2:5–11; Matthew 5–7; St John Paul II, Salvifici Doloris 13 and 23; Michelangelo's Pieta; Lourdes and the Rosary."}
];
const appliedThemes:Theme[]=[
 {name:"Life and Death",focus:"Catholic beliefs about life, death and the afterlife",detail:"the sanctity and quality of life, palliative care, assisted suicide, euthanasia, resurrection, heaven, hell, purgatory and the Magisterium",sources:"1 Corinthians 15; Matthew 18:21–35; Luke 16:19–31; 1 Corinthians 3:11–15; Evangelium Vitae 65; Second Vatican Council documents; Catholic teaching on palliative care and the dignity of human life."},
 {name:"Sin and Forgiveness",focus:"sin, forgiveness, reconciliation and salvation",detail:"the nature and consequences of sin, conscience, repentance, confession, penance, absolution, reconciliation and God's mercy",sources:"The Gospels, Lord's Prayer, Matthew 6:12 and 18:21–22; Luke 15; John 20:22–23; Catholic teaching on the Sacrament of Reconciliation, grace, repentance and forgiveness."}
];
function buildTheologyPaper(component:"1"|"2",themes:Theme[]):OriginalMockBlueprint{
 const questions=themes.flatMap((theme,index)=>themeQuestions("eduqas-c120-route-b-c"+component+"-"+index,theme,index===0));
 const title=component==="1"?"Foundational Catholic Theology":"Applied Catholic Theology";
 return {id:"eduqas-gcse-rs-c120-route-b-component-"+component,title:"Religious Studies · Route B Component "+component+": "+title,qualification:"GCSE",board:"Eduqas",subject:"Religious Studies Route B",specificationCode:"C120RB-C"+component,specificationReferenceUrl:REF,paperNumber:Number(component),tier:"Not applicable",durationMinutes:90,maximumMarks:96,calculatorAllowed:false,topics:themes.map(t=>t.name),questionTypes:["Written examination · 1 hour 30 minutes · 90 AO marks plus 6 SPaG/specialist terminology marks · 37.5% of qualification","All questions are compulsory across both themes","Each theme follows (a) 5, (b) 10, (c) 15 and (d) 15 marks","The first extended response carries the 6 SPaG marks; total paper tariff is 96","Responses should apply Catholic teaching and compare alternative Christian, Jewish and non-religious perspectives where relevant"],sourceMaterial:themes.map(t=>({title:t.name+" · Sources of wisdom and authority",text:t.sources})),questions};
}
const judaism:Theme={name:"Study of Judaism",focus:"Jewish beliefs, teachings and practices",detail:"the nature of God, covenant, Torah, mitzvot, synagogue worship, Shabbat, festivals and Jewish identity",sources:"Torah, Tenakh, Talmud, Shema (Deuteronomy 6:4–9), Genesis 12 and 17, Exodus 20, Orthodox and Reform Jewish interpretations."};
function judaismQuestions():OriginalMockQuestion[]{
 const id="eduqas-c120-route-b-c3-judaism";
 const topics=["Jewish beliefs and teachings","Jewish practices"];
 const prompts=[
  ["What is meant by the Jewish belief in covenant? (2 marks)","Describe Jewish beliefs about the nature of God and the Messiah. (5 marks)","Explain two ways in which the Torah and mitzvot influence Jewish life. (8 marks)","“The covenant is the most important Jewish belief.” Discuss this statement. (15 marks)"],
  ["What is meant by Shabbat? (2 marks)","Describe the importance of synagogue worship and prayer in Judaism. (5 marks)","Explain two ways in which Jewish festivals and rites of passage strengthen identity. (8 marks)","“Jewish identity is expressed most clearly through religious practice.” Discuss this statement. (15 marks)"]
 ];
 const guidance=[
  ["Award accurate knowledge of covenant and its meaning.","Describe relevant Jewish teachings, using accurate specialist terms and sources.","Explain two distinct influences, referring to Torah, mitzvot and Orthodox/Reform perspectives where relevant.","Evaluate the claim using balanced arguments, Jewish sources of wisdom and authority and a justified conclusion."],
  ["Award accurate knowledge of Shabbat as the Jewish day of rest.","Describe synagogue worship and prayer with accurate details such as the Torah, bimah, aron hakodesh, minyan and Amidah.","Explain two distinct ways that festivals or rites of passage shape identity, community and religious commitment.","Evaluate the claim with balanced arguments, relevant sources and a justified conclusion."]
 ];
 const questions:OriginalMockQuestion[]=[];
 topics.forEach((topic,index)=>{
  const marks=[2,5,8,15];
  ["a","b","c","d"].forEach((part,j)=>questions.push(q(id+"-"+index+"-"+part,"Judaism · "+topic+" · Part ("+part+")",topic,marks[j],prompts[index][j],guidance[index][j])));
 });
 return questions;
}
function component3():OriginalMockBlueprint{
 return {id:"eduqas-gcse-rs-c120-route-b-component-3",title:"Religious Studies · Route B Component 3: Study of Judaism",qualification:"GCSE",board:"Eduqas",subject:"Religious Studies Route B",specificationCode:"C120RB-C3",specificationReferenceUrl:REF,paperNumber:3,tier:"Not applicable",durationMinutes:60,maximumMarks:60,calculatorAllowed:false,topics:["Jewish beliefs and teachings","Jewish practices"],questionTypes:["Written examination · 1 hour · 60 marks · 25% of qualification","All questions are compulsory","Study of Judaism: beliefs, teachings and practices","No SPaG marks are allocated to Component 3"],sourceMaterial:[{title:"Judaism · Sources of wisdom and authority",text:judaism.sources}],questions:judaismQuestions()};
}
export const EDUQAS_GCSE_RELIGIOUS_STUDIES_C120_ROUTE_B_MOCKS:OriginalMockBlueprint[]=[buildTheologyPaper("1",foundationalThemes),buildTheologyPaper("2",appliedThemes),component3()];
