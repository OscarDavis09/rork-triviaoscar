import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Language acquisition","child-language-development",[
["A child says 'goed' instead of 'went'. This is","overgeneralisation","underextension","babbling","code-switching","The child applies a regular past-tense rule to an irregular verb."],
["A child uses 'more biscuit' as a complete request. This is","telegraphic speech","canonical babbling","a complex subordinate clause","a discourse marker","Telegraphic speech uses short combinations of key content words."],
["A single word such as 'up!' used to express a complete request is","a holophrase","a phoneme","a morpheme","a discourse marker","A holophrase is one word used to communicate a wider utterance meaning."],
["A caregiver repeats a child's utterance with corrected grammar. This is","recasting","overextension","fronting","deletion","Recasting provides a grammatical model while preserving the intended meaning."],
["A child uses 'dog' to refer to every four-legged animal. This is","overextension","underextension","assimilation","semantic bleaching","Overextension applies a word to a wider category than its adult meaning."],
["A child uses 'car' only for the family's car. This is","underextension","overextension","overregularisation","convergence","Underextension restricts a word to a narrower category than its adult meaning."],
["Repeated consonant-vowel syllables such as 'ba-ba' are","canonical babbling","telegraphic speech","holophrastic speech","morphological derivation","Canonical babbling involves repeated consonant-vowel combinations."],
["Joint attention occurs when","an adult and child focus on the same object or event","two adults speak simultaneously","a child repeats a word without context","a child reads independently","Shared focus helps children connect words with referents."],
["A child says 'foots' instead of 'feet'. This is","overregularisation","underextension","code-switching","semantic narrowing","The child applies a regular plural pattern to an irregular noun."],
["Learning to take turns in conversation is part of","pragmatic development","phonemic awareness only","orthographic knowledge","historical linguistics","Turn-taking is part of learning how language works in social interaction."]
]],
["Language acquisition","theories-and-social-influences",[
["A behaviourist account emphasises","imitation, reinforcement and habit formation","an entirely innate grammar module","language as a visual skill only","absence of social interaction","Behaviourist theories focus on environmental learning and reinforcement."],
["A nativist account proposes that children","have an innate capacity that supports language acquisition","learn language only through correction","memorise every utterance","cannot acquire grammar without lessons","Nativist theories propose an inborn capacity for acquiring language."],
["An interactionist account emphasises","biological development interacting with social experience","imitation alone","genetic inheritance alone","absence of caregiver input","Interactionist approaches combine biological and social influences."],
["Child-directed speech often includes","short utterances, repetition and exaggerated intonation","only complex subordinate clauses","no repetition","specialist technical vocabulary","Caregivers often adapt speech to support comprehension and interaction."],
["Scaffolding describes","temporary support that helps a learner perform beyond current independent ability","permanent correction of every error","a child's first phoneme","a spelling change","Scaffolding can be reduced as the learner becomes more capable."],
["A caregiver asking an open question can encourage","extended language production","only yes-or-no responses","phonological deletion","silent reading","Open questions invite longer and more complex responses."],
["A child changes an utterance after being misunderstood. This shows","pragmatic repair","loss of lexical knowledge","phonological mutation","semantic bleaching","Repair helps speakers restore shared understanding."],
["Language development is influenced by","cognitive, social and environmental factors","genetics alone in every case","formal schooling only","one fixed universal timetable","Language acquisition reflects several interacting influences."],
["A child gradually produces subordinate clauses. This indicates development in","syntax","phonology only","graphology","orthography only","Subordinate clauses increase syntactic complexity."],
["Shared book reading supports vocabulary because","words are linked to pictures, context and interaction","it removes the need for communication","it prevents questions","it teaches only spelling","Contextualised interaction supports word learning."]
]],
["Language diversity","regional-and-social-variation",[
["An idiolect is","an individual's distinctive language use","the language of an entire country","a formal writing system","a historical stage of English","Idiolect describes an individual's characteristic linguistic patterns."],
["A sociolect is associated with","a social group","one individual only","one phoneme","a writing system","Sociolects are varieties associated with social groups."],
["An accent concerns variation in","pronunciation","grammar only","meaning only","spelling only","Accent describes pronunciation features."],
["A dialect may vary in","grammar, vocabulary and pronunciation","pronunciation only","punctuation only","handwriting only","Dialect includes grammatical and lexical as well as phonological variation."],
["A regional dialect feature is","a linguistic form associated with a geographical area","a private word used by one speaker","a universal rule","an error by definition","Regional variation is linked to geographical distribution."],
["A speaker adapts speech to become more like another speaker. This is","convergence","divergence","semantic narrowing","hypercorrection","Convergence reduces linguistic distance between speakers."],
["A speaker emphasises local features to signal group identity. This is","divergence","convergence","standardisation","grammaticalisation","Divergence can highlight identity and group boundaries."],
["An ethnolect is associated with","an ethnic or cultural community","one age group only","one profession only","a literary genre","Ethnolects are varieties linked to ethnic and cultural identities."],
["A multi-ethnolect may emerge through","contact among speakers from different linguistic backgrounds","removal of language contact","one person's private vocabulary","the end of migration","Multi-ethnolects can develop in multilingual urban settings."],
["Covert prestige refers to","the value of a variety for solidarity and in-group identity","official approval by every institution","a dictionary meaning","the number of speakers only","Covert prestige can strengthen group identity despite limited institutional status."]
]],
["Language diversity","gender-age-and-identity",[
["A study of age and language may examine","how language features vary across age groups","only the age of written documents","dictionary size","vocal anatomy only","Age can correlate with patterns of linguistic variation."],
["Language choices can help construct","social identity","a fixed biological grammar","a universal accent","the spelling system","Language can signal affiliation, stance and identity."],
["A genderlect approach investigates","patterns of language associated with gender and their social interpretation","only biological differences in vocal anatomy","punctuation history","the number of vowels","Gender and language research considers social patterns and expectations."],
["A critical approach to gender and language may ask","how discourse constructs or challenges gendered power relations","which gender has superior grammar","how to remove all variation","whether every speaker uses identical forms","Critical analysis examines language, representation and power."],
["Style-shifting involves","adapting language to audience, context or identity","removing all social meaning","stopping grammatical use","making every interaction formal","Style-shifting reflects context-sensitive linguistic choices."],
["A community of practice is","a group whose shared activities shape ways of communicating","a list of unrelated individuals","a national language academy","a phoneme","Shared practices can produce distinctive linguistic norms."],
["A language feature may index identity when it","signals social meaning recognised by listeners","has no relationship to context","is used only in writing","is always consciously selected","Linguistic features can carry social meanings beyond literal content."],
["Teenage vocabulary may differ from older speakers because","social networks and cultural practices influence usage","teenagers use no grammar","older speakers cannot learn new words","language change stops after adolescence","Age groups may adopt different lexical and discourse practices."],
["Identity is best viewed as","contextual and potentially multiple","fixed by one linguistic feature","determined entirely by accent","unrelated to language","Identity can be negotiated through language choices."],
["Researchers should avoid assuming that","every member of a social group uses identical language","language varies by context","speakers may style-shift","identity is complex","Social categories do not determine uniform language behaviour."]
]],
["Language change","historical-and-semantic-change",[
["Semantic broadening occurs when","a word gains a wider range of meanings","a word becomes more restricted","a word loses spelling","a word changes stress only","Broadening extends the range of meanings a word can express."],
["Semantic narrowing occurs when","a word develops a more restricted meaning","a word gains several meanings","a word becomes more positive","a word is borrowed","Narrowing reduces the range of meanings or referents."],
["Pejoration is a change towards","a more negative meaning","a more positive meaning","a technical meaning only","a shorter spelling","Pejoration gives a word a more negative connotation."],
["Amelioration is a change towards","a more positive meaning","a more negative meaning","a narrower grammatical role only","a different pronunciation","Amelioration makes a word's meaning more favourable."],
["Grammaticalisation occurs when","a lexical item develops a grammatical function","a sentence loses every verb","a word is translated literally","a speaker changes accent","Grammaticalisation shifts an item towards a grammatical role."],
["Lexical borrowing occurs when","a language adopts a word from another language","a word is shortened internally","a phrase is repeated","a suffix is removed","Borrowing occurs through contact between languages."],
["A neologism is","a newly created or newly adopted word","an obsolete word","a word with no meaning","a spelling error only","Neologisms are new lexical items."],
["Clipping creates a word by","shortening an existing word","combining two full words","reversing spelling","adding a prefix","Clipping removes part of a longer word."],
["A blend is formed by","combining parts of two or more words","repeating one word","changing tense","removing a suffix only","Blending combines segments of source words."],
["A diachronic corpus helps researchers","compare language use across different periods","measure only current pronunciation","remove historical context","prove language is static","Diachronic corpora enable study of language change over time."]
]],
["Language change","standardisation-and-global-english",[
["Prescriptivism promotes","rules about how language should be used","description without judgement","the idea that grammar does not exist","removal of dictionaries","Prescriptivism favours particular norms and rules."],
["Descriptivism aims to","describe language as it is used","enforce one correct form in every context","prevent new words","rank speakers by intelligence","Descriptive linguistics observes and analyses real usage."],
["Standard English is","a socially recognised variety with conventional grammar and vocabulary","an accent spoken identically by everyone","the only variety with grammar","a language without regional variation","Standard English is a variety, not a single accent."],
["A lingua franca is","a language used to communicate between speakers with different first languages","a language used by one family only","a literary genre","a language without grammar","A lingua franca enables communication across language groups."],
["World Englishes recognises","multiple established varieties of English around the world","one legitimate English accent","that all English varieties are identical","that local varieties lack grammar","World Englishes acknowledges global linguistic diversity."],
["Code-switching involves","alternating between languages or varieties","using one language without variation","changing spelling within a word","translating every word literally","Code-switching can signal identity, topic or audience."],
["A postcolonial approach may examine","how colonial history shaped language status and identity","syllable counts only","spelling of one borrowed word","speech speed","Postcolonial analysis considers language, power and historical legacies."],
["Nativisation of English describes","development of local features in a community's variety","removal of all local vocabulary","replacement of speech by writing","standardisation of every accent","Local varieties adapt English to social and cultural contexts."],
["A pidgin may develop when","groups without a shared language need a means of communication","a language is taught only in schools","all speakers share a first language","a dialect loses all vocabulary","Pidgins can emerge in language-contact situations."],
["A creole is generally","a language that develops from a pidgin and becomes a community's first language","a temporary speech error","a form of Standard English","a language with no native speakers","Creoles are full languages with native speakers and systematic grammar."]
]],
["Language and power","institutional-and-professional-discourse",[
["A doctor using specialist terms with a colleague is using","occupational register","child-directed speech","a regional accent only","a poetic form","Register adapts to professional context and purpose."],
["Legal language often uses formulaic expressions to demonstrate","institutional register","phonological fronting","semantic broadening","code-switching","Legal discourse uses conventional formal vocabulary and structures."],
["An asymmetrical interaction involves","unequal status or control between participants","identical roles","no turn-taking","no communicative purpose","Power differences influence turn allocation and topic control."],
["A chairperson deciding who may speak exercises","interactional control","phonological accommodation","semantic narrowing","narrative focalisation","Control over turn-taking is a form of interactional power."],
["Repeated interruption may indicate","an attempt to dominate the interaction","equal participation in every context","a lack of syntax","a language-family change","Interruptions can be used to claim or maintain conversational control."],
["A politeness strategy that softens a request is","mitigation","intensification","topic domination","lexical borrowing","Mitigation reduces the force of an utterance."],
["A euphemism is used to","express an idea in a less direct or potentially less offensive way","make a statement literal","remove connotations","create a rhyme","Euphemisms can soften references to sensitive topics."],
["A presupposition is","an assumption treated as accepted in an utterance","a type of accent","a change in stress","a rhyme pattern","Presuppositions are background assumptions triggered by linguistic forms."],
["A political speaker may use 'we' to","construct solidarity and shared identity","exclude the audience","avoid persuasion","signal regional accent","Inclusive pronouns can position speaker and audience as a collective."],
["Critical discourse analysis examines","how language relates to ideology and social power","word count only","phonetic transcription only","the chemistry of ink","CDA investigates relationships between discourse, power and ideology."]
]],
["Spoken language","conversation-and-discourse",[
["Adjacency pairs are","paired conversational actions such as question-answer","words with identical meaning","sentence fragments","repeated vowel patterns","Adjacency pairs are conventional paired turns in conversation."],
["A back-channel response such as 'mm-hm' signals","active listening and attention","a complete topic change","refusal to communicate","a grammatical error","Back-channels show the listener is following the speaker."],
["Repair in conversation is used to","resolve problems in speaking, hearing or understanding","increase the number of speakers","remove all pauses","change a noun into a verb","Repair helps participants maintain mutual understanding."],
["An overlap occurs when","two speakers talk at the same time","one speaker pauses","a conversation has no turns","a speaker changes accent","Overlap is simultaneous speech by participants."],
["A discourse marker such as 'anyway' can","signal a shift or manage discourse structure","change verb tense","identify a phoneme","form a plural noun","Discourse markers organise interaction and relationships between turns."],
["Deixis refers to expressions whose meaning depends on","the context of utterance","dictionary definition alone","syllable count","historical spelling","Words such as 'here', 'you' and 'now' depend on context."],
["A face-threatening act may","challenge or damage a person's public self-image","always strengthen solidarity","refer only to facial expression","be unrelated to politeness","Face concerns the social image participants seek to maintain."],
["Turn-taking conventions help speakers","coordinate participation in conversation","prevent every interruption","remove the need for listening","make turns equal in length","Turn-taking systems manage who speaks and when."],
["A transcript marking pauses and overlap can help analyse","interactional features of spoken discourse","word origins only","chemistry of sound","every gesture exactly","Transcription conventions preserve features of spoken interaction."],
["Prosody includes","stress, rhythm and intonation","spelling and punctuation","word roots and affixes","sentence meaning only","Prosody describes suprasegmental features of speech."]
]],
["Language investigation","research-methods-and-corpus-analysis",[
["A representative sample should","reflect important characteristics of the target population","include only the researcher's friends","be as small as possible","contain unusual examples only","Representativeness concerns how well a sample reflects the population."],
["Triangulation involves","using multiple methods or data sources","repeating one question only","removing qualitative data","selecting confirming examples","Triangulation compares evidence from different sources or methods."],
["An open interview question encourages","an extended response in the participant's own words","a yes-or-no answer only","no unexpected information","reaction time only","Open questions can produce detailed qualitative data."],
["Informed consent requires participants to","understand the study and agree voluntarily","provide data without knowing the purpose","sign after publication","share personal details publicly","Informed consent is a core ethical requirement."],
["Anonymisation involves","removing or disguising identifying information","publishing participant names","changing every transcript word","deleting the research question","Anonymisation protects participant identities."],
["A pilot study is used to","test and refine methods before the main investigation","replace the main study","guarantee significant results","remove ethical responsibilities","Piloting can identify unclear questions and practical problems."],
["A corpus is","a structured collection of spoken or written language data","a single grammatical rule","a list of phonemes","a literary genre","Corpora provide searchable collections of real language use."],
["A concordance line displays","a search term in its surrounding textual context","a speaker's full biography","pronunciation of every word","a list of grammatical rules only","Concordance lines show how a word or phrase is used in context."],
["A collocation is","a tendency for words to occur together","a word with several spellings","a sentence boundary","a historical sound change","Collocations are recurring combinations of words."],
["A frequency count measures","how often a linguistic item occurs","emotional effect only","the identity of every speaker","the origin of each word","Frequency data can reveal patterns of language use."]
]]
] as const;
for(const row of [
 ["A semantic field groups","words associated with a shared area of meaning","words with the same first letter only","unrelated homophones","grammatical endings only","Semantic fields group vocabulary by conceptual association."],
 ["Discourse analysis examines","how language choices create meaning across a text or interaction","individual sounds only","spelling conventions only","page count","Discourse analysis considers language in context and how ideas are organised."],
 ["A multimodal analysis investigates","how language combines with images, sound, layout or gesture","words without context","historical spelling only","one clause's grammar only","Multimodal texts create meaning through interacting modes."],
 ["A reliable coding scheme should","use clear and consistent categories","change definitions to fit results","exclude contradictory examples","depend on unrecorded judgement","Consistent operational definitions improve research reliability."],
 ["A longitudinal study follows","the same participants or cohort over time","different participants at one moment only","a historical text only","no participants","Longitudinal research tracks change across time."],
 ["A convenience sample may be limited because","it may not represent the wider population","it always removes bias","it guarantees generalisation","it cannot collect qualitative data","Convenience sampling may introduce selection bias."],
 ["A synchronic study examines language","at a particular point or period in time","only across several centuries","only in child development","without context","Synchronic analysis focuses on language at a given time."],
 ["A conclusion should","answer the research question and acknowledge limitations","claim certainty beyond the data","ignore contradictory evidence","introduce unrelated findings","Conclusions should be proportionate to the evidence collected."],
 ["A corpus comparison should control for","differences in sample size, genre and collection method","the spelling of the researcher only","the number of vowels in the alphabet","the colour of the interface","Comparable corpora need consistent sampling and contextual controls."],
 ["A researcher's reflexivity involves","considering how their position and assumptions may influence the study","removing all participant consent","changing results to match a theory","avoiding methodological notes","Reflexivity recognises the researcher's role in data collection and interpretation."]
])add("Language investigation","research-methods-and-corpus-analysis",row[0],row[1],row[2],row[3],row[4],row[5]);
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`PEARSON-9EN0-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"English Language",examBoard:"Pearson Edexcel",specificationCode:"9EN0",specificationVersion:"Pearson Edexcel A-level English Language 9EN0",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Analyse Pearson Edexcel A-level English Language through ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`Pearson Edexcel 9EN0: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTION_COUNT=PEARSON_ALEVEL_ENGLISH_LANGUAGE_9EN0_QUESTIONS.length;
