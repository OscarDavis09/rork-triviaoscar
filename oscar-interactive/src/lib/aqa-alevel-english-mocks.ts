import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type QuestionDraft = Omit<OriginalMockQuestion, "id" | "title"> & { title: string };

function buildEnglishPaper(
  subject: "English Language" | "English Literature",
  code: string,
  paperNumber: number,
  title: string,
  durationMinutes: number,
  maximumMarks: number,
  topics: string[],
  questions: QuestionDraft[],
  sourceMaterial: { title: string; text: string }[],
): OriginalMockBlueprint {
  const total = questions.reduce((sum, question) => sum + question.marks, 0);
  if (total !== maximumMarks) throw new Error(`${code} Paper ${paperNumber}: ${total} marks, expected ${maximumMarks}`);
  return {
    id: `aqa-alevel-${code}-paper-${paperNumber}`,
    title,
    qualification: "A-level",
    board: "AQA",
    subject,
    specificationCode: code,
    specificationReferenceUrl: `https://www.aqa.org.uk/subjects/english/a-level/english-${code}/specification/specification-at-a-glance`,
    paperNumber,
    tier: "Not applicable",
    durationMinutes,
    maximumMarks,
    topics,
    questionTypes: ["Textual analysis", "Comparison", "Discursive essay", "Extended written response"],
    sourceMaterial,
    questions: questions.map((question, index) => ({
      ...question,
      id: `aqa-alevel-${code}-p${paperNumber}-q${String(index + 1).padStart(2, "0")}`,
    })),
  };
}

const languagePaper1 = buildEnglishPaper(
  "English Language", "7702", 1, "Language, the Individual and Society", 150, 100,
  ["Textual variations and representations", "Methods of language analysis", "Children's language development"],
  [
    { title:"1. Text A · Language analysis", topic:"Textual variations and representations", type:"long", marks:25, prompt:"Analyse how the writer of Text A uses language to represent the experience of travelling through the city. Use relevant linguistic methods and terminology, selecting precise evidence and exploring how meanings are shaped by context.", guidance:"Indicative assessment: accurate use of language levels and terminology (grammar, lexis, semantics, pragmatics, discourse); precise textual evidence; analysis of representation and meaning; relevant context including producer, audience, purpose and mode; coherent argument. Award for analysis rather than feature spotting, up to 25." },
    { title:"2. Text B · Language analysis", topic:"Textual variations and representations", type:"long", marks:25, prompt:"Analyse how the writer of Text B constructs a contrasting representation of the city. Explore how language choices, structure and contextual factors shape the reader's interpretation.", guidance:"Indicative assessment: detailed analysis of language levels; accurate terminology; relevant contextual interpretation; close selection of evidence; developed explanation of how choices create meanings and position the audience. Reward a sustained line of analysis, up to 25." },
    { title:"3. Text A and Text B · Comparison", topic:"Textual variations and representations", type:"long", marks:20, prompt:"Compare how Text A and Text B use language to represent place, identity and belonging. Make connections between the texts and explain how differences in context influence their choices.", guidance:"Credit explicit connections and contrasts; methods of language analysis; audience, purpose, mode and time; patterns of representation; precise comparative evidence; coherent synthesis. Do not reward two unrelated mini-essays. Up to 20." },
    { title:"4. Children's language development", topic:"Children's language development", type:"long", marks:30, prompt:"Using the language data in Source C and your knowledge of relevant research, discuss how children develop spoken language between the ages of two and four. Refer to the data, evaluate relevant theories and consider the influence of interaction and context.", guidance:"Indicative assessment: accurate analysis of the supplied data; relevant concepts such as phonology, morphology, syntax, semantics and pragmatics; theories and research including appropriate evaluation; interaction, caregiver input and social context; a developed argument. Award for application and evaluation, not unsupported name-dropping. Up to 30." },
  ],
  [
    { title:"Text A · Original contemporary travel blog extract", text:"The first bus arrived with a sigh of brakes and a bright rectangle of light across the wet pavement. People stepped around one another without looking up. A woman balanced a paper cup in one hand and a folded map in the other; a delivery rider waited at the crossing, his jacket shining under the street lamps. The city seemed to be speaking in several voices at once: engines, footsteps, fragments of conversation, the electronic announcement from the station. I had lived here for three years, yet each morning I felt like a visitor trying to learn the rules of a game already in progress." },
    { title:"Text B · Original historical diary extract", text:"When I first came to the town, the streets were quiet after the shops closed. Neighbours knew which doors belonged to which families, and a greeting could last longer than the walk to the market. The railway brought strangers, then new buildings, and gradually the old names for places were replaced by signs that seemed to belong to somebody else. I do not say the town was better before; I only notice that the language of the streets has changed, and that I must listen carefully if I am to recognise it." },
    { title:"Source C · Child language data", text:"A caregiver records a child aged 3 years 2 months during play. Child: “Him goed to the shop.” Adult: “He went to the shop?” Child: “Yes, him buyed apples.” Adult: “He bought apples. What colour were they?” Child: “Red ones. I putted them in the bag.” The child then points to a toy bus and says: “That bus is bigger than this one because it got more seats.” The transcript is an original illustrative sample created for this practice paper." },
  ],
);

const languagePaper2 = buildEnglishPaper(
  "English Language", "7702", 2, "Language Diversity and Change", 150, 100,
  ["Language diversity and change", "Language discourses", "Writing skills", "Methods of language analysis"],
  [
    { title:"1. Language diversity or language change", topic:"Language diversity and change", type:"long", marks:30, prompt:"Choose ONE question. Either (A) Evaluate the view that regional and social varieties of English are increasingly becoming less distinct in contemporary Britain. OR (B) Evaluate the view that changes in digital communication are having a lasting and fundamental effect on the English language. Refer to relevant concepts, examples and research.", guidance:"Reward a clear, evaluative argument; accurate concepts and terminology; relevant examples and research; consideration of competing explanations and limitations; a reasoned conclusion. For option A consider accent, dialect, identity, mobility, levelling and attitudes. For option B consider technology, mode, audience, genre, change and continuity. Up to 30." },
    { title:"2. Language discourses · Text A and Text B", topic:"Language discourses", type:"long", marks:40, prompt:"Analyse how Text A and Text B use language to present ideas, attitudes and opinions about the use of artificial intelligence in education. Compare the writers' discourses, considering representation, stance, audience, purpose and context. Use relevant linguistic methods and terminology.", guidance:"Indicative assessment: close analysis of both texts; accurate linguistic terminology; comparison of discourse structures and language choices; stance, modality, evaluation, metaphor, pronouns, register and audience positioning where relevant; contextual interpretation; a sustained comparative argument. Up to 40." },
    { title:"3. Directed writing", topic:"Writing skills", type:"long", marks:30, prompt:"Write an article for a national education website responding to the debate in Text A and Text B. Present a clear, nuanced viewpoint on the role of artificial intelligence in education. Adapt your language, structure and register for an informed general audience.", guidance:"Assess AO5-style writing: clear purpose and audience; effective form and register; coherent organisation; deliberate language choices; control of tone; accurate expression; engagement with the source debate without merely copying it. Up to 30." },
  ],
  [
    { title:"Text A · Original opinion column", text:"A classroom should be a place where curiosity is allowed to take the long route. A student who asks an awkward question is not wasting time; they are showing that learning has begun. Artificial intelligence can help teachers identify gaps and offer practice at the right level, but it must not become the voice that answers every question before a student has had time to think. We should use these systems as tools, not substitute minds. The value of education lies partly in the struggle to make sense of something difficult, and that struggle cannot simply be automated." },
    { title:"Text B · Original school newsletter extract", text:"Our school has begun a carefully supervised trial of AI-supported study tools. Early feedback suggests that students appreciate immediate explanations and the chance to practise privately before asking for help in class. Teachers remain responsible for lesson design, assessment and pastoral support; the software does not replace those relationships. We have also introduced clear rules on checking accuracy, acknowledging assistance and protecting personal information. The question is not whether these tools should exist in education, but how schools can teach young people to use them critically and fairly." },
  ],
);

const literatureAPaper1 = buildEnglishPaper(
  "English Literature", "7712", 1, "Love through the Ages", 180, 75,
  ["Shakespeare", "Unseen poetry", "Comparative study", "Love through the ages"],
  [
    { title:"Section A · Shakespeare", topic:"Shakespeare", type:"long", marks:25, prompt:"With close reference to the passage supplied by your teacher or selected from your studied Shakespeare play, analyse how Shakespeare presents conflict between private desire and public expectation. In your answer, connect the passage to the play as a whole and consider relevant contextual factors.", guidance:"Indicative assessment: close analysis of dramatic methods, language and form; understanding of the passage in the wider play; relevant context; critical argument and precise references. The passage should be selected by the teacher from a text the student has studied. Up to 25." },
    { title:"Section B · Unseen poetry", topic:"Unseen poetry", type:"long", marks:25, prompt:"Compare how the two original unseen poems in Sources A and B explore the relationship between love and memory. Analyse poetic methods, structure, voice and imagery, supporting your argument with precise references.", guidance:"Reward a developed comparison; analysis of poetic methods, form, structure and voice; sensitive interpretation; precise references; awareness of similarities and differences. Do not reward paraphrase alone. Up to 25." },
    { title:"Section C · Comparing texts", topic:"Comparative study", type:"long", marks:25, prompt:"Compare how two texts you have studied present the ways love can challenge social expectations. Your response should make connections across the texts and consider how meanings are shaped by form, genre and historical context.", guidance:"Assess a coherent comparative argument; detailed knowledge of both studied texts; analysis of methods; relevant contextual understanding; precise textual references; connections rather than separate essays. Up to 25." },
  ],
  [
    { title:"Source A · Original unseen poem: The Letter", text:"I kept your letter in the drawer\nwhere winter gloves and buttons sleep.\nThe paper softened at the fold;\nthe ink grew pale, but would not leave.\n\nEach spring I moved it to a box,\nthen brought it back before the rain.\nA small address, a date, your name—\nthree marks that made the room feel full." },
    { title:"Source B · Original unseen poem: Platform", text:"The train pulled out. Your reflection\nheld its place against the glass\na moment longer than your body.\nI watched the empty platform\ncollect the ordinary sounds: a bin lid,\na shoe against the yellow line,\nthe announcement repeating\nwhat neither of us could say." },
  ],
);

const literatureAPaper2 = buildEnglishPaper(
  "English Literature", "7712", 2, "Texts in Shared Contexts", 150, 75,
  ["Shared literary contexts", "Set-text analysis", "Unseen prose", "Comparative study"],
  [
    { title:"Section A · Set text", topic:"Shared literary contexts", type:"long", marks:25, prompt:"Explore how a writer you have studied presents the effects of social upheaval on personal identity. In your answer, analyse the writer's methods and consider the significance of the text's historical and literary context.", guidance:"Reward detailed knowledge of the studied text; analysis of form, structure and language; understanding of context as shaping meaning; a coherent argument with precise references. Up to 25." },
    { title:"Section B · Unseen prose", topic:"Unseen prose", type:"long", marks:25, prompt:"Read the original prose extract in Source A. Analyse how the writer presents the experience of returning to a place that has changed. Consider narrative perspective, setting, structure and language.", guidance:"Credit close analysis of narrative voice, focalisation, setting, imagery, syntax, symbolism and structure; interpretation supported by precise references; awareness of how methods shape reader response. Up to 25." },
    { title:"Section C · Contextual linking", topic:"Comparative study", type:"long", marks:25, prompt:"Compare how two texts you have studied explore the tension between individual freedom and social responsibility. Develop connections between the texts and evaluate how their different contexts influence their treatment of the theme.", guidance:"Reward a sustained comparative argument; detailed textual knowledge; analysis of methods; relevant contextual understanding; precise references and a reasoned judgement. Up to 25." },
  ],
  [
    { title:"Source A · Original unseen prose extract", text:"The house had been painted a different colour, but the gate still dragged against the path in the same stubborn way. Mara paused with her hand on the latch. Beyond the wall, a radio played a song she almost recognised. The street was busier now; delivery vans blocked the view of the old bakery, and a row of new windows reflected the late afternoon sun. She had expected the place to feel smaller. Instead, it seemed to have grown around the space she had left behind.\n\nInside, the hallway smelled of polish and damp coats. A photograph had been moved from the stairwell, leaving a pale rectangle on the wallpaper. She could not decide whether the absence was more noticeable than the picture had been. Her father called from the kitchen, using the nickname she had thought she had outgrown. For a moment she was both the person who had left and the person who had never gone." },
  ],
);

const literatureBPaper1 = buildEnglishPaper(
  "English Literature", "7717", 1, "Literary Genres · Aspects of Tragedy or Comedy", 150, 75,
  ["Literary genres", "Shakespeare", "Tragedy or comedy", "Comparative study"],
  [
    { title:"Section A · Shakespeare passage", topic:"Shakespeare", type:"long", marks:25, prompt:"With close reference to a passage from your studied Shakespeare play, analyse how the dramatist presents the relationship between power and personal responsibility. Consider dramatic methods and connect the passage to the play as a whole.", guidance:"Reward close analysis of dramatic form, language and structure; precise references to the studied play; understanding of genre; a coherent critical argument; relevant contextual interpretation. This is a closed-book assessment: quotations should be accurate where used. Up to 25." },
    { title:"Section B · Shakespeare essay", topic:"Shakespeare", type:"long", marks:25, prompt:"Explore how your studied Shakespeare play presents the consequences of challenging or defending established social order. Develop an argument using detailed textual references and analysis of dramatic methods.", guidance:"Assess detailed knowledge of the set play; analysis of dramatic methods; understanding of genre and relevant context; a sustained argument and precise references. Up to 25." },
    { title:"Section C · Linking texts", topic:"Comparative study", type:"long", marks:25, prompt:"Compare how two texts you have studied present the conflict between individual ambition and moral responsibility. Make connections between the texts and consider how each writer's methods and contexts shape meaning.", guidance:"Reward a developed comparative argument; detailed knowledge of both texts; analysis of form, structure and language; contextual understanding; precise evidence and meaningful connections. Up to 25." },
  ],
  [],
);

const literatureBPaper2 = buildEnglishPaper(
  "English Literature", "7717", 2, "Texts and Genres · Crime Writing or Political and Social Protest Writing", 180, 75,
  ["Texts and genres", "Crime writing or political and social protest writing", "Unseen passage", "Comparative study"],
  [
    { title:"Section A · Unseen passage", topic:"Unseen prose", type:"long", marks:25, prompt:"Read the original unseen passage in Source A. Analyse how the writer presents an individual confronting an unjust system. Consider narrative perspective, characterisation, setting, language and structure, and connect your interpretation to the relevant literary genre.", guidance:"Credit close analysis of narrative methods, genre conventions, characterisation, setting, structure and language; precise references; interpretation of how methods shape meaning; a coherent argument. Up to 25." },
    { title:"Section B · Set text essay", topic:"Texts and genres", type:"long", marks:25, prompt:"Explore how a writer you have studied presents the relationship between authority and resistance. Analyse the writer's methods and consider how the text engages with its literary and historical context.", guidance:"Reward detailed knowledge of the chosen set text; analysis of methods; understanding of genre; relevant context; sustained critical argument and precise references. Up to 25." },
    { title:"Section C · Connecting texts", topic:"Comparative study", type:"long", marks:25, prompt:"Compare how two texts you have studied represent people who challenge the values of their society. Develop connections between the texts, considering genre, methods and context.", guidance:"Assess a developed comparative argument; detailed knowledge of both texts; analysis of methods and genre; relevant contextual understanding; precise evidence and a clear judgement. Up to 25." },
  ],
  [
    { title:"Source A · Original unseen prose passage", text:"The notice had been pinned to the door before dawn. By lunchtime, everyone in the square had read it, although nobody admitted to stopping. It announced that the old workshops would close, that the families living above them must leave, and that the land had already been promised to a company whose name appeared in letters larger than the rest.\n\nElias stood beside the fountain and watched the paper lift at one corner in the wind. He had worked in the workshops since he was sixteen. The official words made the decision sound orderly, almost generous. They did not mention the locked gates, the missing wages or the winter when the roof fell in and the owners sent no help.\n\nA child came forward with a piece of chalk and drew a line across the bottom of the notice. It was crooked and pale, but people began to gather around it. For the first time that day, the square was no longer quiet." },
  ],
);

export const AQA_ALEVEL_ENGLISH_FULL_MOCKS: OriginalMockBlueprint[] = [
  languagePaper1, languagePaper2, literatureAPaper1, literatureAPaper2,
  literatureBPaper1, literatureBPaper2,
];
