import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
const REF="https://www.aqa.org.uk/subjects/computer-science/a-level/computer-science-7517/specification/specification-at-a-glance";
type Language={code:"A"|"B"|"D"|"E";name:"C#"|"Java"|"Python"|"VB.NET";snippets:[string,string,string,string];skeleton:string;};
const languages:Language[]=[
 {code:"A",name:"C#",snippets:["int CountValid(int[] values, int limit)","public static void MergeSort(int[] data, int left, int right)","Dictionary<string, int> frequencies = new Dictionary<string, int>();","using (StreamReader reader = new StreamReader(path))"],skeleton:`class Delivery
{
    public string Id { get; set; }
    public int DistanceKm { get; set; }
    public double WeightKg { get; set; }
    public bool Priority { get; set; }
}
static int CountValid(int[] values, int limit)
{
    // TODO: validate and count values in the permitted range
    return 0;
}
static void MergeSort(int[] data, int left, int right)
{
    // TODO: implement recursive merge sort
}
static Dictionary<string, int> BuildFrequency(string[] words)
{
    // TODO: normalise words and update their frequencies
    return new Dictionary<string, int>();
}
static List<string> ReadRecords(string path)
{
    // TODO: read, validate and return records safely
    return new List<string>();
}`},
 {code:"B",name:"Java",snippets:["public static int countValid(int[] values, int limit)","public static void mergeSort(int[] data, int left, int right)","Map<String, Integer> frequencies = new HashMap<>();","try (BufferedReader reader = new BufferedReader(new FileReader(path)))"],skeleton:`class Delivery {
    String id;
    int distanceKm;
    double weightKg;
    boolean priority;
}
static int countValid(int[] values, int limit) {
    // TODO: validate and count values in the permitted range
    return 0;
}
static void mergeSort(int[] data, int left, int right) {
    // TODO: implement recursive merge sort
}
static Map<String, Integer> buildFrequency(String[] words) {
    // TODO: normalise words and update their frequencies
    return new HashMap<>();
}
static List<String> readRecords(String path) throws IOException {
    // TODO: read, validate and return records safely
    return new ArrayList<>();
}`},
 {code:"D",name:"Python",snippets:["def count_valid(values, limit):","def merge_sort(data):","frequencies = {}","with open(path, 'r') as reader:"],skeleton:`class Delivery:
    def __init__(self, delivery_id, distance_km, weight_kg, priority):
        self.id = delivery_id
        self.distance_km = distance_km
        self.weight_kg = weight_kg
        self.priority = priority

def count_valid(values, limit):
    # TODO: validate and count values in the permitted range
    return 0

def merge_sort(data):
    # TODO: implement recursive merge sort
    return data

def build_frequency(words):
    # TODO: normalise words and update their frequencies
    return {}

def read_records(path):
    # TODO: read, validate and return records safely
    return []`},
 {code:"E",name:"VB.NET",snippets:["Function CountValid(values As Integer(), limit As Integer) As Integer","Sub MergeSort(data As Integer(), left As Integer, right As Integer)","Dim frequencies As New Dictionary(Of String, Integer)()","Using reader As New StreamReader(path)"],skeleton:`Public Class Delivery
    Public Property Id As String
    Public Property DistanceKm As Integer
    Public Property WeightKg As Double
    Public Property Priority As Boolean
End Class
Function CountValid(values As Integer(), limit As Integer) As Integer
    ' TODO: validate and count values in the permitted range
    Return 0
End Function
Sub MergeSort(data As Integer(), left As Integer, right As Integer)
    ' TODO: implement recursive merge sort
End Sub
Function BuildFrequency(words As String()) As Dictionary(Of String, Integer)
    ' TODO: normalise words and update their frequencies
    Return New Dictionary(Of String, Integer)()
End Function
Function ReadRecords(path As String) As List(Of String)
    ' TODO: read, validate and return records safely
    Return New List(Of String)()
End Function`}
];
function q(id:string,title:string,topic:string,marks:number,prompt:string,guidance:string,type:"short"|"long"|"calculation"="long"):OriginalMockQuestion{
 return {id,title,topic,marks,prompt,guidance,type};
}
const commonPaper1:OriginalMockQuestion[]=[
 q("aqa-7517-p1-common-q1","Programming concepts","Fundamentals of programming",5,"Explain the difference between a parameter and an argument. Describe the purpose of local variables, global variables and scope. (5 marks)","Define each term accurately and explain how scope affects visibility and lifetime.","short"),
 q("aqa-7517-p1-common-q2","Data structures","Fundamentals of data structures",5,"Compare a stack and a queue. Give one suitable application for each. (5 marks)","Explain LIFO and FIFO, the relevant operations and one appropriate application of each.","short"),
 q("aqa-7517-p1-common-q3","Algorithms and complexity","Fundamentals of algorithms",10,"Explain how Big-O notation describes algorithm efficiency. Compare linear search and binary search, including their preconditions and worst-case complexity. (10 marks)","Explain asymptotic growth, O(n) and O(log n), and why binary search requires sorted data. Apply the comparison to an appropriate dataset."),
 q("aqa-7517-p1-common-q4","Theory of computation","Theory of computation",10,"Explain the roles of finite state machines, regular expressions and Backus–Naur Form in describing languages. (10 marks)","Explain state transitions and accepting states, regular-language pattern matching and formal grammar production rules. Use accurate examples."),
 q("aqa-7517-p1-common-q5","Problem decomposition","Systematic approach to problem solving",10,"A school wants a system to allocate students to examination rooms. Explain how abstraction, decomposition, data modelling and iterative development can be used to analyse the problem. (10 marks)","Identify constraints and entities, decompose the task, abstract irrelevant detail, model data and describe iterative refinement and testing."),
 q("aqa-7517-p1-common-q6","Programming paradigms","Fundamentals of programming",10,"Compare procedural, object-oriented and functional programming. Explain how encapsulation, inheritance, polymorphism, recursion and higher-order functions may be used. (10 marks)","Compare paradigms accurately and explain relevant concepts with suitable examples. Distinguish a class from an object and explain functional composition or higher-order functions.")
];
function languageQuestions(language:Language):OriginalMockQuestion[]{
 const id="aqa-7517-p1-"+language.code;
 return [
  q(id+"-q7","Programming task · Validation","Programming skills · "+language.name,10,"Using "+language.name+", complete the function skeleton "+language.snippets[0]+" so it returns the number of values that are non-negative and do not exceed limit. Include parameter validation and explain how you would test boundary values. (10 marks)","Award for correct loop/iteration, selection, count update, return value, validation and boundary tests (negative values, zero, limit, above limit, empty array). Accept idiomatic "+language.name+" syntax."),
  q(id+"-q8","Programming task · Sorting","Programming skills · "+language.name,15,"Using "+language.name+", implement merge sort for an integer array. Your solution should split the data, recursively sort each half and merge the results. Explain the time and space complexity. (15 marks)","Award for base case, recursive decomposition, merge procedure, correct indices, stable handling of equal values, O(n log n) time and O(n) auxiliary space. Accept a correct idiomatic implementation in "+language.name+"."),
  q(id+"-q9","Programming task · Data structures","Programming skills · "+language.name,15,"Using "+language.name+", write a procedure that reads a sequence of words and builds a frequency table using a suitable dictionary/map. Explain how collisions or key equality are handled by the chosen collection implementation. (15 marks)","Award for appropriate map/dictionary structure, iteration, normalisation of words, insertion/update logic, lookup and explanation of hashing/equality. Use this declaration as a starting point: "+language.snippets[2]),
  q(id+"-q10","Programming task · File handling","Programming skills · "+language.name,10,"Using "+language.name+", write code to read a text file line by line, validate each record and handle file-not-found and malformed-data errors. Explain how resources are closed safely. (10 marks)","Award for safe file opening, line iteration, parsing, validation, exception handling and deterministic resource disposal. Use this as a starting point: "+language.snippets[3])
 ];
}
function makePaper1(language:Language):OriginalMockBlueprint{
 const questions=[...commonPaper1.map(question=>({...question,id:question.id+"-"+language.code})),...languageQuestions(language)];
 return {
  id:"aqa-alevel-computer-science-7517-paper-1-"+language.code.toLowerCase(),
  title:"Computer Science · 7517 Paper 1 ("+language.name+") · On-screen programming and theory",
  qualification:"A-level",board:"AQA",subject:"Computer Science",specificationCode:"7517/1"+language.code,specificationReferenceUrl:REF,paperNumber:1,tier:"Not applicable",durationMinutes:150,maximumMarks:100,calculatorAllowed:false,
  topics:["Fundamentals of programming","Fundamentals of data structures","Fundamentals of algorithms","Theory of computation","Systematic approach to problem solving"],
  questionTypes:["On-screen examination · 2 hours 30 minutes · 100 raw marks · 40% of A Level.","Programming language option: "+language.name+". This route contains only the selected language's skeleton program and tasks.","Short questions plus programming tasks to write, adapt and extend programs in an Electronic Answer Document.","The real examination provides AQA preliminary material, a skeleton program and where appropriate test data; this mock provides original practice material instead.","Calculators are not permitted."],
  sourceMaterial:[{title:"Preliminary material · Parcel Route Optimiser",text:"A delivery company records parcel ID, distance in kilometres, weight in kilograms and whether the parcel is priority. The program validates records, calculates delivery statistics, sorts delivery data and reports word-frequency statistics from driver notes. The following original skeleton is for the "+language.name+" option only."},{title:"Skeleton program · "+language.name,text:language.skeleton},{title:"Test data · Parcel records",text:"Valid examples: P104, 12 km, 2.5 kg, standard; P105, 0 km, 0.2 kg, priority; P106, 85 km, 19.5 kg, standard. Boundary and invalid examples: negative distance; weight above 20 kg; missing ID; empty input; duplicate IDs; blank notes. Students should design additional normal, boundary and erroneous test cases."}],
  questions
 };
}
const paper1Routes=languages.map(makePaper1);
const paper2Questions:OriginalMockQuestion[]=[
 q("aqa-7517-p2-q1","Number representation","Fundamentals of data representation",5,"Convert the denary number 173 to 8-bit binary and hexadecimal. Explain how two's complement represents negative integers. (5 marks)","Show accurate conversion (10101101 and AD) and explain sign representation, inversion and adding one for two's complement.","calculation"),
 q("aqa-7517-p2-q2","Floating point and data compression","Fundamentals of data representation",5,"Explain the trade-off between mantissa length and exponent length in a floating-point representation. Distinguish lossy and lossless compression. (5 marks)","Explain precision/range trade-offs and compare compression methods with suitable examples.","short"),
 q("aqa-7517-p2-q3","Computer architecture","Fundamentals of computer organisation and architecture",10,"Explain the fetch–decode–execute cycle, including the roles of the program counter, memory address register, memory data register, current instruction register and accumulator. (10 marks)","Describe each stage and register accurately, including address/data transfer and control signals."),
 q("aqa-7517-p2-q4","Processor performance","Fundamentals of computer organisation and architecture",10,"Evaluate how cache, clock speed, number of cores, pipelining and parallel processing affect processor performance. (10 marks)","Explain the factors and trade-offs, including cache hits/misses, thermal limits, task parallelism and bottlenecks."),
 q("aqa-7517-p2-q5","Computer systems and virtual machines","Fundamentals of computer systems",10,"Explain the roles of an operating system, utility software, device drivers, virtual machines and translators. (10 marks)","Explain memory/process/file management, drivers, virtualisation and compiler/interpreter/assembler roles with accurate examples."),
 q("aqa-7517-p2-q6","Consequences of uses of computing","Consequences of uses of computing",10,"A company introduces automated decision-making using personal data. Analyse the legal, ethical, cultural and social consequences. (10 marks)","Consider privacy, consent, bias, discrimination, accountability, data protection, intellectual property, accessibility, employment and environmental effects."),
 q("aqa-7517-p2-q7","Communication and networking","Fundamentals of communication and networking",10,"Explain how the TCP/IP protocol suite, packet switching, DNS, HTTP and encryption support communication over the internet. (10 marks)","Explain addressing, packet routing/reassembly, domain name resolution, application protocols and secure communication. Distinguish protocol layers and functions."),
 q("aqa-7517-p2-q8","Relational databases","Fundamentals of databases",10,"Design a relational database for a college course-enrolment system. Identify entities, primary and foreign keys, relationships and suitable normalisation. (10 marks)","Identify Student, Course and Enrolment tables; use primary/foreign keys; resolve many-to-many relationships; explain 1NF–3NF and referential integrity."),
 q("aqa-7517-p2-q9","Big Data","Big Data",15,"Explain the characteristics of Big Data and evaluate technologies used to collect, store, process and analyse large datasets. (15 marks)","Discuss volume, velocity, variety, veracity and value; distributed storage/processing, parallelism, data mining, machine learning, privacy, bias and security."),
 q("aqa-7517-p2-q10","Functional programming","Fundamentals of functional programming",15,"Explain pure functions, immutability, recursion, higher-order functions, map, filter and reduce. Compare the functional approach with imperative programming for a data-processing problem. (15 marks)","Define key concepts, use suitable examples and evaluate predictability, side effects, testing, recursion, performance and suitability.")
];
const paper2:OriginalMockBlueprint={
 id:"aqa-alevel-computer-science-7517-paper-2",title:"Computer Science · 7517 Paper 2: Computing principles",qualification:"A-level",board:"AQA",subject:"Computer Science",specificationCode:"7517/2",specificationReferenceUrl:REF,paperNumber:2,tier:"Not applicable",durationMinutes:150,maximumMarks:100,calculatorAllowed:false,topics:["Fundamentals of data representation","Fundamentals of computer systems","Fundamentals of computer organisation and architecture","Consequences of uses of computing","Fundamentals of communication and networking","Fundamentals of databases","Big Data","Fundamentals of functional programming"],questionTypes:["Written examination · 2 hours 30 minutes · 100 raw marks · 40% of A Level","Compulsory short-answer and extended-answer questions","Assesses subject content 4.5–4.12: data representation, systems, architecture, consequences, networks, databases, Big Data and functional programming","Calculators are not permitted"],sourceMaterial:[{title:"Paper 2 · Content coverage",text:"Number systems and data representation; computer systems and architecture; consequences of uses of computing; communication and networking; relational databases and SQL; Big Data; functional programming."}],questions:paper2Questions
};
export const AQA_ALEVEL_COMPUTER_SCIENCE_7517_MOCKS:OriginalMockBlueprint[]=[...paper1Routes,paper2];
export const AQA_ALEVEL_COMPUTER_SCIENCE_7517_COMPONENT_RULES={
 required:"Paper 1 and Paper 2 are each 2 hours 30 minutes, 100 raw marks and 40% of A Level.",
 paper1:"Paper 1 is an on-screen examination. Students select one programming language option: C#, Java, Python or VB.NET. AQA provides preliminary material, a skeleton program and where appropriate test data.",
 paper2:"Paper 2 is a written examination covering data representation, systems, architecture, consequences of computing, networking, databases, Big Data and functional programming.",
 nea:"The computing practical project is a 75-mark non-exam assessment worth 20% of A Level. It is not a timed written mock."
} as const;
