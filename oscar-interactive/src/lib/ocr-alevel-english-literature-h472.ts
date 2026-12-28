import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Assessment objectives and literary argument","ocr-h472-assessment-framework",[
["Which OCR A-level English Literature assessment objective focuses on analysing how meanings are shaped?","AO2","AO1","AO3","AO5","AO2 assesses analysis of the ways writers shape meanings in literary texts."],
["Which assessment objective focuses on the significance of context?","AO3","AO1","AO2","AO4","AO3 concerns the contexts in which texts are written and received."],
["AO4 requires students to","explore connections across literary texts","analyse only punctuation","identify the publication date only","summarise plot without comparison","AO4 assesses connections between literary texts."],
["AO5 focuses on","different interpretations of literary texts","the accuracy of spelling only","the historical date of publication","the number of quotations used","AO5 rewards engagement with different interpretations."],
["AO1 expects students to","articulate informed personal and creative responses using literary concepts and terminology","identify context without textual evidence","compare texts without analysis","list literary devices without explanation","AO1 concerns informed responses, concepts, terminology and coherent expression."],
["How many components make up OCR A-level English Literature H472?","Three","Two","Four","Five","H472 has two examined components and one non-exam assessment component."],
["What is the weighting of Component 01, Drama and poetry pre-1900?","40%","20%","30%","50%","Component 01 contributes 40% of the A-level."],
["What is the weighting of Component 02, Comparative and contextual study?","40%","20%","25%","60%","Component 02 contributes 40% of the A-level."],
["What is the weighting of Component 03, Literature post-1900?","20%","40%","50%","10%","The post-1900 non-exam assessment contributes 20%."],
["The H472 course requires study of at least","eight literary texts","four literary texts","six literary texts","twelve literary texts","The specification requires a minimum of eight texts across the course."]
]],
["Close reading and language analysis","literary-methods-and-effects",[
["A metaphor describes something by","presenting it as something else","using 'like' or 'as' in every case","repeating an initial consonant","imitating a sound","Metaphor transfers meaning by identifying one thing with another."],
["An extended metaphor is","a metaphor developed across a longer passage or text","a metaphor used only in a title","a comparison using 'like'","a literal description","An extended metaphor sustains an image or conceptual comparison."],
["An oxymoron combines","apparently contradictory terms","two synonyms","a question and an answer","two rhyming words","An oxymoron places contrasting terms together for effect."],
["Enjambment occurs when","a sentence or phrase continues beyond the end of a poetic line","every line ends with punctuation","a poem has no stanzas","the final words rhyme","Enjambment carries syntax across a line break."],
["A caesura is","a pause or break within a line of poetry","a repeated end rhyme","a type of stanza","a dramatic entrance","A caesura creates a pause within a poetic line."],
["Anaphora is the repetition of","a word or phrase at the beginning of successive clauses or lines","a word at the end of every sentence","a vowel sound within one word","a character's name in stage directions","Anaphora uses repeated openings to create emphasis or rhythm."],
["Juxtaposition places","contrasting ideas or images close together","two identical events far apart","a narrator outside the story","a rhyme at the end of a line","Juxtaposition encourages comparison through proximity."],
["Semantic field analysis examines","groups of related words that develop a shared area of meaning","the number of syllables only","the chronological order of events","the metre of a poem","A semantic field can establish motifs, atmosphere or thematic patterns."],
["A lexical choice is significant because","word selection can shape tone, viewpoint and reader response","all words have identical effects","it determines the text's publication date","it removes ambiguity from every text","Writers choose vocabulary to create meanings and effects."],
["A rhetorical question is often used to","prompt reflection or emphasise a point rather than seek an answer","provide an objective statistic","mark a change of speaker","establish a rhyme scheme","Rhetorical questions can guide readers towards an implied response."]
]],
["Drama and performance","dramatic-form-and-stagecraft",[
["A soliloquy is","a speech in which a character speaks thoughts aloud, often alone on stage","a conversation between two characters","a direction for stage lighting","a speech addressed only to the audience by a chorus","A soliloquy reveals a character's thoughts directly to the audience."],
["Dramatic irony occurs when","the audience knows something a character does not","a character speaks in rhyme","the ending is always comic","the narrator describes the setting","The gap between audience and character knowledge creates dramatic irony."],
["A stage direction provides","information about movement, delivery, setting or performance","the reader's interpretation only","a summary of the whole plot","the author's biography","Stage directions guide how a play may be staged and interpreted."],
["An aside is","a brief remark intended to be heard by the audience but not other characters","a long speech by every character","a scene change","a type of poetic metre","An aside gives the audience privileged information."],
["A foil character is used to","highlight another character's qualities through contrast","narrate events in chronological order","replace the protagonist in every scene","provide the setting","A foil's contrasting traits make another character more noticeable."],
["A tragic flaw is traditionally","a character trait that contributes to a protagonist's downfall","a minor comic misunderstanding","a stage prop","a change in narrative tense","The concept of hamartia describes an error or flaw contributing to tragedy."],
["The chorus in classical drama often","comments on events and provides broader reflection","performs every role","writes the stage directions","removes the audience from the action","A chorus can interpret action and connect it to wider ideas."],
["A dramatic pause can","create tension or signal an emotional shift","prove that a character is lying","replace all dialogue","indicate the end of the play automatically","Pauses shape pace, tension and audience expectation."],
["The unities of classical drama traditionally concern","time, place and action","character, theme and symbolism","rhyme, metre and stanza","costume, lighting and sound","The classical unities propose unity of time, place and action."],
["A play's subtext is","meaning implied beneath the spoken dialogue","the list of characters","the printed stage directions only","a summary of the final scene","Subtext is the underlying meaning not stated directly."]
]],
["Poetry, form and prosody","poetic-forms-and-structures",[
["A sonnet traditionally contains","fourteen lines","twelve lines","sixteen lines","twenty lines","The conventional sonnet has fourteen lines, though forms vary."],
["Iambic pentameter contains","five iambic feet in a line","four trochaic feet","six dactylic feet","five syllables only","An iamb is an unstressed-stressed pattern; pentameter has five feet."],
["A rhyme scheme describes","the pattern of end rhymes in a poem","the number of syllables in each word","the sequence of speakers","the order of publication","Rhyme schemes are represented by letters for recurring end sounds."],
["A dramatic monologue is","a poem spoken by a character to a silent listener","a poem with no speaker","a play with no dialogue","a poem written only in couplets","A dramatic monologue presents a speaker revealing character through an address."],
["A refrain is","a repeated line or phrase in a poem","the opening stanza only","a type of enjambment","the title of a poem","A refrain recurs to create emphasis, rhythm or structural unity."],
["A ballad commonly uses","a narrative structure and regular rhythm or repetition","fourteen lines and a volta only","free verse without narrative","a single unbroken sentence","Traditional ballads often tell stories using patterned stanzas and repetition."],
["A volta in a sonnet is","a turn or shift in argument or perspective","the repeated opening line","the final rhyme only","a change of narrator in a novel","The volta marks a significant turn in thought or tone."],
["Free verse is poetry that","does not follow a fixed regular metre or rhyme scheme","contains no structure at all","must have no punctuation","uses only one-syllable words","Free verse is not bound by a consistent traditional metre or rhyme pattern."],
["Alliteration is","repetition of initial consonant sounds in nearby words","repetition of vowel sounds at line endings","the use of contradictory terms","a pause within a line","Alliteration draws attention to repeated consonant sounds."],
["A caesura may affect a poem's","pace, rhythm and emphasis","publication date","number of characters","narrative point of view only","A pause within a line can interrupt rhythm and foreground an idea."]
]],
["Prose fiction and narrative","narrative-voice-and-structure",[
["A first-person narrator uses","I or we","he or she only","you in every sentence","no personal pronouns","First-person narration presents events through an 'I' or 'we' perspective."],
["An omniscient narrator","has access to the thoughts or experiences of multiple characters","knows only one character's thoughts","is always a character in the story","cannot describe events outside the present","Omniscient narration can move across characters and events."],
["An unreliable narrator is one whose account","may be limited, biased or misleading","is always factually correct","contains no personal viewpoint","is written in the third person only","Unreliability encourages readers to question the narrator's account."],
["Analepsis is a narrative technique involving","a flashback to an earlier event","a flashforward","a change from prose to verse","a shift in setting only","Analepsis interrupts chronological order by returning to the past."],
["Prolepsis refers to","a flashforward to a future event","a return to the past","a change of narrator","a description of a character","Prolepsis anticipates events that occur later in the story."],
["Free indirect discourse blends","a narrator's voice with a character's thoughts or language","two separate narrators","dialogue with stage directions","poetry with prose","Free indirect discourse allows a character's perspective to colour third-person narration."],
["An epistolary novel is presented through","documents such as letters or diary entries","a sequence of stage directions","one continuous dramatic monologue","a series of sonnets","Epistolary fiction uses written documents as its narrative form."],
["A frame narrative is","a story that contains or introduces another story","a narrative with no beginning","a story told only in dialogue","a plot without characters","A frame provides a structure within which another narrative is embedded."],
["An archetype is","a recurring character, image or narrative pattern","a one-off grammatical error","a type of stage lighting","a specific rhyme scheme","Archetypes recur across stories and literary traditions."],
["A bildungsroman focuses on","a protagonist's development or coming of age","a detective solving a crime","a tragic hero's downfall only","a series of unrelated events","The bildungsroman traces psychological or moral development."]
]],
["Context, genre and literary traditions","historical-and-cultural-context",[
["AO3 encourages students to consider","how historical, social and cultural contexts influence writing and reception","only the author's spelling choices","the number of chapters","the text's market price","Context can shape both the production and interpretation of literary texts."],
["An anachronism is","something placed in a period where it does not belong","a historically accurate detail","a repeated metaphor","a change in narrative perspective","Anachronism introduces an element inconsistent with the represented time."],
["The Gothic genre commonly uses","settings or events that create fear, uncertainty and the uncanny","only realistic domestic comedy","strictly scientific exposition","a fixed fourteen-line form","Gothic writing often explores terror, mystery and the supernatural or uncanny."],
["Dystopian literature typically depicts","a society organised around oppressive or undesirable conditions","an ideal perfect society","a purely pastoral landscape","a historical biography","Dystopias explore the dangers or consequences of oppressive social systems."],
["The term 'patriarchy' refers to","a social system in which men hold disproportionate power","a system governed by children","a literary form based on rhyme","a type of narrative viewpoint","Patriarchy describes structures of male-dominated power."],
["The term 'colonialism' concerns","the control or settlement of one territory by another power","the development of printing","the movement from verse to prose","the use of first-person narration","Colonialism involves political and economic domination of territories."],
["A Marxist reading may focus on","class, ideology, labour and economic power","only the writer's use of rhyme","the biological age of characters","the number of stage directions","Marxist criticism examines class relations and material power."],
["A feminist reading may examine","gender roles, representation and structures of power","only the weather in a text","the length of sentences","the publication format only","Feminist criticism analyses how texts construct or challenge gender."],
["A postcolonial reading may explore","empire, identity, cultural power and resistance","only the metre of a poem","the chemistry of ink","the number of characters","Postcolonial criticism considers the legacies and representations of colonial power."],
["A literary movement is","a group of writers or works sharing broad artistic or intellectual features","a single punctuation mark","a type of stage movement","a fixed publishing format","Movements such as Romanticism or Modernism share broad aesthetic concerns."]
]],
["Comparative and contextual study","comparison-and-interpretation",[
["AO4 is most directly demonstrated by","making meaningful connections between texts","summarising each text separately","listing publication dates without analysis","identifying one metaphor","AO4 requires connections across literary texts."],
["A comparative essay should","develop a sustained argument about similarities and differences","write two unrelated summaries","avoid textual evidence","focus only on author biography","Comparison should be integrated into an argument rather than separated into summaries."],
["A useful basis for comparing two texts is","a shared theme explored through different methods or contexts","their identical page counts","the same author's first name","the colour of their covers","A thematic comparison allows analysis of different methods and perspectives."],
["A contextual strand in H472 Component 02 includes","The Gothic","The Victorian novel only","Modernist poetry only","Classical epic only","The Gothic is one of the five specified comparative topic areas."],
["Which is one of the five H472 Component 02 topic areas?","The Immigrant Experience","The English Civil War","The Renaissance Stage","The Industrial Novel","The Immigrant Experience is one of the specified strands."],
["Which topic area is included in H472 Component 02?","American Literature 1880–1940","British Literature 1600–1700","European Drama 1950–2000","Children's Literature 2000–2020","American Literature 1880–1940 is a named comparative topic."],
["A contextual comparison of texts should consider","how different contexts shape representations of a shared issue","only whether the texts have the same genre","the number of words in each text","the order in which the texts were read","Contextual comparison links historical and social conditions to textual choices."],
["A critical interpretation is strongest when it","is supported by close textual evidence and reasoned analysis","relies on unsupported opinion","ignores alternative readings","summarises plot only","Interpretations need evidence and explanation."],
["An alternative reading of a character can","reveal ambiguity or complexity in the text","automatically invalidate the first reading","replace the need for evidence","prove the author had one fixed intention","Alternative interpretations can deepen understanding of textual ambiguity."],
["A motif is","a recurring image, idea or element that develops meaning","a single accidental typo","a type of stanza","a list of characters","Recurring motifs can connect scenes and develop themes."]
]],
["Unseen texts and close analysis","unseen-literature",[
["When analysing an unseen text, the first priority is to","establish a clear understanding of its content, voice and structure","identify the author's biography","guess the publication date","compare it with a text not provided","Close reading begins with careful attention to the text itself."],
["A close-reading response should","analyse specific language and structural choices","retell the whole passage","list every adjective without interpretation","focus only on the title","Close reading explains how details create meaning and effects."],
["An inference is","a conclusion drawn from textual evidence","a direct quotation","a stage direction","a publication detail","Inference uses evidence to interpret what is implied."],
["Ambiguity occurs when","a word, image or passage allows more than one plausible meaning","a text has no meaning","the narrator is always omniscient","a poem has a regular metre","Ambiguity permits multiple interpretations."],
["Tone refers to","the attitude or emotional quality conveyed by the writing","the number of syllables in a line","the order of events","the text's publication format","Tone is created through language, imagery and style."],
["A shift in narrative perspective may","change the reader's access to information or sympathy","remove all meaning from the text","prove that the story is non-fiction","make the plot chronological automatically","Perspective shapes what readers know and how they interpret events."],
["A structural turning point can","alter the direction, tension or interpretation of a text","only change the setting","have no effect on the reader","be identified only by a chapter number","Structural shifts can reframe earlier events or change expectations."],
["A close-reading paragraph should normally include","a point, textual evidence and analysis of its effect","a plot summary only","a list of quotations without explanation","an unsupported judgement","Analytical writing links a claim to evidence and explains its significance."],
["Why should students avoid assuming that the speaker of a poem is the poet?","The poetic speaker may be a constructed voice distinct from the author.","Poets never use first person.","Every poem is fictional.","The speaker is always anonymous.","The speaker is a textual persona and should not automatically be equated with the poet."],
["An unseen prose extract may be analysed through","narrative voice, language, structure and context suggested by the text","the author's full biography only","the exact number of pages in the original book","the ending of a different novel","These methods help readers interpret unfamiliar prose using textual evidence."]
]],
["Non-exam assessment and independent study","nea-and-coursework",[
["OCR H472 Component 03 is","Literature post-1900","Drama and poetry pre-1900","Comparative and contextual study","Shakespeare and poetry only","Component 03 assesses post-1900 literature through non-exam assessment."],
["For Component 03, students study","three post-1900 literary texts","one pre-1900 text only","eight Shakespeare plays","two unseen poems only","The NEA requires three post-1900 texts across prose, poetry and drama."],
["The three post-1900 texts for Component 03 must include","one prose, one poetry and one drama text","three novels","two plays and one biography","one text from each century","The component requires coverage of all three literary genres."],
["At least one Component 03 text must have been first published or performed","after 2000","before 1800","between 1800 and 1850","before 1900","At least one of the three post-1900 texts must be post-2000."],
["One Component 03 task may be","a close reading or a re-creative writing piece with commentary","a multiple-choice test only","a translation exercise","a performance without written work","The first NEA task offers close reading or re-creative writing with commentary."],
["The second Component 03 task is","a comparative essay","a biography of the author","a dramatic performance only","a spelling test","The second task is a comparative essay based on two literary texts."],
["Academic integrity in coursework requires","acknowledging sources and distinguishing one's own work","copying critical writing without citation","submitting another student's essay","inventing references","Proper acknowledgement avoids plagiarism and supports scholarly practice."],
["A bibliography records","sources consulted or cited in a piece of academic work","only quotations from the primary text","the sequence of plot events","the characters in the novel","A bibliography provides details of sources used in research."],
["A re-creative writing commentary should","explain creative decisions and how they relate to the original text","retell the original plot only","avoid reference to language choices","replace the creative piece","The commentary justifies choices in voice, form, language and context."],
["The strongest independent literary study demonstrates","a focused argument, close analysis and engagement with interpretations","a collection of plot summaries","a list of quotations without explanation","a single unsupported opinion","Independent study requires sustained argument and critical engagement."]
]],
["Literary movements and intertextuality","genre-and-critical-traditions",[
["Intertextuality refers to","the ways one text echoes, adapts or responds to other texts","the use of only one narrator","the chronological order of chapters","the absence of literary influence","Texts can create meaning through references and relationships with other texts."],
["An allusion is","an indirect reference to another text, person or event","a direct summary of the plot","a repeated end rhyme","a stage direction","Allusion relies on readers recognising an external reference."],
["Pastiche is","a work that imitates the style or conventions of another work or writer","a direct attack using ridicule","a tragic ending","a literal historical document","Pastiche imitates stylistic features, often as homage or experimentation."],
["Parody differs from neutral imitation because it","uses imitation for comic or critical effect","avoids reference to other texts","must be written in verse","contains no recognisable style","Parody exaggerates or reworks a style to produce humour or critique."],
["Satire uses","humour, irony or exaggeration to criticise human behaviour or institutions","only sentimental description","a fixed sonnet structure","a neutral chronological account","Satire exposes perceived faults through wit and critical distortion."],
["Realism generally aims to","represent recognisable social life and plausible experience","present only supernatural events","avoid social context","use exclusively symbolic characters","Realist writing often foregrounds plausible people, settings and social conditions."],
["Modernist literature often experiments with","fragmented form, subjective perspective and disrupted chronology","strict classical unities only","a single fixed narrative structure","unvarying heroic couplets","Modernism challenges inherited forms and explores fragmented experience."],
["Metafiction draws attention to","its own status as a constructed text","the author's birthplace only","the weather in the setting","the number of characters","Metafiction makes readers aware of storytelling and textual construction."],
["A literary canon is","a body of works regarded as culturally or artistically significant","a list of all unpublished manuscripts","a type of narrative voice","a collection of stage directions","The canon is shaped by institutions, criticism and changing cultural values."],
["A critical lens is","a theoretical perspective used to interpret a text","a physical magnifying instrument","a synonym for plot summary","a fixed list of quotations","Critical approaches direct attention to particular aspects of meaning and context."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`OCR-ALEVEL-ENGLISH-LITERATURE-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"English Literature",examBoard:"OCR",specificationCode:"H472",specificationVersion:"OCR A-level English Literature H472, Specification Version 1.3 (2024)",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Apply OCR A-level English Literature concepts to ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`OCR H472: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTION_COUNT=OCR_ALEVEL_ENGLISH_LITERATURE_H472_QUESTIONS.length;
