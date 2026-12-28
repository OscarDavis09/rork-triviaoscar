import type { ExamRaceQuestion } from "./exam-race-question-bank";

type Draft={topic:string;subtopic:string;reference:string;objective:string;question:string;answer:string;distractors:[string,string,string];explanation:string};
const drafts:Draft[]=[];
const add=(topic:string,subtopic:string,reference:string,objective:string,question:string,answer:string,distractors:[string,string,string],explanation:string)=>drafts.push({topic,subtopic,reference,objective,question,answer,distractors,explanation});

const imagery=[
 ["The moon hung above the rooftops like a silver coin.","simile","metaphor","personification","alliteration","The comparison uses 'like' to compare the moon to a silver coin."],
 ["The wind whispered through the empty street.","personification","onomatopoeia","hyperbole","assonance","The wind is given the human action of whispering."],
 ["A thousand worries crowded his mind.","metaphor","simile","rhyme","dramatic irony","The worries are presented as if they were people physically crowding a space."],
 ["Her anger was a volcano waiting to erupt.","metaphor","simile","euphemism","refrain","The anger is directly equated with a volcano to suggest pressure and potential violence."],
 ["The old floorboards groaned beneath every step.","personification","oxymoron","enjambment","foreshadowing","The floorboards are given the human action of groaning."],
 ["The classroom buzzed like a beehive.","simile","metaphor","symbolism","caesura","The word 'like' makes an explicit comparison with a beehive."],
 ["The city swallowed the travellers whole.","personification","literal description","understatement","rhetorical question","The city is given the ability to swallow, making it seem powerful and consuming."],
 ["A blanket of fog covered the harbour.","metaphor","simile","irony","allusion","The fog is described as a blanket without using 'like' or 'as'."],
 ["The silence was deafening.","paradox","onomatopoeia","euphemism","assonance","The phrase combines apparently contradictory ideas to emphasise the intensity of the silence."],
 ["The clock devoured the final minutes.","personification","simile","consonance","flashback","The clock is given the human or animal action of devouring time."],
] as const;
for(let i=0;i<10;i++){const [line,answer,d1,d2,d3,why]=imagery[i];add("Language, form and structure","figurative-language","Pearson 1ET0: AO2 language analysis","Identify how a writer's figurative language creates meaning.",
 `In the original practice line “${line}”, which technique is most clearly used?`,answer,[d1,d2,d3],why);}

const language=[
 ["The repeated word 'never' appears three times in a paragraph.","repetition","rhyme","metre","stage direction","Repetition draws attention to an idea and can intensify the speaker's feeling."],
 ["A writer repeatedly uses words such as 'bleak', 'barren' and 'withered'.","semantic field","extended dialogue","regular metre","dramatic irony","The words belong to a shared semantic field associated with lifelessness or decay."],
 ["A sentence begins with the same phrase in three consecutive clauses.","anaphora","enjambment","simile","flashback","Anaphora is repetition at the beginning of successive clauses or lines."],
 ["A writer uses 'crash', 'clang' and 'clatter'.","onomatopoeia","euphemism","oxymoron","caesura","These words imitate or evoke the sounds they describe."],
 ["A character says, 'I am absolutely delighted,' while the surrounding description shows clear distress.","verbal irony","literal statement","alliteration","foreshadowing","The spoken words conflict with the apparent meaning or situation, creating irony."],
 ["Several words begin with the same consonant sound in 'cold corridors closed around him'.","alliteration","assonance","metaphor","soliloquy","Alliteration repeats an initial consonant sound across nearby words."],
 ["A poet repeats long 'o' sounds in several nearby words.","assonance","alliteration","consonance","dramatic irony","Assonance is the repetition of vowel sounds within nearby words."],
 ["A writer describes a character as 'economical with the truth'.","euphemism","hyperbole","onomatopoeia","enjambment","The softened phrase replaces a more direct description such as lying."],
 ["A narrator calls a tiny delay 'the longest century of my life'.","hyperbole","understatement","literal description","stage direction","The deliberate exaggeration emphasises the narrator's impatience."],
 ["A writer describes a character's expression as 'not entirely friendly'.","understatement","hyperbole","personification","rhyme","The description deliberately minimises the severity of the expression."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=language[i];add("Language, form and structure","language-methods-and-effects","Pearson 1ET0: AO2 analysis of language","Explain how word choices and patterns shape a reader's interpretation.",
 `A student is analysing this writer's choice: ${context} Which term best identifies the method?`,answer,[d1,d2,d3],why);}

const structure=[
 ["The narrative begins with the protagonist receiving a threatening letter, then moves back to explain how it arrived.","in medias res","cyclical structure","chronological exposition","unreliable narration","Beginning in the middle of an event immediately creates questions and draws the reader into the action."],
 ["The final paragraph repeats an image from the opening, but its meaning has changed.","cyclical structure","linear chronology","unresolved dialogue","a subplot","Returning to an opening image creates a sense of completion while showing how events have changed its significance."],
 ["A writer hints early that a character's decision will have serious consequences.","foreshadowing","flashback","comic relief","direct address","Foreshadowing plants clues about later events and builds anticipation."],
 ["The narrative pauses in the present to describe an event from the protagonist's childhood.","flashback","foreshadowing","climax","denouement","A flashback interrupts the current timeline to reveal an earlier event."],
 ["Short sentences and rapid dialogue appear as a character tries to escape.","accelerated pace","static description","cyclical structure","omniscient narration","Short sentences and quick exchanges can speed up the pace and create urgency."],
 ["A calm description is followed by a sudden violent event.","contrast","refrain","regular rhyme","direct characterisation","The shift from calm to violence makes the event more shocking."],
 ["The story withholds the identity of a speaker until the final paragraph.","delayed revelation","exposition","chronological summary","comic resolution","Withholding information sustains suspense and encourages the reader to revise earlier assumptions."],
 ["The narrative moves from a crowded public square to a silent locked room.","shift in setting","change in narrative tense only","rhyme scheme","soliloquy","The movement between contrasting settings can alter mood and reflect a character's changing circumstances."],
 ["A chapter ends at the moment a door begins to open, and the next chapter starts elsewhere.","cliffhanger","resolution","flash-forward","refrain","The unresolved moment encourages the reader to continue to discover what happens."],
 ["The final scene leaves two possible explanations for what has happened.","ambiguous ending","fully resolved ending","linear exposition","omniscient summary","An ambiguous ending leaves interpretation open rather than confirming one definitive explanation."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=structure[i];add("Language, form and structure","narrative-structure","Pearson 1ET0: AO2 structure analysis","Analyse how a writer organises a text to shape tension, pace and meaning.",
 `In a literary text, ${context} Which structural method is being used?`,answer,[d1,d2,d3],why);}

const character=[
 ["A character repeatedly avoids answering direct questions about their past.","evasive dialogue","physical setting","omniscient narration","regular rhyme","The character's refusal to answer can suggest secrecy, guilt or fear without stating it directly."],
 ["A character gives away their coat to someone who is shivering, despite being cold themselves.","revealing action","stage scenery","narrative exposition","pathetic fallacy","The action reveals generosity through behaviour rather than an explicit description."],
 ["A confident character is placed beside a hesitant character with contrasting behaviour.","foil","protagonist","narrator","chorus","A foil is a character whose contrasting qualities highlight another character's traits."],
 ["A character begins by trusting everyone but gradually becomes suspicious after repeated betrayals.","character development","static characterisation","setting description","dramatic aside","The change in attitudes and behaviour shows development across the text."],
 ["A narrator insists they are honest, but repeatedly contradicts their own account.","unreliable narrator","omniscient narrator","objective stage direction","third-person limited narrator","Contradictions make the reader question whether the narrator's version can be trusted."],
 ["A character speaks politely to a powerful figure but uses dismissive language about them privately.","contrasting public and private presentation","direct exposition","pathetic fallacy","regular stanza form","The contrast suggests the character is managing appearances or concealing their real views."],
 ["A writer describes a character's clenched fists before the character speaks.","indirect characterisation through physical detail","direct statement of the character's history","a change in setting","a narrative flashback","Physical detail can imply anger or tension without naming the emotion."],
 ["A character's repeated references to a lost home reveal what motivates their choices.","character motivation","dramatic irony","metre","narrative viewpoint","The recurring reference identifies an underlying reason for the character's behaviour."],
 ["A minor character challenges the protagonist's assumptions and forces them to reconsider a decision.","catalyst for change","static background figure","unrelated subplot","omniscient narrator","The character's challenge triggers a change in the protagonist's thinking or actions."],
 ["A character's language becomes increasingly fragmented as pressure rises.","changing speech pattern","fixed narrative chronology","setting symbolism","regular rhyme scheme","Fragmented speech can communicate distress, uncertainty or loss of control."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=character[i];add("Shakespeare and Post-1914 Literature","characterisation-and-relationships","Pearson 1ET0 Component 1: Shakespeare and post-1914 literature","Interpret how dialogue, actions and relationships construct character.",
 `A writer presents a character in this way: ${context} Which analytical concept is most relevant?`,answer,[d1,d2,d3],why);}

const setting=[
 ["A storm begins as two characters argue and intensifies as their conflict grows.","pathetic fallacy","dramatic irony","metre","direct address","Weather mirrors or reinforces the emotional atmosphere, a form of pathetic fallacy."],
 ["A locked room is repeatedly associated with a character who cannot escape social expectations.","symbolic setting","unreliable narration","onomatopoeia","flashback","The room functions symbolically, representing restriction as well as being a physical place."],
 ["A writer contrasts a wealthy drawing room with a crowded workers' street.","social contrast through setting","cyclical structure","soliloquy","assonance","The contrasting locations can expose differences in class, comfort and power."],
 ["A character walks through an unfamiliar city at night, unable to recognise landmarks.","disorientating atmosphere","comic relief","omniscient narration","regular metre","Unfamiliar surroundings and darkness can create uncertainty and vulnerability."],
 ["A rural landscape is described as peaceful while the characters' relationships are hostile.","contrast between setting and character conflict","pathetic fallacy","direct characterisation","rhyme","The calm setting contrasts with the conflict, making the tension more noticeable."],
 ["A cramped house is described through blocked doorways and narrow corridors.","spatial imagery suggesting confinement","analepsis","alliteration","dramatic irony","The restricted physical space can symbolise limited freedom or opportunity."],
 ["A recurring railway station marks departures, reunions and missed opportunities.","motif","one-off simile","unreliable narration","caesura","A recurring image or situation becomes a motif that develops meaning across the text."],
 ["A description of a factory focuses on smoke, noise and exhausted workers.","industrial setting","pastoral setting","romantic idealisation","unseen narration","The industrial details establish the environment and can support ideas about labour and social conditions."],
 ["The same garden appears first in summer and later as an abandoned, overgrown space.","setting used to reflect change over time","dramatic aside","fixed point of view","rhyme scheme","The altered setting reflects the passage of time and may parallel changes in characters or relationships."],
 ["A public celebration is described from the perspective of someone excluded from the crowd.","setting filtered through viewpoint","objective narration","omniscient exposition","regular metre","The narrator's position shapes which details are noticed and how the setting is interpreted."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=setting[i];add("Shakespeare and Post-1914 Literature","setting-atmosphere-and-context","Pearson 1ET0: language, form, structure and context","Explain how setting and atmosphere contribute to character, theme and context.",
 `Consider this presentation of place: ${context} Which interpretation is best supported?`,answer,[d1,d2,d3],why);}

const drama=[
 ["A character is alone on stage and speaks their thoughts at length.","soliloquy","aside","chorus","duologue","A soliloquy allows the audience to hear a character's private thoughts when no other character is present."],
 ["A character briefly speaks to the audience while other characters on stage do not hear.","aside","soliloquy","entrance","stage setting","An aside is heard by the audience but is not intended to be heard by the other characters."],
 ["The audience knows that a letter contains a betrayal, but the character reading it does not.","dramatic irony","verbal irony","comic relief","flashback","Dramatic irony occurs when the audience knows something important that a character does not."],
 ["The script states: '[She pauses, then hides the photograph.]'","stage direction","soliloquy","rhyme scheme","narrative flashback","Stage directions guide performance through movement, gesture, tone or action."],
 ["A character enters immediately after another character has made a damaging accusation about them.","entrance used to heighten tension","caesura","refrain","unreliable narration","The timing of the entrance makes the accusation immediate and intensifies the dramatic moment."],
 ["A prop is repeatedly handled by a character whenever a difficult subject is mentioned.","symbolic use of a prop","omniscient narration","enjambment","chronological exposition","A recurring prop can become a symbol associated with a character or theme."],
 ["A pause follows a character's confession before anyone responds.","dramatic pause","flash-forward","metaphor","rhyme","The pause gives the confession weight and allows the audience to register the reaction."],
 ["A character's public speech praises a leader, while the audience has seen the leader behave cruelly.","dramatic irony","literal exposition","assonance","pathetic fallacy","The audience's knowledge makes the public praise seem false or disturbing."],
 ["Two characters speak at once and their lines overlap.","overlapping dialogue","soliloquy","narrative summary","regular stanza","Overlapping dialogue can convey conflict, urgency or competing voices."],
 ["A character leaves the stage without answering a direct accusation.","exit as a dramatic choice","omniscient narration","simile","cyclical structure","The exit can communicate avoidance, power, shame or refusal without further dialogue."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=drama[i];add("Shakespeare and Post-1914 Literature","dramatic-methods","Pearson 1ET0 Component 1: Shakespeare and post-1914 drama","Analyse how theatrical methods shape audience response.",
 `In a play, ${context} Which dramatic method is most clearly involved?`,answer,[d1,d2,d3],why);}

const poetry=[
 ["A poem has fourteen lines and follows a recognisable pattern of argument or reflection.","sonnet","ballad","free verse","dramatic monologue","A sonnet traditionally has fourteen lines and often develops an argument, reflection or turn in thought."],
 ["A poem tells a story through a sequence of stanzas and often uses a strong rhythm.","ballad","sonnet","haiku","prose paragraph","A ballad is a narrative poem, commonly organised into stanzas with a strong rhythm."],
 ["A line continues grammatically into the next line without punctuation at the end.","enjambment","caesura","end-stopping","refrain","Enjambment carries a sentence or phrase beyond the line ending."],
 ["A strong pause appears in the middle of a poetic line.","caesura","enjambment","alliteration","volta","A caesura is a pause within a line, often created by punctuation."],
 ["A poem changes direction in argument or tone at a particular point.","volta","refrain","stanza","assonance","A volta is a turn or shift in thought, often associated with sonnets."],
 ["The final line of each stanza repeats exactly.","refrain","enjambment","caesura","metaphor","A refrain is a repeated line or phrase that can reinforce a central idea."],
 ["A poem uses no consistent pattern of metre or rhyme.","free verse","heroic couplets","sonnet","ballad stanza","Free verse does not follow a fixed traditional metre or rhyme scheme."],
 ["Two consecutive lines rhyme and form a pair.","rhyming couplet","blank verse","enjambment","caesura","A rhyming couplet is a pair of consecutive lines that rhyme."],
 ["A poem is written in unrhymed iambic pentameter.","blank verse","free verse","ballad","limerick","Blank verse is unrhymed poetry commonly written in iambic pentameter."],
 ["A speaker addresses an absent person or abstract idea directly.","apostrophe","alliteration","flashback","dramatic irony","Apostrophe is direct address to someone absent, dead or an abstract concept."],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3,why]=poetry[i];add("19th-century Novel and Poetry since 1789","poetic-form-and-structure","Pearson 1ET0 Component 2: poetry since 1789","Identify poetic forms and structural choices and explain their effects.",
 `A student describes a poem: ${context} Which poetic term is most accurate?`,answer,[d1,d2,d3],why);}

const comparison=[
 ["Both poems present memory as comforting, but one gradually reveals that memory can also be painful.","a comparative argument that recognises similarity and difference","a list of techniques from poem one only","a summary of both poems with no comparison","a claim that the poems must have identical meanings"],
 ["One poem uses a regular rhyme scheme while the other uses free verse.","compare how form supports each poet's ideas","assume the poem with rhyme is automatically happier","ignore structure because only language matters","describe the rhyme scheme without linking it to meaning"],
 ["A student writes, 'Both poets explore isolation; however, the first presents it as chosen while the second presents it as imposed.'","a clear comparative thesis","a plot summary","a quotation without interpretation","an unsupported statement about author biography"],
 ["A student notices that both poems use natural imagery but create different moods.","compare the different effects of similar methods","state that the poems are identical","identify the technique without explaining its effect","focus only on the poets' dates of birth"],
 ["A student compares a named anthology poem with another poem from the same collection.","use precise references from both poems and compare their methods","write two unrelated essays with no links","compare the titles only","retell the poems in chronological order"],
 ["Two unseen poems explore the effects of separation.","compare the poets' perspectives and how language, form and structure shape them","assume the poems share the same speaker","identify every adjective without considering meaning","avoid discussing differences"],
 ["A student writes, 'Likewise' and then explains a contrasting image in the second poem.","use a comparative connective to develop a relevant contrast","use a connective but avoid analysing the evidence","change topic without explaining the relationship","repeat the first paragraph"],
 ["A student selects a short quotation from each poem and analyses a key word in both.","integrate evidence into a comparative analysis","replace analysis with long plot summary","quote entire poems without comment","focus only on punctuation"],
 ["One poem presents conflict as destructive, while another presents it as necessary for change.","explore a nuanced difference in the poets' viewpoints","claim that both poems communicate exactly the same message","ignore the theme and list line lengths","assume the later poem is always more positive"],
 ["A comparison reaches a conclusion about how the poets' overall attitudes differ.","synthesise the comparison into a judgement","introduce an unrelated third poem","repeat every quotation without interpretation","describe the poems' publication dates only"],
] as const;
for(let i=0;i<10;i++){const [context,answer,d1,d2,d3]=comparison[i];add("19th-century Novel and Poetry since 1789","comparative-analysis","Pearson 1ET0 Component 2: anthology and unseen poetry comparison","Develop a comparative argument supported by evidence from both texts.",
 `A candidate is comparing two poems and observes: ${context} Which approach best develops the response?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Strong comparison links both writers' choices to the ideas and effects created.`);}

const context=[
 ["A nineteenth-century novel presents a servant with few choices because of their social position.","consider how class and social hierarchy shape the character's opportunities","assume every character shares the same wealth","ignore the historical setting entirely","treat the servant's position as a biological trait"],
 ["A Victorian text presents a woman whose choices are restricted by marriage and inheritance laws.","consider how gender expectations and legal structures shape the character's situation","assume the text was written after modern equality legislation","claim that all women in the period had identical experiences","ignore the writer's presentation of power"],
 ["A post-war play presents a family arguing about responsibility for a wider social crisis.","consider how the period's social and political concerns may inform the conflict","assume the play is a factual government report","ignore the historical period","treat the characters as unrelated to the play's ideas"],
 ["A novel contrasts industrial wealth with dangerous working conditions.","consider industrialisation, labour and social inequality as relevant context","assume factories were irrelevant to nineteenth-century society","focus only on the weather","claim that context determines every reader's response"],
 ["A Shakespeare play explores loyalty and political authority for an audience familiar with monarchy.","consider how beliefs about kingship and order may shape the play's meanings","assume the play was written for a modern democratic parliament","ignore power and hierarchy","treat historical context as a substitute for textual evidence"],
 ["A text presents a character who challenges an accepted social convention.","consider how the writer may invite the audience to question contemporary values","assume the character is automatically the author's spokesperson","avoid discussing the text's language","claim that all readers must agree with the character"],
 ["A nineteenth-century novel uses a public institution as a recurring setting.","consider how the institution may reflect social structures of the period","assume the institution has no symbolic or social meaning","focus only on the author's birthplace","ignore how the setting is described"],
 ["A poem written during wartime presents absence and loss.","consider how the experience and cultural context of conflict may inform its imagery","assume all war poems communicate the same viewpoint","ignore the speaker's language","treat the poem as a list of historical facts"],
 ["A modern text presents prejudice through the behaviour of several characters.","consider how the text exposes attitudes and structures rather than assuming one character represents everyone","assume prejudice is only an individual personality flaw","ignore the writer's choices","replace analysis with a biography of the author"],
 ["A reader uses contextual knowledge to interpret a reference in a passage.","connect relevant context to specific textual evidence and the writer's choices","include every fact known about the period","use context instead of analysing the passage","assume context has one fixed meaning for every reader"],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3]=context[i];add(i<5?"Shakespeare and Post-1914 Literature":"19th-century Novel and Poetry since 1789","literary-context","Pearson 1ET0: AO3 understanding of context","Relate relevant historical, social and cultural contexts to the text without replacing close analysis.",
 `A reader considers this contextual issue: ${contextLine} Which approach is strongest?`,answer,[d1,d2,d3],`${answer.charAt(0).toUpperCase()+answer.slice(1)}. Context should illuminate the text and remain connected to evidence and interpretation.`);}

const assessment=[
 ["A student selects a relevant quotation and explains how a particular word shapes the reader's impression.","AO2","AO1","AO3","AO4","AO2 assesses analysis of writers' use of language, form and structure."],
 ["A student develops a coherent personal interpretation supported by textual references.","AO1","AO2","AO3","AO4","AO1 focuses on informed personal response, critical understanding and textual references."],
 ["A student explains how a text reflects attitudes and beliefs from the period in which it was produced.","AO3","AO1","AO2","AO4","AO3 assesses understanding of the relationship between texts and their contexts."],
 ["A student writes accurately using clear sentences, spelling and punctuation.","AO4","AO1","AO2","AO3","AO4 assesses the quality of written expression, including spelling, punctuation and grammar."],
 ["A paragraph makes a claim, supports it with a short quotation and analyses the writer's method.","a developed analytical argument","a plot summary","a list of disconnected quotations","a contextual fact sheet","A developed argument links a clear point, evidence and analysis to the question."],
 ["A student includes a quotation but does not explain any of its words or methods.","the response needs analysis of how the evidence creates meaning","the quotation alone fully satisfies AO2","the student should add more plot summary","the response has already completed AO3","Evidence needs to be interpreted; selecting a quotation is not the same as analysing it."],
 ["A student offers two plausible readings of an image and weighs which is better supported.","explore alternative interpretations","avoid making any argument","replace the text with personal opinion","summarise the plot","Considering alternative interpretations can demonstrate critical engagement when supported by evidence."],
 ["A student writes an introduction that repeats the question but gives no argument.","establish a clear line of argument in response to the question","add a long biography of the writer","list every event in the text","include unrelated contextual dates","A focused introduction should establish the interpretation or argument that the response will develop."],
 ["A student uses a long quotation and then paraphrases it without comment.","select concise evidence and analyse specific choices","increase quotation length further","avoid discussing language","replace the evidence with a plot summary","Short, well-chosen evidence makes it easier to analyse precise words and methods."],
 ["A student plans an essay around the question's key idea rather than retelling the story.","maintain a relevant argument throughout","write a chronological plot summary","discuss every character equally","ignore the wording of the task","A relevant argument keeps the response focused on the task and the writer's presentation of ideas."],
] as const;
for(let i=0;i<10;i++){const [contextLine,answer,d1,d2,d3,why]=assessment[i];add("Critical reading and assessment skills","assessment-objectives-and-response","Pearson 1ET0: assessment objectives AO1–AO4","Apply the assessment objectives and construct a focused analytical response.",
 `A candidate is working on this task: ${contextLine} What is the most appropriate assessment focus or improvement?`,answer,[d1,d2,d3],why);}

const toQuestion=(draft:Draft,index:number):ExamRaceQuestion=>{
 const options=[draft.answer,...draft.distractors],shift=index%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`PEARSON-1ET0-${String(index+1).padStart(3,"0")}`,qualification:"GCSE",subject:"English Literature",examBoard:"Pearson Edexcel",specificationCode:"1ET0",specificationVersion:"Pearson Edexcel GCSE English Literature 1ET0, Specification Issue 2 (June 2019)",topic:draft.topic,subtopic:draft.subtopic,tier:"Not applicable",difficulty:"Standard",questionType:"multiple-choice",question:draft.question,answers,correctAnswerIndex:answers.indexOf(draft.answer) as 0|1|2|3,explanation:draft.explanation,learningObjective:draft.objective,specificationReference:draft.reference,originalityChecked:true};
};
export const PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS:ExamRaceQuestion[]=drafts.map(toQuestion);
export const PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTION_COUNT=PEARSON_GCSE_ENGLISH_LITERATURE_1ET0_QUESTIONS.length;
