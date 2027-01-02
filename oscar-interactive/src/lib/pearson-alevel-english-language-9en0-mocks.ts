import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const reference="https://qualifications.pearson.com/content/dam/pdf/A%20Level/English%20Language/2015/Specification%20and%20sample%20assessment/AS-EnglishLanguage-Spec.pdf";
const q=(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string):OriginalMockQuestion=>({id,title,topic,marks,prompt,guidance,type:"long"});
const paper=(id:string,title:string,number:number,durationMinutes:number,maximumMarks:number,topics:string[],questions:OriginalMockQuestion[],sourceMaterial:{title:string;text:string}[]):OriginalMockBlueprint=>({
 id,title,qualification:"A-level",board:"Pearson Edexcel",subject:"English Language",specificationCode:"9EN0",specificationReferenceUrl:reference,paperNumber:number,tier:"Not applicable",durationMinutes,maximumMarks,calculatorAllowed:false,topics,questionTypes:["Unseen language data analysis","Extended comparative response","Linguistic frameworks and terminology","Contextual interpretation","Evaluation of language variation"],sourceMaterial,questions
});

const paper1=paper("pearson-alevel-english-language-9en0-paper-1","Paper 1 · Language Variation",1,135,60,
 ["Individual variation","Language and identity","Mode, field, function and audience","Variation over time","Historical language change","Linguistic frameworks and levels"],
 [
 q("pearson-9en0-p1-q1","Section A · Individual Variation","Individual variation",30,"Read Text A and Text B in the source booklet. Analyse and compare how the writer in Text A and the speaker in Text B use language to construct personal and social identity. Refer to relevant language frameworks and levels, as well as contextual factors such as mode, field, function and audience.","Indicative assessment: AO1 accurate linguistic methods and terminology; AO2 coherent analysis of language choices and meanings; AO3 contextual understanding of mode, field, function, audience and identity; AO4 connections and comparison between texts. Reward a sustained comparative argument supported by precise evidence. Consider pronouns, deixis, lexical choices, sentence structures, discourse, graphology, register, stance, interaction and the relationship between spoken and written modes. Level 5 (25–30): perceptive, detailed analysis and integrated comparison; Level 4 (19–24): clear, developed analysis with effective comparisons; Level 3 (13–18): relevant analysis and some comparison; Level 2 (7–12): straightforward comments with limited method/meaning links; Level 1 (1–6): basic observations; 0: no relevant response."),
 q("pearson-9en0-p1-q2","Section B · Variation over Time","Variation over time",30,"Read Text C and Text D in the source booklet. Both texts address expectations of young people in public life, but they are from different periods. Analyse and compare how language has changed over time, referring to linguistic frameworks and levels and to relevant social, cultural and historical contexts.","Indicative assessment: AO1 accurate terminology; AO2 analysis of language choices and meanings; AO3 contextual understanding; AO4 connections between texts and language change. Consider lexis, grammar, syntax, address forms, modality, politeness, discourse structure, spelling/punctuation and genre. Avoid assuming that every difference is caused by time alone: account for audience, purpose, mode, genre, education, technology and social attitudes. Level 5 (25–30): perceptive, well-supported account of variation and change; Level 4 (19–24): developed comparison and contextual analysis; Level 3 (13–18): relevant explanation with some comparison; Level 2 (7–12): straightforward observations; Level 1 (1–6): limited points; 0: no relevant response.")
 ],
 [
 {title:"Text A · Original contemporary community campaign post (written mode)",text:"I grew up hearing that the town centre was somewhere you went to spend money. I don't see it that way. For me, it is the place where my grandparents still know the shopkeepers, where the youth club runs its free music sessions and where people who have just moved here can find out what is happening. When the council calls these spaces 'non-essential', it makes the people who use them sound non-essential too. We are asking for a public meeting, not a favour. If the town belongs to everyone, decisions about it should include everyone."},
 {title:"Text B · Original podcast transcript (spoken mode)",text:"HOST: So, when people say the high street is finished, what do you think they miss?
GUEST: Well, I think they picture shops, don't they? And, yes, shops matter. But there's a whole other side to it. My mum takes my little brother to the advice centre there; I meet my friends after college; the food bank has a collection point. It's not one thing. It's a set of relationships, really. And if you close the doors, you don't just lose a building. You make it harder for people to meet each other.
HOST: So the issue is who gets to define what the town centre is for?
GUEST: Exactly. People who use it every week should have a voice."},
 {title:"Text C · Original historical-style public letter (c. late eighteenth-century pastiche)",text:"To the respected members of the borough committee,
I take the liberty of addressing you upon the proposed alteration of the public rooms near the market. It is my humble opinion that such places ought not to be judged solely by the sums they return. The apprentice, the widow and the travelling tradesman each find occasion to exchange news and assistance therein. Should these rooms be withdrawn without consultation, the poorer inhabitants will suffer most, having fewer means of assembling elsewhere. I therefore request that the committee hear the representations of those whose daily affairs depend upon this accommodation.
I remain, your obedient servant,
A concerned inhabitant."},
 {title:"Text D · Original contemporary online consultation response",text:"Please don't decide what happens to the market rooms without asking the people who actually use them. They're not just a venue: they're where local groups meet, where people get practical help and where new residents make connections. The council's report talks about 'low utilisation', but that phrase doesn't explain who is being counted or what the space is used for. Publish the evidence, hold an accessible consultation and explain how residents' views will affect the final decision."}
 ]);

const paper2=paper("pearson-alevel-english-language-9en0-paper-2","Paper 2 · Child Language",2,75,45,
 ["Spoken language acquisition","Child language development ages 0–8","Language acquisition theories","Phonology, lexis and semantics","Grammar and syntax","Pragmatics and interaction","Emergent literacy"],
 [
 q("pearson-9en0-p2-q1","Unseen child language data · Extended response","Child language acquisition",45,"Read the original spoken interaction in the source booklet. Analyse how the child is developing spoken language. In your response, explore relevant language levels and frameworks, consider the contextual factors shaping the interaction, and evaluate how the data supports or challenges appropriate theories of child language acquisition. Use precise examples from the data.","Indicative assessment: AO1 accurate language terminology and frameworks; AO2 analysis of how language choices and features create meaning; AO3 contextual factors such as age, participants, purpose, setting and interaction. Consider phonology (pronunciation, consonant clusters, overgeneralisation), morphology (inflections), lexis/semantics, syntax, pragmatics, turn-taking, repair, scaffolding and adult response. Theories may include behaviourist, nativist, cognitive, social interactionist and usage-based approaches. Reward careful use of evidence and evaluation rather than simply attaching labels. Do not describe the child's language as deficient: analyse it as developmental and contextually effective. Level 5 (37–45): perceptive, detailed analysis with well-evaluated theory; Level 4 (28–36): clear, developed analysis and relevant theory; Level 3 (19–27): sound analysis with some theoretical links; Level 2 (10–18): straightforward observations and limited theory; Level 1 (1–9): basic comments; 0: no relevant response.")
 ],
 [{title:"Original unseen spoken interaction · Child aged 4 years 8 months",text:"Context: A child is talking with an adult while building a model railway. The transcript is an original practice dataset.

ADULT: What are you making now?
CHILD: This is the station and that train goes to the big bridge.
ADULT: Does it go there every day?
CHILD: It go there on Mondays, but yesterday it goed the other way.
ADULT: It went the other way yesterday?
CHILD: Yeah, because the track was broken and I fix it with this bit.
ADULT: You fixed it with that piece?
CHILD: I did it all by myself. Look, this one is faster because it got two engines.
ADULT: What might happen if the two trains meet?
CHILD: They have to stop or they crash into each other. Wait, this train don't have a driver.
ADULT: What do you think the driver should do?
CHILD: He should tell the other train to wait. Can I make a ticket for you?
ADULT: Yes, please.
CHILD: Here you are. That'll be two pounds, thank you very much."}]
);

const paper3=paper("pearson-alevel-english-language-9en0-paper-3","Paper 3 · Investigating Language",3,105,45,
 ["Language investigation","Global English","Language and gender identity","Language and journalism","Language and power","Regional language variation","Research methods and evaluation"],
 [
 q("pearson-9en0-p3-q1","Section A · Analysis of unseen data","Investigating language",15,"The source booklet contains two original short texts from a public information campaign. Analyse how language is used to construct authority and encourage compliance. Refer to relevant language frameworks and levels and the contextual factors surrounding the texts.","AO1 accurate terminology and AO2 analysis of language choices/meaning, with AO3 contextual awareness. Consider imperatives, modality, pronouns, lexical fields, presupposition, declaratives, visual hierarchy, audience positioning and institutional authority. Level 5 (13–15): precise, perceptive analysis; Level 4 (10–12): clear developed analysis; Level 3 (7–9): relevant analysis; Level 2 (4–6): straightforward comments; Level 1 (1–3): limited observations; 0: no relevant response."),
 q("pearson-9en0-p3-q2","Section B · Evaluative investigation essay","Research and evaluation",30,"Evaluate how language constructs and negotiates power in a context relevant to the subtopic you have researched. You should draw on your own language investigation, make connections to relevant concepts and theories, and use appropriate linguistic frameworks. This is a practice prompt: use your own research evidence rather than treating the source booklet as a substitute for independent investigation.","AO1 accurate language terminology; AO2 detailed analysis; AO3 contextual understanding; AO4 connections across language concepts and evidence. Reward a focused argument, clear use of the candidate's own research data, appropriate methodology, ethical awareness, evaluation of representativeness and limitations, and relevant concepts/theories. Level 5 (25–30): perceptive, coherent evaluation integrating own data and theory; Level 4 (19–24): developed evaluation and relevant research evidence; Level 3 (13–18): sound discussion with some links to investigation; Level 2 (7–12): straightforward explanation with limited evaluation; Level 1 (1–6): basic points; 0: no relevant response.")
 ],
 [{title:"Paper 3 · Original practice data: public information campaign",text:"Practice research focus: Language and Power. This is an independently authored practice subtopic, not Pearson's annually pre-released subtopic.

Text A · Public transport authority notice: 'Passengers must keep the priority seats available for those who need them. Please show your travel pass when requested by an authorised officer. Failure to comply may result in a penalty fare.'

Text B · Community campaign message: 'Need a seat? Ask someone nearby. A small act can make a big difference. If you use a priority seat, please be ready to offer it to someone who needs it. We can make every journey more considerate.'

Candidates should analyse the language choices and context in these texts for Section A. For Section B, they should draw on their own research and investigation into an appropriate language-and-power subtopic."}]
);

export const PEARSON_ALEVEL_ENGLISH_LANGUAGE_FULL_MOCKS:OriginalMockBlueprint[]=[paper1,paper2,paper3];
