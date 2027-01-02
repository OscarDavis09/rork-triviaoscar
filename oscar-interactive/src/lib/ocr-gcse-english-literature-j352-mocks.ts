import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

const reference="https://www.ocr.org.uk/qualifications/gcse/english-literature-j352-from-2015/specification-at-a-glance/";
const q=(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string):OriginalMockQuestion=>({id,title,topic,marks,prompt,guidance,type:"long"});
const modern=[
 ["anita-me","Anita and Me","prose","identity, belonging and cultural expectations","unseen-prose-anita"],
 ["never-let-me-go","Never Let Me Go","prose","memory, humanity and moral responsibility","unseen-prose-never"],
 ["animal-farm","Animal Farm","prose","power, manipulation and the corruption of ideals","unseen-prose-animal"],
 ["inspector-calls","An Inspector Calls","drama","social responsibility, inequality and generational conflict","unseen-drama-inspector"],
 ["leave-taking","Leave Taking","drama","identity, family, culture and generational tension","unseen-drama-leave"],
 ["dna","DNA","drama","group behaviour, responsibility and moral uncertainty","unseen-drama-dna"]
] as const;
const novels=[
 ["great-expectations","Great Expectations","ambition, social class and personal development"],
 ["christmas-carol","A Christmas Carol","poverty, social responsibility and redemption"],
 ["pride-prejudice","Pride and Prejudice","first impressions, class and marriage"],
 ["war-worlds","The War of the Worlds","scientific progress, fear and human vulnerability"],
 ["jekyll-hyde","The Strange Case of Dr Jekyll and Mr Hyde","duality, repression and reputation"],
 ["jane-eyre","Jane Eyre","independence, gender and moral integrity"]
] as const;
const poetry=[
 ["love-relationships","Love and Relationships","Flirtation","love, attraction and the uncertainties of human connection","unseen-poem-love"],
 ["conflict","Conflict","Papa-T","the effects of conflict on families, identity and belonging","unseen-poem-conflict"],
 ["youth-age","Youth and Age","Equilibrium","the experience of ageing, change and the passage of time","unseen-poem-age"]
] as const;
const shakespeare=[
 ["romeo-juliet","Romeo and Juliet","love, conflict and the consequences of impulsive choices"],
 ["merchant-venice","The Merchant of Venice","justice, prejudice and the conflict between mercy and revenge"],
 ["macbeth","Macbeth","ambition, guilt and the corrupting effects of power"],
 ["much-ado","Much Ado About Nothing","deception, reputation and gender expectations"]
] as const;

const modernQuestions=modern.map(([id,name,genre,theme,source])=>q(`ocr-j352-c1-modern-${id}`,`Section A · ${name}`,"Modern prose or drama",40,
 `Answer BOTH parts. (a) Compare the extract from ${name} supplied for this practice with the thematically linked unseen ${genre} extract titled "${source}". Explore how both writers present ${theme}, analysing language, form and structure. (20) (b) Explore how ${theme} are developed elsewhere in ${name}. Support your response with precise references. (20)`,
 `Part (a), 20 marks: compare the studied-text extract with the unseen same-genre extract; reward clear connections and differences, analysis of language/form/structure, contextual understanding and a developed interpretation (AO1–AO3). Part (b), 20 marks: reward a critical response to the studied text as a whole, precise references and analysis of the writer's methods and ideas (AO1–AO3). Credit comparison throughout part (a), not two unrelated analyses. AO4 accuracy is assessed across the response.`));
const novelQuestions=novels.map(([id,name,theme])=>q(`ocr-j352-c1-novel-${id}`,`Section B · ${name}`,"Nineteenth-century prose",40,
 `Choose ONE approach. OPTION A — Extract-based: using the extract supplied for ${name}, explore how the writer presents ${theme}. Analyse the extract and make links to the novel as a whole. OPTION B — Discursive: explore how the writer presents ${theme} across the novel as a whole. Support your argument with precise references.`,
 `40-mark response; candidates choose either the extract-based or discursive route, not both. Option A: reward close analysis of the supplied extract and well-selected links to the whole novel, including language/form/structure and context where relevant. Option B: reward a sustained, informed interpretation across the whole novel, precise references and analysis of methods and context. Both routes assess AO1–AO3, with AO4 accuracy across the response. Plot summary alone is insufficient.`));
const poetryQuestions=poetry.map(([id,name,named,theme,source])=>q(`ocr-j352-c2-poetry-${id}`,`Section A · ${name} poetry cluster`,"Poetry across time",40,
 `Answer BOTH parts. (a) Compare how ${theme} are presented in "${named}" and the original unseen poem "${source}" supplied in the source booklet. Analyse the poets' language, form and structure. (20) (b) Explore how ${theme} are presented in a DIFFERENT poem of your own choice from the ${name} cluster in OCR's Towards a World Unknown anthology. (20)`,
 `Part (a), 20 marks: reward comparison of the named anthology poem and unseen poem, a developed personal response, close analysis of language/form/structure and relevant connections. Part (b), 20 marks: reward a critical response to a different poem from the same studied cluster, supported by precise references and analysis of methods. Candidates must not reuse the named poem for part (b). AO4 accuracy is assessed across the response.`));
const shakespeareQuestions=shakespeare.map(([id,name,theme])=>q(`ocr-j352-c2-shakespeare-${id}`,`Section B · ${name}`,"Shakespeare",40,
 `Choose ONE approach. OPTION A — Extract-based: using the extract supplied for ${name}, explore how Shakespeare presents ${theme}. Analyse the extract and make links to the play as a whole. OPTION B — Discursive: explore how Shakespeare presents ${theme} across the play as a whole. Support your argument with precise references.`,
 `40-mark response; candidates choose either the extract-based or discursive route. Option A requires close analysis of the supplied extract and relevant links to the whole play. Option B requires a sustained argument across the play. Reward analysis of Shakespeare's language, form and structure, a developed interpretation, relevant context and precise references (AO1–AO3). AO4 accuracy is assessed across the response.`));

const paper1:OriginalMockBlueprint={
 id:"ocr-gcse-english-literature-j352-component-01",title:"Component 01 · Exploring Modern and Literary Heritage Texts",qualification:"GCSE",board:"OCR",subject:"English Literature",specificationCode:"J352/01",specificationReferenceUrl:reference,paperNumber:1,tier:"Not applicable",durationMinutes:120,maximumMarks:80,calculatorAllowed:false,
 topics:["Modern prose and drama","Nineteenth-century prose","Unseen modern same-genre extracts","Literary analysis and comparison"],questionTypes:["Comparison of studied and unseen extracts","Whole-text response","Extract-based or discursive essay"],
 optionalQuestionGroups:[
  {id:"ocr-j352-c1-modern-choice",title:"Section A · Choose ONE modern prose or drama text",requiredCount:1,questionIds:modern.map(([id])=>`ocr-j352-c1-modern-${id}`)},
  {id:"ocr-j352-c1-novel-choice",title:"Section B · Choose ONE nineteenth-century prose text",requiredCount:1,questionIds:novels.map(([id])=>`ocr-j352-c1-novel-${id}`)}
 ],
 sourceMaterial:[
  {title:"Unseen same-genre extract · Anita and Me route (original prose)",text:"The first time I was asked where I came from, I gave the name of the street. The woman smiled as though I had misunderstood. Behind her, the school hall smelled of polish and wet coats. I watched the other children arrange themselves into groups, each one already carrying a history I could not read. At home, my mother said a name was something you inherited; my father said it was something you made. I was beginning to suspect that both were right, and that neither answer would make the question disappear."},
  {title:"Unseen same-genre extract · Never Let Me Go route (original prose)",text:"We used to imagine that the building had been designed for a different purpose before it became a school. There were narrow corridors that seemed to lead nowhere, and a locked room at the end of the west wing. Nobody remembered being told not to enter it; we simply knew. Years later, when I tried to explain the place to someone who had never seen it, I found that I could describe every window but not the feeling of standing beneath them."},
  {title:"Unseen same-genre extract · Animal Farm route (original prose)",text:"By the following week the notice had changed again. The committee insisted that the earlier wording had been misunderstood, and that the new version expressed exactly what had always been intended. A few residents remembered the first notice, but they were unable to agree on its precise language. The chairperson congratulated everyone on their willingness to move forward. Outside, the queue for the food store had grown longer, though the weekly report described supplies as plentiful."},
  {title:"Unseen same-genre extract · An Inspector Calls route (original drama)",text:"MARA: You said the decision had been made before anyone arrived.\nEDWARD: I said the decision was expected. That is not the same thing.\nMARA: It is if nobody is allowed to disagree.\nEDWARD: We have a responsibility to keep this place open.\nMARA: And what about the people who work here?\nEDWARD: They will be considered.\nMARA: When? After the announcement?\nEDWARD: You are making this difficult.\nMARA: No. I am asking you to explain it."},
  {title:"Unseen same-genre extract · Leave Taking route (original drama)",text:"LEAH: You keep saying it is for my own good.\nMOTHER: Because I know what it costs to start again.\nLEAH: You never asked what I wanted to keep.\nMOTHER: I thought you wanted a different life.\nLEAH: I do. But I cannot build one by pretending this one never happened.\nMOTHER: Then tell me what you need.\nLEAH: I need you to listen before you decide."},
  {title:"Unseen same-genre extract · DNA route (original drama)",text:"JAMIE: We all agreed.\nRUTH: You agreed. I was standing there.\nJAMIE: You didn't say anything.\nRUTH: That's not the same as agreeing.\nJAMIE: It is now.\nRUTH: You keep changing the story until nobody can remember who started it.\nJAMIE: Maybe that's the point.\nRUTH: Then what happens when someone asks what really happened?"},
  {title:"Set-text extract note",text:"OCR supplies the studied-text extract in the live examination. This independent practice paper does not reproduce copyrighted set-text passages. Use a legally obtained extract from the chosen text alongside the original same-genre unseen extract supplied above."}
 ],
 questions:[...modernQuestions,...novelQuestions]
};
const paper2:OriginalMockBlueprint={
 id:"ocr-gcse-english-literature-j352-component-02",title:"Component 02 · Exploring Poetry and Shakespeare",qualification:"GCSE",board:"OCR",subject:"English Literature",specificationCode:"J352/02",specificationReferenceUrl:reference,paperNumber:2,tier:"Not applicable",durationMinutes:120,maximumMarks:80,calculatorAllowed:false,
 topics:["OCR Poetry Anthology · Towards a World Unknown","Themed poetry clusters","Unseen poetry comparison","Shakespeare"],questionTypes:["Anthology and unseen poem comparison","Whole-cluster response","Extract-based or discursive Shakespeare essay"],
 optionalQuestionGroups:[
  {id:"ocr-j352-c2-poetry-choice",title:"Section A · Choose ONE poetry cluster",requiredCount:1,questionIds:poetry.map(([id])=>`ocr-j352-c2-poetry-${id}`)},
  {id:"ocr-j352-c2-shakespeare-choice",title:"Section B · Choose ONE Shakespeare play",requiredCount:1,questionIds:shakespeare.map(([id])=>`ocr-j352-c2-shakespeare-${id}`)}
 ],
 sourceMaterial:[
  {title:"Original unseen poem · Love and Relationships · A room left warm",text:"The cup was where you always left it,\nturned towards the light beside the sink.\nI moved it once, then put it back,\nas if the room might notice what I think.\n\nOutside, the evening gathered slowly;\na neighbour called a name across the street.\nI kept the quiet for a moment longer,\nthen let the ordinary sounds repeat."},
  {title:"Original unseen poem · Conflict · The line on the map",text:"They drew a line across the valley\nand told the houses where to stand.\nA road became a border overnight;\na field was divided from its land.\n\nMy grandfather still walks the footpath,\nthough the signs say not to cross.\nHe says a line can change a country,\nbut it cannot measure what was lost."},
  {title:"Original unseen poem · Youth and Age · The photograph",text:"The child inside the photograph\nlooks past the person holding it.\nThe paper fades, the eyes remain,\na question no one thinks to answer.\n\nI turn the frame towards the window;\nthe afternoon moves over every face.\nTime does not return the moment,\nbut leaves its outline in its place."},
  {title:"Set-text extract note",text:"OCR supplies the studied Shakespeare extract in the live examination. This independent practice paper does not reproduce copyrighted set-text passages. Use a legally obtained extract from the chosen play for the extract-based Shakespeare route. The anthology and unseen poetry stimuli above are original practice material."}
 ],
 questions:[...poetryQuestions,...shakespeareQuestions]
};
export const OCR_GCSE_ENGLISH_LITERATURE_J352_FULL_MOCKS:OriginalMockBlueprint[]=[paper1,paper2];
