import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const shakespeare=[
 ["A character speaks alone on stage, revealing private thoughts that other characters cannot hear.","soliloquy","aside","chorus","stage direction","A soliloquy reveals a character's private thoughts directly to the audience."],
 ["The audience knows that a character has been deceived, but the character does not.","dramatic irony","verbal irony","comic relief","foreshadowing","Dramatic irony occurs when the audience knows something that a character does not."],
 ["A character briefly addresses the audience while other characters on stage cannot hear.","aside","soliloquy","duologue","entrance","An aside is a comment intended for the audience rather than the other characters."],
 ["A character's public loyalty conflicts with their private ambition.","conflict between appearance and reality","pathetic fallacy","regular metre","unreliable stage setting","The contrast between public behaviour and private motivation can expose deception or ambition."],
 ["A repeated image of darkness appears whenever a character considers a harmful action.","motif","flashback","comic relief","narrative exposition","A recurring image becomes a motif and can develop an association with a theme or character."],
 ["A character's language shifts from controlled verse to fragmented prose during distress.","change in speech pattern","change in setting","cyclical structure","unseen narration","A shift in speech form can reflect a change in status, emotion or control."],
 ["A warning early in the play anticipates a later tragedy.","foreshadowing","denouement","refrain","flashback","Foreshadowing prepares the audience for later events and builds tension."],
 ["A character's entrance interrupts a tense exchange at a crucial moment.","dramatic timing","enjambment","semantic field","omniscient narration","The timing of an entrance can heighten tension and change the power dynamic on stage."],
 ["A character uses a long speech to persuade another character to act.","rhetoric","stage scenery","caesura","narrative viewpoint","Rhetorical choices can reveal persuasion, manipulation or a character's priorities."],
 ["A final scene restores an image from the opening but gives it a changed meaning.","cyclical structure","linear exposition","aside","unresolved subplot","A return to an earlier image can create closure while highlighting how events have changed its meaning."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=shakespeare[i];add("Shakespeare","shakespearean-drama","AQA 8702 Paper 1: Shakespeare","Analyse dramatic methods and how Shakespeare shapes character, theme and audience response.",
 `When studying a Shakespeare play, a student notices that ${context} Which concept is most relevant?`,answer,[d1,d2,d3],why);}

const novel=[
 ["A narrator describes a wealthy household in great detail while a poor family is shown briefly in the background.","contrast in social class","dramatic irony","regular rhyme","soliloquy","The unequal attention to different households can reveal the writer's interest in class and social hierarchy."],
 ["A character's inheritance determines whether they can remain in their home.","social and economic context","onomatopoeia","free verse","stage direction","Inheritance and property can shape power, security and opportunity in nineteenth-century fiction."],
 ["A writer introduces a mysterious visitor before explaining their connection to the protagonist.","delayed revelation","direct exposition","refrain","comic resolution","Withholding information creates suspense and encourages the reader to question the visitor's purpose."],
 ["The narrator describes a character's appearance but leaves their motives uncertain.","indirect characterisation","complete omniscience","dramatic aside","rhyming couplet","The reader must infer character from selected details rather than being told the character's motives."],
 ["A recurring description of a decaying building parallels a family's decline.","symbolic setting","unrelated scenery","direct speech","narrative tense","The building becomes symbolic of the family's deteriorating circumstances."],
 ["A character's polite speech contrasts with their cruel actions.","contrast between words and behaviour","literal exposition","pathetic fallacy","free indirect speech only","The contradiction encourages the reader to question the character's sincerity."],
 ["A chapter ends before the reader learns whether a character has survived an accident.","cliffhanger","resolution","flashback","chronological summary","An unresolved ending sustains suspense and encourages the reader to continue."],
 ["A character's fortunes change after a chance meeting.","turning point","refrain","caesura","stage direction","A turning point changes the direction of the narrative or a character's circumstances."],
 ["A narrator repeatedly uses words associated with debt, duty and obligation.","semantic field","soliloquy","enjambment","dramatic irony","The semantic field links separate details and reinforces the text's concern with responsibility or financial pressure."],
 ["The ending reveals that an apparently reliable narrator has hidden key information.","reassessment of narrative reliability","fixed viewpoint","regular metre","direct characterisation","The revelation changes how the reader interprets earlier events and the narrator's account."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=novel[i];add("19th-century novel","nineteenth-century-fiction","AQA 8702 Paper 1: 19th-century novel","Interpret how nineteenth-century writers use narrative, character and setting.",
 `In a nineteenth-century novel, ${context} Which interpretation is best supported?`,answer,[d1,d2,d3],why);}

const modern=[
 ["A character refuses to accept an unfair rule even when doing so puts them at risk.","resistance to authority","pathetic fallacy","regular rhyme","narrative exposition","The character's decision can reveal conflict between personal values and social power."],
 ["A community repeats a rumour until it is treated as fact.","collective pressure and conformity","a change in narrative tense","a sonnet form","a flashback","The spread of the rumour shows how group behaviour can shape beliefs and actions."],
 ["A character is treated differently because of their background.","prejudice and social exclusion","onomatopoeia","enjambment","a change in metre","The treatment exposes assumptions or structures that disadvantage the character."],
 ["A character's private memories conflict with the public version of an event.","competing perspectives","regular rhyme","a stage exit","literal exposition","Different accounts can reveal bias and encourage the reader to question whose version is trusted."],
 ["A character gains influence by controlling access to information.","power through knowledge","pathetic fallacy","comic relief","a fixed setting","Control of information can become a source of authority over other characters."],
 ["A relationship changes after one character makes a sacrifice.","development in relationships","a change in poetic form","a direct address","a narrative flash-forward","The sacrifice can reveal loyalty and alter how characters understand one another."],
 ["A character's silence is interpreted differently by two other characters.","ambiguity and perspective","a fixed omniscient explanation","a regular stanza pattern","a literal stage direction","The different interpretations show that silence can be ambiguous and shaped by perspective."],
 ["A repeated object becomes associated with a character's lost freedom.","symbolism","alliteration","a plot summary","a change in tense","The object develops symbolic meaning through its repeated association with freedom or restriction."],
 ["A character's final decision challenges the values of their community.","individual versus society","a change in rhyme scheme","a narrative flashback","a comic aside","The conflict explores the tension between personal conviction and collective expectations."],
 ["A writer presents a hopeful ending without resolving every conflict.","qualified resolution","complete closure","a cliffhanger with no resolution","chronological exposition","A qualified resolution offers hope while acknowledging that some difficulties remain."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=modern[i];add("Modern texts","modern-literature","AQA 8702 Paper 2: modern texts","Analyse how modern writers present relationships, conflict, power and social ideas.",
 `In a modern text, ${context} Which idea or method is most relevant?`,answer,[d1,d2,d3],why);}

const poetry=[
 ["A poem uses a regular pattern of end rhyme throughout its stanzas.","rhyme scheme","enjambment","caesura","dramatic irony","A rhyme scheme is the organised pattern of rhyming line endings."],
 ["A sentence continues across a line break without punctuation.","enjambment","end-stopping","caesura","alliteration","Enjambment carries syntax and meaning into the next line."],
 ["A strong pause appears in the middle of a line.","caesura","enjambment","refrain","assonance","A caesura is a pause within a poetic line."],
 ["A poem changes direction in thought or argument near its conclusion.","volta","refrain","alliteration","ballad stanza","A volta is a turn or shift in a poem's argument or perspective."],
 ["A phrase is repeated at the end of several stanzas.","refrain","caesura","simile","flashback","A refrain is a repeated line or phrase that reinforces an idea."],
 ["A poem presents a speaker telling a story through a sequence of events.","narrative poem","lyric poem only","dramatic aside","unreliable stage direction","A narrative poem tells a story and often develops events or characters."],
 ["A poet uses a sonnet to develop an argument before reaching a final turn.","sonnet form","free verse","blank verse only","prose narration","A sonnet's compact form can develop an argument or reflection, often with a volta."],
 ["A poem has no fixed pattern of metre or rhyme.","free verse","heroic couplets","regular ballad metre","blank verse","Free verse is not organised by a fixed traditional metre or rhyme scheme."],
 ["A poem compares two experiences of loss through different natural images.","extended comparison","literal description only","dramatic irony","a stage direction","The comparison can reveal similarities and differences in how each experience is understood."],
 ["A poet addresses an absent person directly.","apostrophe","assonance","enjambment","foreshadowing","Apostrophe is direct address to someone absent, dead or an abstract idea."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=poetry[i];add("Poetry","poetic-methods-and-form","AQA 8702 Paper 2: poetry anthology","Identify poetic methods and explain how form and structure shape meaning.",
 `In a poem, ${context} Which poetic method is most clearly being used?`,answer,[d1,d2,d3],why);}

const unseen=[
 ["A speaker describes a familiar street as strange after returning years later.","the contrast between remembered and present experience","a fixed account of historical events","a regular rhyme scheme","a direct explanation of the future"],
 ["Two unseen poems describe storms, but one presents danger while the other presents renewal.","compare how each poet shapes a different attitude to the same subject","assume both poems have the same message","summarise each poem without comparison","focus only on the number of lines"],
 ["A poem shifts from first person to second person in its final stanza.","a change in address that may draw the reader into the experience","a change from prose to drama","a fixed narrative viewpoint","a regular metre"],
 ["An unfamiliar poem repeats an image of a locked gate.","consider how the recurring image develops ideas about restriction or opportunity","assume the gate is only a literal object","ignore the repeated image","describe the gate's colour only"],
 ["A poem's final line contradicts the speaker's earlier confidence.","a shift that complicates the speaker's viewpoint","a simple repetition of the opening","a change in rhyme only","an unrelated stage direction"],
 ["A reader encounters an unfamiliar word in a poem.","use the surrounding words and images to infer a plausible meaning","skip the whole stanza","assume the word has only one meaning in every context","replace the word with a random synonym"],
 ["A poem uses irregular line lengths during a description of panic.","the disrupted form may mirror emotional instability","the form proves the speaker is calm","line length has no possible effect","the poem must be a sonnet"],
 ["Two unseen poems use natural imagery to explore time.","compare the different associations and effects created by the imagery","list every natural noun without analysis","assume nature always symbolises peace","avoid discussing the poets' viewpoints"],
 ["A poem begins with a question and ends with an image rather than an answer.","the ending may leave the question open for the reader","the poem has no structure","the question must be rhetorical in every context","the final image is irrelevant"],
 ["A speaker describes an ordinary object in unusually intense language.","the language may reveal the speaker's emotional response","the object must be magical","the description is necessarily factual","the poem contains no imagery"],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3]=unseen[i];add("Unseen poetry","unseen-poetry-analysis","AQA 8702 Paper 2: unseen poetry","Interpret unfamiliar poems using evidence, methods and informed inference.",
 `When analysing an unseen poem, a reader notices that ${context} Which response is strongest?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Use precise evidence from the poem to support the interpretation.`);}

const comparison=[
 ["Both poems explore belonging, but one presents it as secure while the other presents it as fragile.","develop a comparison that explains both a shared theme and a difference","write two separate summaries","assume the poets have identical viewpoints","compare titles only"],
 ["One poem uses a regular rhythm while another uses irregular line lengths.","explain how each structural choice supports the poem's meaning","state that regular rhythm is always positive","ignore form because only imagery matters","list the line lengths without interpretation"],
 ["A candidate compares two characters who respond differently to authority.","compare their choices and the writers' presentation of power","describe each character in separate paragraphs without links","assume one character must be the villain","focus only on names"],
 ["Two poems use the same image of a journey but reach different conclusions.","explore how a shared image can create contrasting meanings","claim that repeated imagery means the poems are identical","avoid discussing the endings","list every metaphor without explaining it"],
 ["A student uses 'whereas' to introduce a contrasting interpretation.","use a comparative connective to develop a clear difference","repeat the same point in different words","change topic without explanation","replace analysis with plot summary"],
 ["A student selects one short quotation from each poem and analyses a key word.","integrate evidence into a focused comparison","quote both poems in full","describe the poems without evidence","compare punctuation only"],
 ["One writer presents isolation as chosen, while another presents it as imposed.","compare the writers' different perspectives on the theme","claim both writers have the same attitude","ignore the theme","summarise the publication history"],
 ["A student notices that both texts use contrast but create different effects.","compare how the method works in each context","state only that contrast is present","assume the effect is identical","avoid discussing the reader"],
 ["A comparison recognises a similarity before explaining an important difference.","develop a balanced comparative argument","avoid making a judgement","write a list of techniques","repeat the question without answering"],
 ["A final paragraph draws together the writers' attitudes and methods.","synthesise the comparison into a supported judgement","introduce an unrelated text","repeat quotations without comment","summarise the plot chronologically"],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3]=comparison[i];add("Comparison and critical response","comparative-analysis","AQA 8702: comparative critical reading","Compare writers' ideas and methods using precise textual evidence.",
 `A student comparing literary texts observes that ${context} Which approach best develops the response?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Comparison should connect both texts to the question and analyse the writers' choices.`);}

const context=[
 ["A nineteenth-century novel presents a character whose opportunities are restricted by inherited wealth.","consider how class and inheritance shape social opportunity","assume all characters have equal status","ignore the period","treat wealth as unrelated to the plot"],
 ["A Shakespeare play explores loyalty to a monarch.","consider how beliefs about kingship and political order may shape the play","assume the play was written for a modern parliament","ignore authority","replace textual analysis with a history essay"],
 ["A poem written during conflict presents absence and loss.","consider how experiences and cultural attitudes to conflict may inform the poem","assume every conflict poem has the same viewpoint","ignore the speaker's language","treat context as a list of dates"],
 ["A modern text presents discrimination through everyday interactions.","consider how the text exposes social attitudes and unequal power","assume prejudice is only an individual flaw","ignore the writer's choices","claim all characters represent the author"],
 ["A nineteenth-century writer presents a poor family in a crowded urban setting.","consider how living conditions and social inequality inform the presentation","assume the setting has no meaning","ignore the description","claim all urban settings are identical"],
 ["A text presents a character challenging an accepted social convention.","consider how the writer invites readers to question contemporary values","assume the character always speaks for the author","avoid discussing the text","treat the convention as universal"],
 ["A Shakespeare character's status affects how others speak to them.","consider how hierarchy and social expectations shape relationships","ignore status","assume all characters are equal","focus only on punctuation"],
 ["A poem reflects attitudes towards gender and marriage in its period.","connect relevant social context to the poet's presentation of relationships","assume every reader shares the same values","use context instead of evidence","ignore the poem's form"],
 ["A modern play explores the effects of social pressure on a family.","consider how the social environment shapes conflict and decisions","assume the family is isolated from society","ignore the writer's purpose","describe the plot only"],
 ["A reader uses historical knowledge to interpret an unfamiliar reference.","link relevant context to specific words, events and interpretations","include every fact known about the period","replace close reading with biography","assume context has one fixed effect"],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3]=context[i];add("Literary context and interpretation","literary-context","AQA 8702: understanding context","Relate relevant social, historical and cultural contexts to textual evidence.",
 `A reader considers this contextual issue: ${contextLine} Which approach is most effective?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Context should deepen interpretation and remain connected to the text.`);}

const methods=[
 ["The phrase 'the corridor swallowed the last light'","metaphor","simile","onomatopoeia","caesura","The corridor is described as if it could swallow light, creating a metaphor."],
 ["The phrase 'the wind whispered'","personification","alliteration","rhyme","flashback","The wind is given a human action."],
 ["The words 'cold, closed, crumbling' appear together.","alliteration","assonance","dramatic irony","soliloquy","The repeated initial consonant sound creates alliteration."],
 ["A writer repeats 'I remember' at the beginning of several sentences.","anaphora","enjambment","metre","stage direction","Anaphora repeats a word or phrase at the beginning of successive clauses."],
 ["A narrative moves from a present event to a memory from childhood.","flashback","foreshadowing","cliffhanger","refrain","A flashback moves the narrative to an earlier event."],
 ["A writer uses a short sentence after a long descriptive passage.","change of pace","semantic field","regular rhyme","unreliable narration","A short sentence can interrupt the flow and create emphasis or urgency."],
 ["A character's actions contradict their claims of kindness.","characterisation through contrast","direct exposition","pathetic fallacy","free verse","The contrast between speech and behaviour encourages the reader to question the character."],
 ["A recurring image appears at key moments in the text.","motif","simile","caesura","rhetorical question","A motif is a recurring image or idea that develops meaning across a text."],
 ["A poem's final stanza changes from uncertainty to confidence.","structural shift","fixed narrative viewpoint","alliteration","stage direction","A shift in tone or viewpoint can signal development in the speaker's thinking."],
 ["A writer chooses first-person narration for a character with limited knowledge.","restricted narrative perspective","omniscient narration","dramatic aside","regular metre","First-person narration limits the reader to the narrator's knowledge and interpretation."],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3,why]=methods[i];add("Language, form and structure","writer-methods","AQA 8702: analysis of language, form and structure","Explain how writers' choices create effects and shape interpretations.",
 `A student identifies this feature in a text: ${contextLine}. Which method is most clearly involved?`,answer,[d1,d2,d3],why);}

const assessment=[
 ["A student makes a clear claim about a character and supports it with a short quotation.","a focused personal response supported by textual evidence","a plot summary without interpretation","a list of contextual facts","a quotation without explanation"],
 ["A student explains how a particular verb creates an impression of threat.","analysis of the writer's language","a summary of the scene","a biography of the writer","a description of the reader's age"],
 ["A student links the writer's presentation of class to the period in which the text was written.","relevant contextual understanding","a list of dates with no link to the text","a description of spelling","a comparison of chapter lengths only"],
 ["A student gives two plausible interpretations of an image and supports both with evidence.","explore alternative interpretations","avoid making any argument","replace evidence with personal opinion","summarise the plot"],
 ["A student writes a paragraph that makes a point, selects evidence and analyses the method.","develop a connected analytical paragraph","write a chronological summary","include quotations without comment","focus only on the writer's biography"],
 ["A student copies a long quotation but does not explain its meaning.","select concise evidence and analyse specific choices","increase quotation length","avoid discussing language","replace analysis with context"],
 ["A student plans their answer around the wording of the question.","maintain a relevant argument throughout","write everything they remember about the text","describe every character equally","ignore the question"],
 ["A student uses a short quotation and explores one word in detail.","analyse how the writer's choice creates meaning","replace analysis with plot summary","quote the whole page","focus only on punctuation"],
 ["A student explains how the ending changes the reader's understanding of an earlier event.","connect structural choices to the text as a whole","describe only the final sentence","ignore earlier events","list the characters"],
 ["A student checks that each paragraph develops the argument rather than repeating it.","maintain a clear line of reasoning","add unrelated facts","repeat the same quotation","avoid a conclusion"],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3]=assessment[i];add("Critical reading and exam skills","assessment-objectives-and-writing","AQA 8702: assessment objectives and written response","Construct a relevant argument and support interpretations with analysis and context.",
 `A candidate is improving an English Literature response: ${contextLine} Which next step is most appropriate?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. A strong response answers the task, uses precise evidence and explains the writer's choices.`);}

const responsePlanning=[
 ["A candidate reads a question asking how a writer presents fear.","identify the focus word and build an argument around the writer's presentation of fear","write everything remembered about the plot","describe the writer's life","list every character"],
 ["A candidate has selected a quotation containing an unusual verb.","analyse the verb's connotations and its effect in context","copy a longer quotation without comment","identify the part of speech only","replace the quotation with a plot summary"],
 ["A candidate has two possible interpretations of a character's silence.","consider both readings and support the stronger interpretation with evidence","choose one without explanation","assume silence has no meaning","avoid referring to the text"],
 ["A candidate wants to include context in a paragraph.","link one relevant contextual point to the writer's presentation and the evidence","add a long paragraph of historical facts","replace textual analysis with context","include unrelated dates"],
 ["A candidate is writing about a poem's ending.","explain how the ending develops or challenges ideas established earlier","describe only the final word","ignore the rest of the poem","assume every ending gives complete closure"],
 ["A candidate has limited time in an exam.","plan a clear argument and prioritise relevant evidence and analysis","write an unplanned plot summary","spend all the time copying the question","include every quotation memorised"],
 ["A candidate notices several techniques in one extract.","select the methods most relevant to the question and analyse their effects","name every technique without explaining it","ignore the question focus","write a glossary of terminology"],
 ["A candidate compares two writers' presentations of power.","organise the response around a comparative argument and link evidence from both texts","write two unrelated summaries","compare only the titles","assume both writers agree"],
 ["A candidate is unsure whether a quotation is accurate.","use a shorter accurate reference or precise textual detail rather than inventing wording","invent a quotation that sounds plausible","avoid all textual evidence","attribute a quotation to a different writer"],
 ["A candidate finishes an essay paragraph.","check that the paragraph has answered the question and developed the overall argument","add an unrelated quotation","repeat the opening sentence without development","introduce a new text not on the paper"],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3]=responsePlanning[i];add("Critical reading and exam skills","planning-and-developing-a-literature-response","AQA 8702: exam response and analytical writing","Plan and develop a focused literary argument under timed conditions.",
 `During an English Literature exam, ${contextLine} Which next step is most effective?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. A focused answer selects evidence and analysis that directly addresses the task.`);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`AQA-8702-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"English Literature",examBoard:"AQA",specificationCode:"8702",specificationVersion:"AQA GCSE English Literature 8702",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTION_COUNT=AQA_GCSE_ENGLISH_LITERATURE_8702_QUESTIONS.length;
