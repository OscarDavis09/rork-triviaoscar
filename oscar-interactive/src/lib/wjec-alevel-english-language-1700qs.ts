import type { ExamRaceQuestion } from "./exam-race-question-bank";
type Draft={topic:string;subtopic:string;question:string;answer:string;wrong:[string,string,string];why:string};
const d:Draft[]=[];
const add=(topic:string,subtopic:string,question:string,answer:string,a:string,b:string,c:string,why:string)=>d.push({topic,subtopic,question,answer,wrong:[a,b,c],why});
const sets=[
["Language acquisition","early-language-development",[
["A child uses 'goed' instead of 'went'. This is","overgeneralisation","underextension","babbling","code-switching","The child applies a regular past-tense pattern to an irregular verb."],
["A child says 'more biscuit' to request another biscuit. This is an example of","telegraphic speech","canonical babbling","a complex subordinate clause","a discourse marker","Telegraphic speech uses short combinations of key content words."],
["A single word such as 'up!' used to communicate a complete request is","a holophrase","a phoneme","a morpheme","a discourse marker","A holophrase is one word used to convey a wider utterance meaning."],
["A caregiver repeats a child's sentence with corrected grammar while keeping its meaning. This is","recasting","overextension","fronting","deletion","Recasting provides a grammatical model without interrupting communication."],
["A child uses 'dog' to refer to every four-legged animal. This is","overextension","underextension","assimilation","semantic bleaching","Overextension applies a word to a wider category than its adult meaning."],
["A child uses 'car' only for the family's car. This is","underextension","overextension","overregularisation","convergence","Underextension restricts a word to a narrower category than its adult meaning."],
["A child produces repeated consonant-vowel syllables such as 'da-da'. This is","canonical babbling","telegraphic speech","holophrastic speech","morphological derivation","Canonical babbling involves repeated consonant-vowel combinations."],
["Joint attention occurs when","an adult and child focus on the same object or event","two adults speak at the same time","a child repeats a word without context","a child reads independently","Shared attention helps children connect language with referents."],
["The use of 'mouses' instead of 'mice' illustrates","overregularisation","underextension","code-switching","pragmatic inference","The child applies the regular plural rule to an irregular noun."],
["A child's ability to take turns in conversation develops as part of","pragmatic competence","phonemic awareness only","orthographic knowledge","historical linguistics","Turn-taking is part of learning how language is used in social interaction."]
]],
["Language acquisition","theories-and-influences",[
["The behaviourist approach emphasises","imitation, reinforcement and habit formation","an entirely innate grammar module","language as a purely visual skill","the absence of social interaction","Behaviourist theories highlight environmental learning and reinforcement."],
["The nativist approach argues that children","have an innate capacity that supports language acquisition","learn language only through correction","memorise every utterance they hear","cannot acquire grammar without formal lessons","Nativist theories propose an inborn capacity for acquiring language."],
["The interactionist approach emphasises","the relationship between biological development and social interaction","only imitation","only genetic inheritance","the absence of caregiver input","Interactionist accounts combine cognitive, social and biological influences."],
["Child-directed speech often includes","shorter utterances, repetition and exaggerated intonation","only complex subordinate clauses","no repetition","specialist technical vocabulary","Caregivers often adapt speech to support interaction and comprehension."],
["A child learns a new word while an adult points to the object being named. This is","joint attention supporting word learning","semantic narrowing","a syntactic error","a change in dialect","Shared focus provides contextual information for word learning."],
["The term 'scaffolding' describes","temporary support that helps a learner perform beyond their current independent ability","a permanent correction of every error","a child's first use of a phoneme","a change in spelling conventions","Scaffolding provides support that can be reduced as competence develops."],
["A child gradually uses more complex subordinate clauses. This suggests development in","syntax","phonology only","graphology","orthography only","Subordination increases syntactic complexity."],
["A child changes their language after an adult signals misunderstanding. This may show","pragmatic adaptation and repair","a loss of lexical knowledge","a phonological mutation","semantic bleaching","Repair helps speakers maintain shared understanding."],
["A caregiver asks a child 'what do you think happens next?' This encourages","extended language production","only one-word responses","phonological deletion","silent reading","Open prompts can encourage children to produce longer and more complex language."],
["A child's language development is influenced by","cognitive, social and environmental factors","genetics alone in every case","formal schooling only","one fixed universal timetable","Language development reflects several interacting influences."]
]],
["Language diversity","social-and-regional-variation",[
["An idiolect is","an individual's distinctive language use","the language of a whole country","a formal written register","a historical stage of English","Idiolect refers to an individual's characteristic linguistic patterns."],
["A sociolect is associated with","a social group","one person's speech only","a single phoneme","a writing system","Sociolects are varieties linked to social groups."],
["An accent concerns variation in","pronunciation","grammar and vocabulary only","meaning only","spelling only","Accent describes pronunciation features."],
["A dialect may vary in","grammar, vocabulary and pronunciation","pronunciation only","punctuation only","handwriting only","Dialect includes grammatical and lexical as well as phonological features."],
["A regional dialect feature is","a linguistic form associated with a geographical area","a word used by one speaker only","a universal grammatical rule","a spelling error by definition","Regional variation is linked to geographical distribution."],
["A speaker changes their speech to become more like another speaker. This is","convergence","divergence","semantic narrowing","hypercorrection","Convergence reduces linguistic distance between speakers."],
["A speaker emphasises distinctive local features to mark group identity. This is","divergence","convergence","standardisation","grammaticalisation","Divergence can highlight social identity and group boundaries."],
["An ethnolect is associated with","an ethnic or cultural community","one age group only","one professional role only","a single literary genre","Ethnolects are language varieties associated with ethnic identities and communities."],
["A multi-ethnolect can develop through","contact among speakers from different linguistic backgrounds","the removal of language contact","a single speaker's private vocabulary","the end of urban migration","Multi-ethnolects may emerge in multilingual urban settings."],
["Covert prestige refers to","the value of a variety for solidarity or in-group identity","official approval by every institution","a word's dictionary definition","the number of speakers only","Covert prestige can strengthen group identity despite limited institutional status."]
]],
["Language diversity","gender-age-and-identity",[
["A sociolinguistic study of age may examine","how language features vary across age groups","only the age of written documents","the number of words in a dictionary","the physical structure of the vocal tract only","Age can correlate with patterns of linguistic variation."],
["A person's language choices can help construct","social identity","a fixed biological grammar","a universal accent","the spelling system of every language","Language can signal affiliation, stance and identity."],
["A genderlect approach examines","patterns of language associated with gender and their social interpretation","only biological differences in vocal anatomy","the history of punctuation","the number of vowels in a language","Gender and language research considers social patterns and expectations."],
["A critical approach to gender and language may ask","how discourse constructs or challenges gendered power relations","which gender has an inherently superior grammar","how to remove all variation","whether every speaker uses the same vocabulary","Critical analysis examines language, representation and power."],
["A speaker may style-shift to","adapt language to audience, context or identity","remove all social meaning","stop using grammar","make every interaction formal","Style-shifting reflects context-sensitive linguistic choices."],
["A community of practice is","a group whose shared activities help shape its ways of communicating","a list of unrelated individuals","a national language academy","a type of phoneme","Shared practices can produce distinctive linguistic norms."],
["A language feature may index identity when it","signals a social meaning recognised by listeners","has no relationship to context","is used only in writing","is always consciously selected","Linguistic features can carry social meanings beyond their literal content."],
["A teenager's vocabulary may differ from that of older speakers because","age-related social networks and cultural practices influence usage","teenagers use no grammar","older speakers cannot learn new words","all language change stops after adolescence","Age groups may adopt different lexical and discourse practices."],
["A speaker's identity is best viewed as","contextual and potentially multiple","fixed by one linguistic feature","determined entirely by accent","unrelated to language","Identity can be negotiated through different language choices."],
["A researcher should avoid assuming that","every member of a social group uses identical language","language varies by context","speakers may style-shift","identity can be complex","Social categories do not determine uniform language behaviour."]
]],
["Language change","historical-development-and-change",[
["Semantic broadening occurs when","a word gains a wider range of meanings","a word becomes more restricted","a word loses its spelling","a word changes its stress only","Broadening extends the range of meanings a word can express."],
["Semantic narrowing occurs when","a word develops a more restricted meaning","a word gains several meanings","a word becomes more positive","a word is borrowed from another language","Narrowing reduces the range of meanings or referents."],
["Pejoration is a semantic change towards","a more negative meaning","a more positive meaning","a more technical meaning only","a shorter spelling","Pejoration gives a word a more negative connotation."],
["Amelioration is a semantic change towards","a more positive meaning","a more negative meaning","a narrower grammatical function only","a different pronunciation only","Amelioration makes a word's meaning more favourable."],
["Grammaticalisation occurs when","a lexical item develops a grammatical function","a sentence loses every verb","a word is translated literally","a speaker changes accent","Grammaticalisation shifts an item towards a grammatical role."],
["Lexical borrowing occurs when","a language adopts a word from another language","a word is shortened internally","a speaker repeats a phrase","a suffix is removed","Borrowing occurs through contact between languages."],
["A neologism is","a newly created or newly adopted word","an obsolete word","a word with no meaning","a spelling mistake only","Neologisms are new lexical items."],
["Clipping forms a word by","shortening an existing word","combining two full words","reversing the spelling","adding a prefix","Clipping removes part of a longer word."],
["A blend is formed by","combining parts of two or more words","repeating one word","changing tense","removing a suffix only","Blending combines segments of source words."],
["A diachronic corpus can help researchers","compare language use across different periods","measure only current pronunciation","remove historical context","prove language is static","Diachronic corpora enable the study of language change over time."]
]],
["Language change","standardisation-and-global-english",[
["Prescriptivism promotes","rules about how language should be used","the description of all actual usage without judgement","the idea that grammar does not exist","the removal of dictionaries","Prescriptivism favours particular norms and rules."],
["Descriptivism aims to","describe language as it is used","enforce one correct form in every context","prevent new words","rank speakers by intelligence","Descriptive linguistics observes and analyses real language practices."],
["Standard English is","a socially recognised variety with conventional grammar and vocabulary","an accent spoken identically by everyone","the only variety with systematic grammar","a language with no regional variation","Standard English is a variety, not a single accent."],
["A lingua franca is","a language used for communication between speakers with different first languages","a language used only by one family","a type of literary genre","a language with no grammar","A lingua franca enables communication across language groups."],
["World Englishes recognises","multiple established varieties of English around the world","only one legitimate English accent","that all English varieties are identical","that local Englishes have no grammar","World Englishes acknowledges global linguistic diversity."],
["Code-switching involves","alternating between languages or varieties","using only one language without variation","changing spelling within one word","translating every word literally","Code-switching can signal identity, topic or audience."],
["A postcolonial perspective may examine","how colonial history shaped language status and identity","only the number of syllables","the spelling of one borrowed word","the speed of speech","Postcolonial analysis considers language, power and historical legacies."],
["Nativisation of English refers to","the development of local features in a community's variety","the removal of all local vocabulary","the replacement of speech by writing","the standardisation of all accents","Local varieties adapt English to their own social and cultural contexts."],
["A pidgin may develop when","groups without a shared language need a means of communication","a language is taught only in schools","all speakers share the same first language","a dialect loses all vocabulary","Pidgins can emerge in contact situations."],
["A creole is generally","a language that develops from a pidgin and becomes a community's first language","a temporary speech error","a form of Standard English","a language with no native speakers","Creoles are full languages with native speakers and systematic grammar."]
]],
["Language and power","institutional-and-professional-discourse",[
["A doctor using specialist terminology with a colleague is using","occupational register","child-directed speech","a regional accent only","a poetic form","Register adapts to professional context and purpose."],
["Legal language often uses formulaic expressions such as 'hereby' to demonstrate","institutional register","phonological fronting","semantic broadening","code-switching","Legal discourse uses conventional formal vocabulary and structures."],
["An asymmetrical interaction involves","unequal status or control between participants","identical roles for all speakers","no turn-taking","no communicative purpose","Power differences can influence turn allocation and topic control."],
["A chairperson deciding who may speak exercises","interactional control","phonological accommodation","semantic narrowing","narrative focalisation","Control over turn-taking is a form of interactional power."],
["A speaker repeatedly interrupts another participant. This may signal","an attempt to dominate the interaction","equal participation in all contexts","a lack of syntax","a change in language family","Interruptions can be used to claim or maintain conversational control."],
["A politeness strategy that softens a request is","mitigation","intensification","topic domination","lexical borrowing","Mitigation reduces the force of an utterance and can lessen imposition."],
["A euphemism is used to","express an idea in a less direct or potentially less offensive way","make a statement more literal","remove all connotations","create a rhyme","Euphemisms can soften references to sensitive topics."],
["A presupposition is","an assumption treated as already accepted in an utterance","a type of accent","a change in word stress","a form of rhyme","Presuppositions are background assumptions triggered by linguistic forms."],
["A political speech may use inclusive pronouns such as 'we' to","construct solidarity and shared identity","remove the audience from the message","avoid persuasion","signal a regional accent","Inclusive pronouns can position speaker and audience as a collective."],
["Critical discourse analysis examines","how language relates to ideology and social power","only the number of words","only phonetic transcription","the chemical composition of ink","CDA investigates relationships between discourse, power and ideology."]
]],
["Spoken language","conversation-and-discourse",[
["Adjacency pairs are","paired conversational actions such as question-answer","two words with the same meaning","a type of sentence fragment","a repeated vowel pattern","Adjacency pairs are conventional paired turns in conversation."],
["A back-channel response such as 'mm-hm' often signals","active listening and attention","a complete change of topic","a refusal to communicate","a grammatical error","Back-channels show the listener is following the speaker."],
["Repair in conversation is used to","resolve problems in speaking, hearing or understanding","increase the number of speakers","remove all pauses","change a noun into a verb","Repair helps participants maintain mutual understanding."],
["An overlap occurs when","two speakers talk at the same time","one speaker pauses silently","a conversation has no turns","a speaker changes accent","Overlap is simultaneous speech by participants."],
["A discourse marker such as 'anyway' can","signal a shift or manage the structure of discourse","change the tense of every verb","identify a phoneme","form a plural noun","Discourse markers help organise interaction and signal relationships between turns."],
["Deixis refers to expressions whose meaning depends on","the context of utterance","dictionary definition alone","the number of syllables","historical spelling only","Words such as 'here', 'you' and 'now' depend on context."],
["A face-threatening act may","challenge or damage a person's public self-image","always strengthen solidarity","refer only to facial expression","be unrelated to politeness","Face concerns the social image participants seek to maintain."],
["Turn-taking conventions help speakers","coordinate participation in conversation","prevent all interruptions","remove the need for listening","make every turn the same length","Turn-taking systems help participants manage who speaks and when."],
["A transcript using pauses and overlap notation can help analyse","interactional features of spoken discourse","the historical origin of words only","the chemical composition of sound","the exact meaning of every gesture","Transcription conventions preserve features of spoken interaction."],
["A speaker's prosody includes","stress, rhythm and intonation","spelling and punctuation only","word roots and affixes","sentence meaning only","Prosody describes suprasegmental features of speech."]
]],
["Language investigation","research-methods-and-ethics",[
["A representative sample should","reflect important characteristics of the population being studied","include only the researcher's friends","be as small as possible","contain only unusual examples","Representativeness concerns how well the sample reflects the target population."],
["Triangulation involves","using multiple methods or data sources to investigate a question","repeating one question only","removing all qualitative data","selecting only confirming examples","Triangulation compares evidence from different sources or methods."],
["An open interview question is designed to","encourage an extended response in the participant's own words","force a yes-or-no answer","prevent unexpected information","measure only reaction time","Open questions can produce detailed qualitative data."],
["Informed consent requires participants to","understand the study and agree voluntarily to take part","provide data without knowing the purpose","sign after the results are published","share personal details publicly","Informed consent is a core ethical principle."],
["Anonymisation involves","removing or disguising identifying information","publishing full participant names","changing every word in a transcript","deleting the research question","Anonymisation helps protect participants' identities."],
["A pilot study is used to","test and refine methods before the main investigation","replace the main investigation entirely","guarantee a significant result","remove ethical responsibilities","Piloting can identify unclear questions and practical problems."],
["A longitudinal study follows","the same participants or cohort over time","different participants at one moment only","a single historical text only","no participants at all","Longitudinal research tracks change across time."],
["A limitation of a convenience sample is that","it may not represent the wider population","it always removes bias","it guarantees generalisation","it cannot collect qualitative data","Convenience sampling may create selection bias."],
["A clear research question should be","focused and manageable","so broad that it cannot be answered","designed to produce only yes-or-no answers","unrelated to the data","A focused question helps keep the investigation relevant."],
["A researcher should store recordings securely to","protect participants' privacy and confidentiality","make data available to everyone","increase the sample size","change the original speech","Secure storage protects sensitive participant information."]
]],
["Language investigation","corpus-and-textual-analysis",[
["A corpus is","a structured collection of language data","a single grammatical rule","a list of all phonemes","a type of literary genre","Corpora provide searchable collections of spoken or written language."],
["A concordance line shows","a search term in its surrounding context","the complete biography of a speaker","the pronunciation of every word","a list of all grammatical rules","Concordance lines show how a word is used in context."],
["A collocation is","a tendency for words to occur together","a word with several spellings","a type of clause","a historical sound change","Collocations are recurring combinations of words."],
["A frequency count measures","how often a linguistic item occurs","the emotional effect of a text only","the identity of every speaker","the historical origin of a word","Frequency data can reveal patterns of usage."],
["A semantic field groups","words associated with a shared area of meaning","words with the same initial letter only","unrelated homophones","grammatical endings only","Semantic fields organise vocabulary by conceptual association."],
["Discourse analysis examines","how language choices create meaning across a text or interaction","only individual sounds","only spelling conventions","the number of pages","Discourse analysis considers language in context and how ideas are organised."],
["A multimodal analysis investigates","how language combines with images, sound, layout or gesture","words without any context","only historical spelling","the grammar of one clause only","Multimodal texts create meaning through interacting modes."],
["A reliable coding scheme should","use clear and consistent categories","change definitions to fit results","exclude contradictory examples","depend on unrecorded judgement","Consistent operational definitions improve reliability."],
["A conclusion should","answer the research question and acknowledge limitations","claim certainty beyond the data","ignore contradictory evidence","introduce unrelated findings","Conclusions should be proportionate to the evidence collected."],
["A diachronic analysis compares language","across different time periods","at one single moment only","without any historical evidence","only between two speakers in one conversation","Diachronic analysis studies language change over time."]
]]
] as const;
for(const [topic,subtopic,rows] of sets)for(const [question,answer,a,b,c,why] of rows)add(topic,subtopic,question,answer,a,b,c,why);
if(d.length!==100)throw new Error(`Expected 100 questions, got ${d.length}`);
export const WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS:ExamRaceQuestion[]=d.map((x,i)=>{
 const options=[x.answer,...x.wrong],shift=i%4;
 const answers=[...options.slice(shift),...options.slice(0,shift)] as [string,string,string,string];
 return {id:`WJEC-1700QS-${String(i+1).padStart(3,"0")}`,qualification:"A-level",subject:"English Language",examBoard:"WJEC",specificationCode:"1700QS",specificationVersion:"WJEC A-level English Language 1700QS",topic:x.topic,subtopic:x.subtopic,tier:"Not applicable",difficulty:i%5===4?"Challenging":"Standard",questionType:"multiple-choice",question:x.question,answers,correctAnswerIndex:answers.indexOf(x.answer) as 0|1|2|3,explanation:x.why,learningObjective:`Analyse WJEC A-level English Language through ${x.subtopic.replaceAll("-"," ")}.`,specificationReference:`WJEC 1700QS: ${x.topic} — ${x.subtopic}`,originalityChecked:true};
});
export const WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTION_COUNT=WJEC_ALEVEL_ENGLISH_LANGUAGE_1700QS_QUESTIONS.length;
