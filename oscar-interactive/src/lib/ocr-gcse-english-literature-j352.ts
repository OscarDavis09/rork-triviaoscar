import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const shakespeare=[
 ["A character speaks at length while alone on stage, revealing thoughts that other characters cannot hear.","soliloquy","aside","duologue","stage direction","A soliloquy lets the audience hear a character's private thoughts."],
 ["The audience knows that a character is being manipulated, but the character trusts the manipulator.","dramatic irony","verbal irony","comic relief","foreshadowing","The audience's knowledge differs from the character's, creating dramatic irony."],
 ["A character briefly speaks to the audience while the other characters do not hear.","aside","soliloquy","chorus","entrance","An aside is directed to the audience and is not heard by the other characters."],
 ["A character's language becomes increasingly fragmented as they lose control.","change in speech pattern","change in setting","regular metre","narrative exposition","Fragmented language can reflect distress or loss of control."],
 ["A repeated image of blood appears after acts of violence.","motif","flashback","comic relief","rhyme scheme","A recurring image becomes a motif and can accumulate symbolic meaning."],
 ["A warning in the opening scenes hints at a later disaster.","foreshadowing","resolution","refrain","denouement","Foreshadowing plants clues that prepare the audience for later events."],
 ["A character's public promises conflict with their private intentions.","appearance versus reality","pathetic fallacy","enjambment","literal exposition","The contrast can expose deception and encourage the audience to question the character."],
 ["A pause follows a confession before another character responds.","dramatic pause","flashback","metaphor","narrative viewpoint","A pause can intensify the moment and allow the audience to register its significance."],
 ["A character uses repeated questions to pressure another character into agreeing.","rhetorical questioning","stage scenery","assonance","cyclical structure","Questions can be used persuasively to challenge or manipulate another character."],
 ["The final scene echoes an earlier stage image but changes its significance.","cyclical structure","linear exposition","aside","unresolved subplot","Returning to an earlier image can create closure while showing how the events have changed its meaning."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=shakespeare[i];add("Shakespeare","shakespearean-drama","OCR J352 Component 2: Shakespeare","Analyse dramatic methods and how Shakespeare shapes character, theme and audience response.",
 `In a Shakespeare play, a student notices that ${context} Which dramatic concept is most relevant?`,answer,[d1,d2,d3],why);}

const heritage=[
 ["A narrator describes a wealthy family's comfort beside the hardship of nearby workers.","contrast in social class","dramatic irony","regular rhyme","soliloquy","The contrast highlights social inequality and differences in opportunity."],
 ["A character's future depends on a property inheritance.","social and economic context","onomatopoeia","free verse","stage direction","Inheritance and property can determine status, security and power in nineteenth-century fiction."],
 ["A writer introduces a mysterious visitor but delays revealing their purpose.","delayed revelation","direct exposition","refrain","comic resolution","Withholding information creates suspense and encourages the reader to question the visitor's role."],
 ["A narrator describes a character's behaviour but leaves their motives uncertain.","indirect characterisation","complete omniscience","dramatic aside","rhyming couplet","The reader infers motivation from selected details rather than being told directly."],
 ["A decaying house is repeatedly associated with a family's decline.","symbolic setting","unrelated scenery","direct speech","narrative tense","The house becomes a symbol of the family's deteriorating circumstances."],
 ["A character's polite words conflict with their cruel actions.","contrast between speech and behaviour","literal exposition","pathetic fallacy","free verse","The contradiction encourages the reader to question the character's sincerity."],
 ["A chapter ends before the reader discovers whether a character has escaped danger.","cliffhanger","resolution","flashback","chronological summary","The unresolved moment sustains suspense and encourages the reader to continue."],
 ["A chance meeting changes a character's financial and social circumstances.","turning point","refrain","caesura","stage direction","A turning point changes the direction of the narrative."],
 ["A narrator repeatedly uses words associated with duty, debt and obligation.","semantic field","soliloquy","enjambment","dramatic irony","The semantic field reinforces the text's concern with responsibility and financial pressure."],
 ["A final revelation makes the reader question the narrator's earlier account.","reassessment of narrative reliability","fixed viewpoint","regular metre","direct characterisation","The revelation changes how earlier events and the narrator's account are understood."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=heritage[i];add("19th-century prose","nineteenth-century-prose","OCR J352 Component 1: 19th-century prose","Interpret how writers use narrative, character and setting in literary heritage texts.",
 `In a 19th-century prose text, ${context} Which interpretation is best supported?`,answer,[d1,d2,d3],why);}

const modern=[
 ["A character challenges an unfair rule despite the risk of punishment.","resistance to authority","pathetic fallacy","regular rhyme","narrative exposition","The character's actions reveal conflict between personal values and social power."],
 ["A group repeats an accusation until it becomes accepted as truth.","collective pressure and conformity","a change in narrative tense","a sonnet form","a flashback","The spread of the accusation shows how group behaviour can shape belief."],
 ["A character is excluded because of their background.","prejudice and social exclusion","onomatopoeia","enjambment","a change in metre","The treatment exposes attitudes and structures that disadvantage the character."],
 ["Two characters remember the same event differently.","competing perspectives","regular rhyme","a stage exit","literal exposition","Different accounts reveal bias and encourage the audience to question whose version is reliable."],
 ["A character controls what others are allowed to know.","power through information","pathetic fallacy","comic relief","a fixed setting","Control of information can become a source of authority."],
 ["A relationship changes after one character makes a difficult sacrifice.","development in relationships","a change in poetic form","a direct address","a narrative flash-forward","The sacrifice can reveal loyalty and change how the characters understand one another."],
 ["A character's silence is interpreted differently by two people.","ambiguity and perspective","a fixed omniscient explanation","a regular stanza pattern","a literal stage direction","The different interpretations show how perspective shapes meaning."],
 ["A recurring object becomes associated with a character's lack of freedom.","symbolism","alliteration","a plot summary","a change in tense","The object develops symbolic meaning through repeated association with restriction."],
 ["A character's final decision challenges the values of their community.","individual versus society","a change in rhyme scheme","a narrative flashback","a comic aside","The conflict explores the tension between personal conviction and collective expectations."],
 ["The ending offers hope but leaves one important conflict unresolved.","qualified resolution","complete closure","a cliffhanger with no resolution","chronological exposition","A qualified resolution offers hope while acknowledging that difficulties remain."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=modern[i];add("Modern prose and drama","modern-texts","OCR J352 Component 1: modern prose or drama","Analyse how modern writers present relationships, conflict, power and social ideas.",
 `In a modern literary text, ${context} Which idea or method is most relevant?`,answer,[d1,d2,d3],why);}

const poetry=[
 ["A poem uses a regular pattern of end rhyme in each stanza.","rhyme scheme","enjambment","caesura","dramatic irony","A rhyme scheme is the organised pattern of rhyming line endings."],
 ["A sentence continues across a line break without punctuation.","enjambment","end-stopping","caesura","alliteration","Enjambment carries the sentence into the next line."],
 ["A strong pause appears within a poetic line.","caesura","enjambment","refrain","assonance","A caesura is a pause within a line, often created by punctuation."],
 ["A poem changes direction in thought or argument near its conclusion.","volta","refrain","alliteration","ballad stanza","A volta is a turn or shift in a poem's argument or perspective."],
 ["A phrase is repeated at the end of several stanzas.","refrain","caesura","simile","flashback","A refrain is a repeated line or phrase that reinforces an idea."],
 ["A poem tells a story through a sequence of events.","narrative poem","lyric poem only","dramatic aside","unreliable stage direction","A narrative poem develops events and often characters."],
 ["A poem has fourteen lines and develops an argument or reflection.","sonnet","free verse","blank verse only","prose narration","A sonnet traditionally has fourteen lines and often includes a shift in thought."],
 ["A poem has no fixed pattern of metre or rhyme.","free verse","heroic couplets","regular ballad metre","blank verse","Free verse does not follow a fixed traditional metre or rhyme scheme."],
 ["A poet addresses an absent person or an abstract idea directly.","apostrophe","assonance","enjambment","foreshadowing","Apostrophe is direct address to someone absent or an abstract idea."],
 ["Two consecutive poetic lines rhyme and form a pair.","rhyming couplet","blank verse","enjambment","caesura","A rhyming couplet is a pair of consecutive lines that rhyme."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=poetry[i];add("Poetry","poetic-methods-and-form","OCR J352 Component 2: poetry","Identify poetic methods and explain how form and structure shape meaning.",
 `In a poem, ${context} Which poetic term is most accurate?`,answer,[d1,d2,d3],why);}

const unseen=[
 ["A speaker returns to a familiar place but describes it as unfamiliar.","the contrast between memory and present experience","a fixed historical account","a regular rhyme scheme","a direct prediction of the future"],
 ["Two poems describe winter, but one presents it as peaceful and the other as threatening.","compare how each poet shapes a different attitude to the same subject","assume both poems share the same message","summarise both poems without comparison","count the number of lines only"],
 ["A poem shifts from first person to second person near the end.","a change in address that may involve the reader","a change from prose to drama","a fixed narrative viewpoint","a regular metre"],
 ["An unfamiliar poem repeats an image of a locked window.","consider how the recurring image develops ideas about restriction or opportunity","assume the window is only a literal object","ignore the repeated image","describe the window's colour only"],
 ["The final line challenges the speaker's earlier confidence.","a shift that complicates the speaker's viewpoint","a simple repetition of the opening","a change in rhyme only","an unrelated stage direction"],
 ["A reader encounters an unfamiliar word in a poem.","use surrounding words and images to infer a plausible meaning","skip the whole stanza","assume the word has only one meaning in every context","replace it with a random synonym"],
 ["Irregular line lengths appear during a description of panic.","the disrupted form may mirror emotional instability","the form proves the speaker is calm","line length has no possible effect","the poem must be a sonnet"],
 ["Two poems use natural imagery to explore ageing.","compare the different associations and effects created by the imagery","list every natural noun without analysis","assume nature always symbolises peace","avoid discussing the poets' viewpoints"],
 ["A poem begins with a question and ends with an image rather than an answer.","the ending may leave the question open for the reader","the poem has no structure","the question must be rhetorical in every context","the final image is irrelevant"],
 ["An ordinary object is described using unusually intense language.","the language may reveal the speaker's emotional response","the object must be magical","the description is necessarily factual","the poem contains no imagery"],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3]=unseen[i];add("Unseen poetry","unseen-poetry-analysis","OCR J352 Component 2: unseen poetry","Interpret unfamiliar poems using evidence, methods and informed inference.",
 `When reading an unseen poem, a student notices that ${context} Which response is strongest?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Support the interpretation with precise details from the poem.`);}

const comparison=[
 ["Both texts explore loyalty, but one presents it as freely chosen while the other presents it as demanded.","develop a comparison that explains a shared theme and a difference","write two separate summaries","assume the writers have identical viewpoints","compare titles only"],
 ["One poem uses a regular rhythm while another uses irregular line lengths.","explain how each structural choice supports meaning","state that regular rhythm is always positive","ignore form because only imagery matters","list line lengths without interpretation"],
 ["Two characters respond differently to social pressure.","compare their choices and the writers' presentation of power","describe each character separately with no links","assume one character must be the villain","focus only on names"],
 ["Two poems use the image of a journey but reach different conclusions.","explore how a shared image creates contrasting meanings","claim repeated imagery means the poems are identical","avoid discussing the endings","list metaphors without explanation"],
 ["A candidate uses 'whereas' to introduce a contrasting interpretation.","use a comparative connective to develop a clear difference","repeat the same point in different words","change topic without explanation","replace analysis with plot summary"],
 ["A candidate selects a short quotation from each poem and analyses a key word.","integrate evidence into a focused comparison","quote both poems in full","describe the poems without evidence","compare punctuation only"],
 ["One writer presents isolation as chosen, while another presents it as imposed.","compare the writers' different perspectives","claim both writers have the same attitude","ignore the theme","summarise publication history"],
 ["Both texts use contrast but create different effects.","compare how the method works in each context","state only that contrast is present","assume the effect is identical","avoid discussing the reader"],
 ["A response recognises a similarity before explaining an important difference.","develop a balanced comparative argument","avoid making a judgement","write a list of techniques","repeat the question without answering"],
 ["A final paragraph draws together the writers' attitudes and methods.","synthesise the comparison into a supported judgement","introduce an unrelated text","repeat quotations without comment","summarise the plot chronologically"],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3]=comparison[i];add("Comparative analysis","comparative-reading","OCR J352: comparative literary analysis","Compare writers' ideas and methods using precise evidence.",
 `A student comparing two texts notices that ${context} Which approach best develops the response?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Strong comparison connects both texts to the task and analyses the writers' choices.`);}

const context=[
 ["A nineteenth-century text presents a character whose choices are restricted by inherited wealth.","consider how class and inheritance shape social opportunity","assume all characters have equal status","ignore the period","treat wealth as unrelated to the plot"],
 ["A Shakespeare play explores loyalty to a ruler.","consider how beliefs about authority and political order may shape the play","assume the play was written for a modern parliament","ignore hierarchy","replace textual analysis with a history essay"],
 ["A poem written during conflict presents absence and loss.","consider how experiences and attitudes to conflict may inform the poem","assume every conflict poem has the same viewpoint","ignore the speaker's language","treat context as a list of dates"],
 ["A modern text presents discrimination through everyday interactions.","consider how the text exposes social attitudes and unequal power","assume prejudice is only an individual flaw","ignore the writer's choices","claim all characters represent the author"],
 ["A nineteenth-century writer presents a poor family in a crowded urban setting.","consider how living conditions and social inequality inform the presentation","assume the setting has no meaning","ignore the description","claim all urban settings are identical"],
 ["A character challenges an accepted social convention.","consider how the writer invites readers to question contemporary values","assume the character always speaks for the author","avoid discussing the text","treat the convention as universal"],
 ["A character's status affects how others speak to them.","consider how hierarchy and social expectations shape relationships","ignore status","assume all characters are equal","focus only on punctuation"],
 ["A poem reflects attitudes towards gender and marriage in its period.","connect relevant social context to the writer's presentation","assume every reader shares the same values","use context instead of evidence","ignore the poem's form"],
 ["A modern play explores social pressure on a family.","consider how the social environment shapes conflict and decisions","assume the family is isolated from society","ignore the writer's purpose","describe the plot only"],
 ["A reader uses historical knowledge to interpret an unfamiliar reference.","link relevant context to specific words, events and interpretations","include every fact known about the period","replace close reading with biography","assume context has one fixed effect"],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3]=context[i];add("Literary context","literary-context","OCR J352: understanding literary context","Relate relevant social, historical and cultural contexts to textual evidence.",
 `A reader considers this contextual issue: ${contextLine} Which approach is most effective?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Context should deepen interpretation and remain connected to the text.`);}

const methods=[
 ["The phrase 'the hallway swallowed the final light'","metaphor","simile","onomatopoeia","caesura","The hallway is described as if it could swallow light, creating a metaphor."],
 ["The phrase 'the rain rattled against the roof'","onomatopoeia","personification","rhyme","flashback","The word 'rattled' imitates or evokes the sound being described."],
 ["The words 'silent, sealed, shadowed' appear together.","alliteration","assonance","dramatic irony","soliloquy","The repeated initial consonant sound creates alliteration."],
 ["A writer repeats 'we will remember' at the beginning of several clauses.","anaphora","enjambment","metre","stage direction","Anaphora repeats a phrase at the beginning of successive clauses."],
 ["A narrative moves from a present event to a memory from childhood.","flashback","foreshadowing","cliffhanger","refrain","A flashback shifts the narrative to an earlier event."],
 ["A short sentence follows a long descriptive passage.","change of pace","semantic field","regular rhyme","unreliable narration","A short sentence can interrupt the flow and create emphasis or urgency."],
 ["A character's actions contradict their claims of honesty.","characterisation through contrast","direct exposition","pathetic fallacy","free verse","The contrast encourages the reader to question the character's sincerity."],
 ["A recurring image appears at important moments in the text.","motif","simile","caesura","rhetorical question","A motif is a recurring image or idea that develops meaning across a text."],
 ["The final stanza changes from uncertainty to confidence.","structural shift","fixed narrative viewpoint","alliteration","stage direction","A shift in tone can signal development in the speaker's thinking."],
 ["A writer uses first-person narration for a character with limited knowledge.","restricted narrative perspective","omniscient narration","dramatic aside","regular metre","First-person narration limits the reader to the narrator's knowledge and interpretation."],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3,why]=methods[i];add("Critical reading and exam skills","language-form-structure-and-narrative","OCR J352: analysis of writers' methods","Explain how language, form and structure create effects.",
 `A student identifies this feature in a text: ${contextLine}. Which method is most clearly involved?`,answer,[d1,d2,d3],why);}

const response=[
 ["A question asks how a writer presents guilt.","identify the focus word and build an argument around the writer's presentation of guilt","write everything remembered about the plot","describe the writer's life","list every character"],
 ["A candidate selects a quotation containing an unusual adjective.","analyse the adjective's connotations and effect in context","copy a longer quotation without comment","identify the part of speech only","replace the quotation with a plot summary"],
 ["A character's silence could suggest fear or defiance.","consider both interpretations and support the stronger reading with evidence","choose one without explanation","assume silence has no meaning","avoid referring to the text"],
 ["A candidate wants to include context in a paragraph.","link one relevant contextual point to the writer's presentation and evidence","add a long paragraph of historical facts","replace textual analysis with context","include unrelated dates"],
 ["A candidate is writing about a poem's final stanza.","explain how the ending develops or challenges ideas established earlier","describe only the final word","ignore the rest of the poem","assume every ending gives complete closure"],
 ["A candidate has limited time in the exam.","plan a clear argument and prioritise relevant evidence and analysis","write an unplanned plot summary","spend all the time copying the question","include every quotation memorised"],
 ["Several techniques appear in one extract.","select the methods most relevant to the question and analyse their effects","name every technique without explaining it","ignore the question focus","write a glossary of terminology"],
 ["A candidate compares two writers' presentations of responsibility.","organise the response around a comparative argument and link evidence from both texts","write two unrelated summaries","compare only the titles","assume both writers agree"],
 ["A candidate is unsure whether a quotation is accurate.","use a shorter accurate reference or precise textual detail rather than inventing wording","invent a quotation that sounds plausible","avoid all textual evidence","attribute a quotation to a different writer"],
 ["A candidate finishes an analytical paragraph.","check that it answers the question and develops the overall argument","add an unrelated quotation","repeat the opening sentence without development","introduce a new text not on the paper"],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3]=response[i];add("Critical reading and exam skills","planning-and-writing-a-literature-response","OCR J352: exam response skills","Plan and develop a focused literary argument using evidence and analysis.",
 `During an English Literature exam, ${contextLine} Which next step is most effective?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. A focused response selects evidence and analysis that directly addresses the task.`);}

const character=[
 ["A character gives away their only coat to help someone who is cold.","revealing action","setting description","narrative viewpoint","regular rhyme","The action reveals generosity through behaviour rather than direct description."],
 ["A confident character is placed beside a hesitant character with contrasting qualities.","foil","protagonist","narrator","chorus","A foil is a character whose contrasting qualities highlight another character's traits."],
 ["A character changes from trusting to suspicious after repeated betrayals.","character development","static characterisation","pathetic fallacy","rhyme scheme","A change in attitudes and behaviour shows development across the text."],
 ["A narrator insists they are truthful but repeatedly contradicts their own account.","unreliable narration","omniscient narration","objective stage direction","third-person limited narration","Contradictions make the reader question whether the narrator can be trusted."],
 ["A character's clenched fists are described before they speak.","indirect characterisation","direct exposition","a change of setting","a narrative flashback","Physical details can imply emotion without naming it directly."],
 ["A character repeatedly refers to a lost home when explaining their choices.","character motivation","dramatic irony","metre","narrative viewpoint","The repeated reference reveals an underlying reason for the character's behaviour."],
 ["A minor character challenges the protagonist's assumptions and changes their decision.","catalyst for change","static background figure","unrelated subplot","omniscient narrator","The character's challenge triggers a change in the protagonist's thinking or actions."],
 ["A character speaks politely in public but uses dismissive language in private.","contrasting public and private presentation","direct exposition","pathetic fallacy","regular stanza form","The contrast suggests the character is managing appearances or concealing their views."],
 ["A character's speech becomes shorter and more hesitant as pressure increases.","changing speech pattern","fixed chronology","setting symbolism","rhyme scheme","Fragmented or hesitant speech can communicate distress or uncertainty."],
 ["A relationship is defined by one character controlling the other's choices.","power imbalance","comic relief","narrative flashback","regular metre","The imbalance reveals how power operates within the relationship."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=character[i];add("Modern prose and drama","characterisation-and-relationships","OCR J352 Component 1: modern prose or drama","Interpret how actions, dialogue and relationships construct character.",
 `A writer presents a character in this way: ${context} Which analytical concept is most relevant?`,answer,[d1,d2,d3],why);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-J352-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"English Literature",examBoard:"OCR",specificationCode:"J352",specificationVersion:"OCR GCSE English Literature J352",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTION_COUNT=OCR_GCSE_ENGLISH_LITERATURE_J352_QUESTIONS.length;
