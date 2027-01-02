import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://www.aqa.org.uk/subjects/politics/a-level/politics-7152/specification/specification-at-a-glance";
type Idea={code:string;name:string;debate:string;thinkers:string;};
const core:Idea[]=[
 {code:"lib",name:"Liberalism",debate:"the nature of the individual, freedom, the state, equality and the economy",thinkers:"John Locke, John Stuart Mill, Mary Wollstonecraft, John Rawls and Betty Friedan"},
 {code:"con",name:"Conservatism",debate:"human nature, organic society, authority, tradition, the state, the economy and the nation",thinkers:"Thomas Hobbes, Edmund Burke, Michael Oakeshott, Ayn Rand and Roger Scruton"},
 {code:"soc",name:"Socialism",debate:"collectivism, class, equality, common ownership, the state, revolution and social democracy",thinkers:"Karl Marx, Friedrich Engels, Beatrice Webb, Rosa Luxemburg and Anthony Crosland"}
];
const other:Idea[]=[
 {code:"ana",name:"Anarchism",debate:"the rejection of imposed authority, the state, human nature, freedom, equality and alternative forms of organisation",thinkers:"William Godwin, Pierre-Joseph Proudhon, Mikhail Bakunin, Peter Kropotkin and Emma Goldman"},
 {code:"eco",name:"Ecologism",debate:"ecological thinking, environmental limits, sustainability, deep and shallow ecology, and the relationship between humanity and nature",thinkers:"Aldo Leopold, Rachel Carson, E. F. Schumacher, Murray Bookchin and Arne Naess"},
 {code:"fem",name:"Feminism",debate:"patriarchy, gender, equality, difference, intersectionality, the state, the economy and methods of achieving liberation",thinkers:"Mary Wollstonecraft, Simone de Beauvoir, Kate Millett, Sheila Rowbotham and bell hooks"},
 {code:"mul",name:"Multiculturalism",debate:"diversity, identity, minority rights, toleration, recognition, integration and the limits of liberal neutrality",thinkers:"Isaiah Berlin, Charles Taylor, Will Kymlicka, Bhikhu Parekh and Tariq Modood"},
 {code:"nat",name:"Nationalism",debate:"the nation, national identity, self-determination, sovereignty, internationalism, liberal nationalism and chauvinism",thinkers:"Jean-Jacques Rousseau, Giuseppe Mazzini, Johann Gottfried Herder, Charles Maurras and Marcus Garvey"}
];
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string):OriginalMockQuestion{return {id,title,topic,marks,prompt,guidance,type:marks===9?"short":"long"};}
function paper12(paper:1|2):OriginalMockBlueprint{
 const uk=paper===1;
 const id="aqa-7152-paper-"+paper;
 const shortTopics=uk?[
  ["The UK constitution","Explain and analyse three ways in which the uncodified nature of the UK constitution affects the operation of government."],
  ["The Prime Minister and executive","Explain and analyse three sources of power available to the UK prime minister."],
  ["Pressure groups and democracy","Explain and analyse three ways in which pressure groups seek to influence public policy."]
 ]:[
  ["The US presidency","Explain and analyse three formal or informal powers of the US president."],
  ["Congress and representation","Explain and analyse three ways in which Congress can check the power of the president."],
  ["Comparative political theory","Explain and analyse three ways rational theory can be used to compare the relationship between the US president and Congress with the UK prime minister and Parliament."]
 ];
 const essays=uk?[
  ["The British constitution","‘The UK constitution provides an effective system of checks and balances.’ Analyse and evaluate this statement."],
  ["Elections and political parties","‘The first-past-the-post electoral system benefits democracy in the UK.’ Analyse and evaluate this statement."]
 ]:[
  ["US and UK constitutions","‘The US and UK constitutions are equally effective at limiting executive power.’ Analyse and evaluate this statement, making explicit comparisons."],
  ["Rights and pressure groups","‘Pressure groups are more effective at protecting civil rights in the USA than in the UK.’ Analyse and evaluate this statement, making explicit comparisons."]
 ];
 const questions:OriginalMockQuestion[]=[
  ...shortTopics.map((item,index)=>q(id+"-section-a-q"+(index+1),"Section A · Question "+(index+1),item[0],9,item[1]+" (9 marks)","Explain and analyse at least three distinct points. Demonstrate accurate knowledge, use appropriate political vocabulary and support each point with relevant contemporary or historical examples.")),
  q(id+"-section-b-extract","Section B · Question 4 · Extract-based essay",uk?"UK elections and party representation":"US government and political accountability",25,uk?"Analyse, evaluate and compare the arguments in the two extracts about the effects of first-past-the-post on representation and the party system in the UK. (25 marks)":"Analyse, evaluate and compare the arguments in the two extracts about whether political polarisation has weakened the effectiveness of Congress. (25 marks)","Analyse both extracts accurately, compare their arguments, use relevant political knowledge and examples, evaluate the perspectives and develop a balanced, sustained judgement. This is a 25-mark extract-based essay."),
  q(id+"-section-c-q5","Section C · Question 5",essays[0][0],25,essays[0][1]+" (25 marks)","Develop a sustained, balanced argument with accurate evidence, analysis and evaluation. Address counterarguments and reach a substantiated conclusion."),
  q(id+"-section-c-q6","Section C · Question 6",essays[1][0],25,essays[1][1]+" (25 marks)","Develop a sustained, balanced argument with accurate evidence, analysis and evaluation. Address counterarguments and reach a substantiated conclusion.")
 ];
 const extracts=uk?[
  {title:"Extract A · electoral representation",text:"Original constructed practice extract, not a quotation from a real publication: First-past-the-post can produce a clear constituency link and make it easier for voters to identify which representative is accountable. It can also give a party with a workable share of the vote the opportunity to form a government and implement a programme. However, the translation of votes into seats is uneven, and the system can leave smaller parties with substantial support but few MPs."},
  {title:"Extract B · proportionality and party competition",text:"Original constructed practice extract, not a quotation from a real publication: A representative democracy should reflect the range of political preferences expressed by voters. Where a party wins a large majority of seats on a minority of votes, the result can exaggerate its mandate and weaken the perceived legitimacy of Parliament. Proportional systems may represent voters more fairly, although they can produce coalition bargaining and make it harder to assign responsibility for government decisions."}
 ]:[
  {title:"Extract A · institutional checks",text:"Original constructed practice extract, not a quotation from a real publication: The separation of powers gives Congress tools to investigate the executive, scrutinise appointments, control spending and legislate independently. These powers can restrain presidential action even when the president has strong public support. The system is not designed to make agreement easy; it is designed to prevent one institution from exercising unchecked authority."},
  {title:"Extract B · polarisation and gridlock",text:"Original constructed practice extract, not a quotation from a real publication: Partisan polarisation can turn institutional checks into instruments of obstruction. When legislators prioritise party advantage over compromise, oversight may become selective and essential legislation can stall. Formal constitutional powers remain available, but their effectiveness depends on political incentives, leadership and a willingness to defend institutional responsibilities."}
 ];
 return {id,title:"A-level Politics · Paper "+paper+": "+(uk?"Government and Politics of the UK":"Government and Politics of the USA and Comparative Politics"),qualification:"A-level",board:"AQA",subject:"Politics",specificationCode:"7152/"+paper,specificationReferenceUrl:REF,paperNumber:paper,tier:"Not applicable",durationMinutes:120,maximumMarks:77,calculatorAllowed:false,
 topics:uk?["The UK constitution","Parliament","The Prime Minister and executive","The judiciary","Devolution","Elections and referendums","Political parties","Voting behaviour and the media","Pressure groups and rights"]:["The US Constitution","Congress","The presidency","The Supreme Court and civil rights","Elections and political parties","Voting behaviour and participation","Pressure groups","Comparative theories of government"],
 questionTypes:["Written examination · 2 hours · 77 marks · 33⅓% of A-level","Section A: answer all THREE 9-mark explain-and-analyse questions (27 marks).","Section B: answer the compulsory 25-mark extract-based question (25 marks). Two original constructed practice extracts are supplied.","Section C: answer ONE of TWO 25-mark essay questions (25 marks).",...(uk?[]:["Paper 2 comparative essay questions require explicit comparison between UK and US government and politics."])],
 optionalQuestionGroups:[{id:id+"-choose-one-section-c",title:"Section C · Choose ONE essay question",requiredCount:1,questionIds:[id+"-section-c-q5",id+"-section-c-q6"]}],
 sourceMaterial:extracts,questions
 };
}
function paper3(coreIdea:Idea,otherIdea:Idea):OriginalMockBlueprint{
 const id="aqa-7152-paper-3-"+coreIdea.code+"-"+otherIdea.code;
 const short=[
  q(id+"-short-lib","Section A · Question 1 · Liberalism","Liberalism",9,"Explain and analyse three ways in which liberal thinkers understand individual freedom. (9 marks)","Explain three distinct liberal views using relevant thinkers such as Locke, Mill, Wollstonecraft, Rawls or Friedan. Analyse differences between classical and modern liberalism."),
  q(id+"-short-con","Section A · Question 2 · Conservatism","Conservatism",9,"Explain and analyse three ways in which conservative thinkers understand society and the state. (9 marks)","Explain three distinct conservative arguments using relevant thinkers such as Hobbes, Burke, Oakeshott, Rand or Scruton. Analyse traditional, one-nation and New Right approaches."),
  q(id+"-short-soc","Section A · Question 3 · Socialism","Socialism",9,"Explain and analyse three ways in which socialist thinkers understand equality. (9 marks)","Explain three distinct socialist approaches using relevant thinkers such as Marx, Engels, Webb, Luxemburg or Crosland. Analyse revolutionary, evolutionary and social-democratic approaches.")
 ];
 const extractFocus="the nature of "+coreIdea.name.toLowerCase()+" and its understanding of "+coreIdea.debate;
 const extract=q(id+"-extract","Section B · Question 4 · Core ideology extract-based essay",coreIdea.name,25,"Analyse, evaluate and compare the arguments in the two extracts about "+extractFocus+". Refer to the relevant thinkers you have studied. (25 marks)","Compare the arguments in the constructed extracts, explain their ideological context, use accurate knowledge of the relevant thinkers ("+coreIdea.thinkers+"), and evaluate the strengths and limitations of each perspective before reaching a substantiated judgement.");
 const extracts=coreIdea.code==="lib"?[
  {title:"Extract A · John Stuart Mill · Liberalism",text:"Original practice paraphrase of Mill's liberal argument, not a direct quotation: Individual liberty and individuality should be protected because people need freedom to develop their own capacities and pursue different ways of life. Coercion is justified only to prevent harm to others, while majority opinion can become oppressive if it silences minorities."},
  {title:"Extract B · John Rawls · Liberalism",text:"Original practice paraphrase of Rawls's liberal argument, not a direct quotation: A just society should secure equal basic liberties and fair equality of opportunity. Social and economic inequalities require justification and are acceptable only when institutions work to the greatest benefit of the least advantaged."}
 ]:coreIdea.code==="con"?[
  {title:"Extract A · Edmund Burke · Conservatism",text:"Original practice paraphrase of Burke's conservative argument, not a direct quotation: Political society is an inherited partnership linking past, present and future generations. Institutions and traditions embody accumulated experience, so rapid abstract reconstruction risks destroying forms of order that cannot easily be replaced."},
  {title:"Extract B · Ayn Rand · Conservatism",text:"Original practice paraphrase of Rand's individualist New Right argument, not a direct quotation: Individual rights and rational self-interest should be protected from coercive collectivism. The state should be limited to protecting individuals from force and fraud, while voluntary exchange and free markets allow people to pursue their own purposes."}
 ]:[
  {title:"Extract A · Karl Marx · Socialism",text:"Original practice paraphrase of Marx's socialist argument, not a direct quotation: Capitalist society is structured by class conflict and the exploitation of labour. Political and economic institutions protect the power of the owning class, so meaningful emancipation requires collective control of production and a transformation of class relations."},
  {title:"Extract B · Anthony Crosland · Socialism",text:"Original practice paraphrase of Crosland's revisionist socialist argument, not a direct quotation: Modern capitalism has changed and public ownership is not the only route to greater equality. Democratic government can use taxation, welfare, public services and economic management to reduce class inequalities while preserving a mixed economy."}
 ];
 const essays=[
  q(id+"-essay-a","Section C · Question 5 · "+otherIdea.name,otherIdea.name,25,"‘"+otherIdea.name+" offers a convincing account of "+otherIdea.debate+".’ Analyse and evaluate this statement with reference to the thinkers you have studied. (25 marks)","Develop a sustained argument using relevant thinkers ("+otherIdea.thinkers+"), compare competing strands within the ideology, evaluate counterarguments and reach a justified conclusion."),
  q(id+"-essay-b","Section C · Question 6 · "+otherIdea.name,otherIdea.name,25,"‘The ideas of "+otherIdea.name.toLowerCase()+" have limited relevance to contemporary politics.’ Analyse and evaluate this statement with reference to the thinkers you have studied. (25 marks)","Evaluate the continuing relevance of the ideology, use precise examples and thinkers ("+otherIdea.thinkers+"), compare alternative interpretations and reach a reasoned conclusion.")
 ];
 return {id,title:"A-level Politics · Paper 3: Political Ideas · "+coreIdea.name+" extract / "+otherIdea.name+" essay option",qualification:"A-level",board:"AQA",subject:"Politics",specificationCode:"7152/3",specificationReferenceUrl:REF,paperNumber:3,tier:"Not applicable",durationMinutes:120,maximumMarks:77,calculatorAllowed:false,
 topics:["Liberalism","Conservatism","Socialism",coreIdea.name,otherIdea.name],questionTypes:["Written examination · 2 hours · 77 marks · 33⅓% of A-level","Section A: answer all THREE 9-mark questions on Liberalism, Conservatism and Socialism (27 marks).","Section B: compulsory 25-mark extract-based essay on "+coreIdea.name+" (25 marks); two original constructed practice extracts are supplied.","Section C: choose ONE of TWO 25-mark essays on "+otherIdea.name+" (25 marks).","This practice route fixes the Section B core-ideology extract and Section C non-core ideology to create a complete 77-mark mock."],
 optionalQuestionGroups:[{id:id+"-choose-one-section-c",title:"Section C · Choose ONE "+otherIdea.name+" essay",requiredCount:1,questionIds:essays.map(e=>e.id)}],
 sourceMaterial:extracts,questions:[...short,extract,...essays]};
}
export const AQA_ALEVEL_POLITICS_7152_PAPER_1=[paper12(1)];
export const AQA_ALEVEL_POLITICS_7152_PAPER_2=[paper12(2)];
export const AQA_ALEVEL_POLITICS_7152_PAPER_3=core.flatMap(c=>other.map(o=>paper3(c,o)));
export const AQA_ALEVEL_POLITICS_FULL_MOCKS=[...AQA_ALEVEL_POLITICS_7152_PAPER_1,...AQA_ALEVEL_POLITICS_7152_PAPER_2,...AQA_ALEVEL_POLITICS_7152_PAPER_3];
export const AQA_ALEVEL_POLITICS_7152_RULES={paperStructure:"All three papers are compulsory. Each is 2 hours, 77 marks and worth one third of the A-level.",paper1:"Government and politics of the UK: three compulsory 9-mark questions, one compulsory 25-mark extract question and one of two 25-mark essays.",paper2:"Government and politics of the USA and comparative politics: three compulsory 9-mark questions, one compulsory 25-mark US extract question and one of two 25-mark comparative essays.",paper3:"Political ideas: three compulsory 9-mark questions on Liberalism, Conservatism and Socialism, one 25-mark extract question on a core ideology, and one of two 25-mark essays on the selected non-core ideology.",coreIdeologies:core.map(i=>i.name),otherIdeologies:other.map(i=>i.name)} as const;
