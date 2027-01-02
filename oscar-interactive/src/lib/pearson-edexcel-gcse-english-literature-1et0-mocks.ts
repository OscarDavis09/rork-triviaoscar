import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const reference="https://qualifications.pearson.com/en/qualifications/edexcel-gcses/english-literature-2015.html";
const q=(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string):OriginalMockQuestion=>({id,title,topic,marks,prompt,guidance,type:"long"});
const shakespeare=[
 ["macbeth","Macbeth","ambition, power, guilt and the supernatural"],
 ["romeo-juliet","Romeo and Juliet","love, conflict, fate and family loyalty"],
 ["tempest","The Tempest","power, authority, freedom and forgiveness"],
 ["much-ado","Much Ado About Nothing","deception, reputation, gender and love"],
 ["twelfth-night","Twelfth Night","identity, disguise, desire and social order"],
 ["merchant-venice","The Merchant of Venice","justice, prejudice, mercy and friendship"]
] as const;
const modern=[
 ["inspector-calls","An Inspector Calls","responsibility, social class and generational conflict"],
 ["blood-brothers","Blood Brothers","class, fate, inequality and family"],
 ["lord-flies","Lord of the Flies","civilisation, power, fear and human nature"],
 ["animal-farm","Animal Farm","revolution, propaganda and corruption"],
 ["hobsons-choice","Hobson's Choice","independence, gender and social expectations"],
 ["journeys-end","Journey's End","war, leadership, fear and comradeship"],
 ["anita-me","Anita and Me","identity, belonging and cultural conflict"],
 ["woman-black","The Woman in Black","fear, isolation, grief and the supernatural"],
 ["empress","The Empress","empire, identity, power and belonging"],
 ["refugee-boy","Refugee Boy","displacement, identity and human rights"],
 ["coram-boy","Coram Boy","exploitation, class and compassion"],
 ["boys-dont-cry","Boys Don't Cry","parenthood, masculinity and responsibility"]
] as const;
const novels=[
 ["jane-eyre","Jane Eyre","independence, class, gender and morality"],
 ["great-expectations","Great Expectations","ambition, social class, loyalty and personal growth"],
 ["jekyll-hyde","The Strange Case of Dr Jekyll and Mr Hyde","duality, repression, reputation and scientific ambition"],
 ["christmas-carol","A Christmas Carol","social responsibility, poverty and redemption"],
 ["pride-prejudice","Pride and Prejudice","marriage, class, first impressions and social expectations"],
 ["silas-marner","Silas Marner","community, isolation, faith and redemption"],
 ["frankenstein","Frankenstein","ambition, responsibility, prejudice and isolation"]
] as const;
const collections=[
 ["relationships","Relationships","love, family, conflict, memory and changing relationships","My Last Duchess"],
 ["conflict","Conflict","war, power, prejudice, violence and resistance","Exposure"],
 ["time-place","Time and Place","landscape, memory, identity and belonging in place","London"],
 ["belonging","Belonging","home, identity, migration, culture and community","The Émigrée"]
] as const;

const paper1Questions:OriginalMockQuestion[]=[
 ...shakespeare.map(([id,name,theme])=>q(`pearson-1et0-p1-shakespeare-${id}`,`Section A · ${name}`,"Shakespeare",40,
 `Answer BOTH parts on ${name}. (a) Using the extract supplied for your chosen text, analyse how Shakespeare presents ${theme.split(",")[0]} and develops meaning through language, form and structure. (20) (b) Explore how Shakespeare presents ${theme} elsewhere in the play. Support your response with precise references. (20)`,
 `Part (a), 20 marks: reward a critical analysis of the printed extract, close attention to Shakespeare's language, form and structure, relevant terminology and a clear interpretation (AO2). Part (b), 20 marks: reward a developed response to the play as a whole, accurate textual references, understanding of character and theme, and relevant context where it illuminates meaning (AO1/AO3). Top level: perceptive, assured argument; integrated analysis; precise references; coherent academic expression. Do not award credit for plot summary alone.`)),
 ...modern.map(([id,name,theme])=>q(`pearson-1et0-p1-modern-${id}`,`Section B · ${name}`,"Post-1914 literature",40,
 `Explore how ${name} presents ${theme}. In your response, consider the writer's methods, the development of ideas across the whole text and relevant social or historical context. Support your argument with precise references to the text.`,
 `40-mark extended essay. Reward a sustained personal response and clear argument (AO1), analysis of language, form and structure (AO2), understanding of relevant context and its relationship to the text (AO3), and accurate, controlled written expression (AO4). Higher-level responses explore more than one moment in the text, analyse effects rather than list techniques, and develop a convincing interpretation. Do not require exact memorised quotations in this closed-book assessment; accurate references and paraphrase can support a response.`))
];
const paper1:OriginalMockBlueprint={
 id:"pearson-edexcel-gcse-english-literature-1et0-paper-1",title:"Paper 1 · Shakespeare and Post-1914 Literature",qualification:"GCSE",board:"Pearson Edexcel",subject:"English Literature",specificationCode:"1ET0/01",specificationReferenceUrl:reference,paperNumber:1,tier:"Not applicable",durationMinutes:105,maximumMarks:80,calculatorAllowed:false,
 topics:["Shakespeare","Post-1914 British drama and prose","Literary methods","Context and interpretation"],questionTypes:["Extract analysis","Whole-text response","Extended literary essay"],
 optionalQuestionGroups:[
  {id:"pearson-1et0-p1-shakespeare-choice",title:"Section A · Choose ONE Shakespeare text",requiredCount:1,questionIds:shakespeare.map(([id])=>`pearson-1et0-p1-shakespeare-${id}`)},
  {id:"pearson-1et0-p1-modern-choice",title:"Section B · Choose ONE post-1914 text",requiredCount:1,questionIds:modern.map(([id])=>`pearson-1et0-p1-modern-${id}`)}
 ],
 sourceMaterial:[{title:"Important note about set-text extracts",text:"The live Pearson examination supplies an extract from the candidate's selected Shakespeare text. This independent practice paper does not reproduce copyrighted set-text passages. For Section A part (a), the teacher or student should use a legally obtained extract from the selected play. Part (b) and the Section B essay are answered from knowledge of the whole text. The paper is closed book in the same way as the qualification."}],
 questions:paper1Questions
};

const paper2Questions:OriginalMockQuestion[]=[
 ...novels.map(([id,name,theme])=>q(`pearson-1et0-p2-novel-${id}`,`Section A · ${name}`,"Nineteenth-century novel",40,
 `Answer BOTH parts on ${name}. (a) Using the extract supplied for your chosen novel, analyse how the writer presents ${theme.split(",")[0]}. Explore language, form and structure. (20) (b) Explore how ${theme} is presented elsewhere in the novel. Support your response with precise references. (20)`,
 `Part (a), 20 marks: analyse the printed extract closely, explaining how language, form and structure create meanings and effects (AO2). Part (b), 20 marks: show secure knowledge of the whole novel, select relevant moments and develop an interpretation of the writer's ideas; context is credited where it illuminates the text (AO1/AO3). Strong responses move beyond narrative retelling and connect extract detail to the wider novel.`)),
 ...collections.map(([id,name,theme,namedPoem])=>q(`pearson-1et0-p2-poetry-${id}`,`Section B, Part 1 · ${name} anthology`,"Anthology poetry comparison",20,
 `From the ${name} collection, compare how ${theme} are presented in ${namedPoem} and ONE other poem from the same collection. Analyse the poets' language, form and structure, and make relevant connections between the poems.`,
 `20-mark comparative response. Reward a clear comparison of ideas and methods, close analysis of language/form/structure, relevant contextual understanding and a coherent personal interpretation. Candidates should compare throughout rather than write two disconnected mini-essays. The named poem is supplied in the exam; students select a second poem from the same collection. Each collection contains fifteen poems.`)),
 q("pearson-1et0-p2-unseen","Section B, Part 2 · Unseen poetry comparison","Unseen poetry",20,
 "Read the two original unseen poems in the source booklet. Compare how the poets present a person's relationship with home and belonging. Analyse language, form and structure, and support your response with references to both poems.",
 "20-mark comparative response. Reward a developed interpretation of both poems, precise analysis of language/form/structure, comparison of similarities and differences, and an understanding of how the poems' methods shape meaning. Higher-level responses integrate comparison and analyse effects rather than simply identify techniques.")
];
const paper2:OriginalMockBlueprint={
 id:"pearson-edexcel-gcse-english-literature-1et0-paper-2",title:"Paper 2 · 19th-century Novel and Poetry since 1789",qualification:"GCSE",board:"Pearson Edexcel",subject:"English Literature",specificationCode:"1ET0/02",specificationReferenceUrl:reference,paperNumber:2,tier:"Not applicable",durationMinutes:135,maximumMarks:80,calculatorAllowed:false,
 topics:["Nineteenth-century novel","Pearson Poetry Anthology","Unseen contemporary poetry","Literary methods and comparison"],questionTypes:["Extract analysis","Whole-novel response","Anthology poetry comparison","Unseen poetry comparison"],
 optionalQuestionGroups:[
  {id:"pearson-1et0-p2-novel-choice",title:"Section A · Choose ONE nineteenth-century novel",requiredCount:1,questionIds:novels.map(([id])=>`pearson-1et0-p2-novel-${id}`)},
  {id:"pearson-1et0-p2-poetry-choice",title:"Section B, Part 1 · Choose the poetry collection studied",requiredCount:1,questionIds:collections.map(([id])=>`pearson-1et0-p2-poetry-${id}`)}
 ],
 sourceMaterial:[
  {title:"Important note about the nineteenth-century extract",text:"The live Pearson examination supplies an extract of approximately 400 words from the candidate's selected novel. This independent practice paper does not reproduce copyrighted set-text passages. For Section A part (a), use a legally obtained extract from the selected novel; part (b) requires knowledge of the whole novel. The paper is closed book."},
  {title:"Original unseen poem A · The key",text:"I kept the key beside the door,\nthough no one called that house a home.\nThe paint had lifted from the frame;\nmy name was still there, faintly shown.\n\nAt dusk the windows caught the sun,\nand every room returned a sound: a stair,\na kettle, footsteps on the floor—\nsmall things that said I once belonged."},
  {title:"Original unseen poem B · New address",text:"The city writes its names in glass,\nthen wipes them clean before the rain.\nI learn the streets by turning back,\nby missing stops and starting again.\n\nA language waits behind my teeth;\nnew voices gather as I roam.\nI carry what I cannot leave,\nand make a map that might be home."}
 ],
 questions:paper2Questions
};

export const PEARSON_EDX_GCSE_ENGLISH_LITERATURE_FULL_MOCKS:OriginalMockBlueprint[]=[paper1,paper2];
