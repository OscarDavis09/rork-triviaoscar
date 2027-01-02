import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";
type Item=Omit<OriginalMockQuestion,"id"|"title">;
function buildPaper(paperNumber:1|2,items:Item[]):OriginalMockBlueprint{
 const marks=items.reduce((sum,item)=>sum+item.marks,0);
 if(marks!==80)throw new Error("OCR GCSE Computer Science paper must total 80 marks: "+paperNumber);
 return {
  id:"ocr-gcse-computer-science-j277-paper-"+paperNumber,
  title:"Computer Science · Paper "+paperNumber+": "+(paperNumber===1?"Computer systems":"Computational thinking, algorithms and programming"),
  qualification:"GCSE",board:"OCR",subject:"Computer Science",
  specificationCode:"J277/0"+paperNumber,
  specificationReferenceUrl:"https://www.ocr.org.uk/qualifications/gcse/computer-science-j277-from-2020/specification-at-a-glance/",
  paperNumber,tier:"Not applicable",durationMinutes:90,maximumMarks:80,calculatorAllowed:false,
  topics:paperNumber===1?["Systems architecture","Memory and storage","Computer networks, connections and protocols","Network security","Systems software","Ethical, legal, cultural and environmental impacts"]:["Algorithms","Programming fundamentals","Producing robust programs","Boolean logic","Programming languages and IDEs"],
  questionTypes:["Multiple-choice","Short-answer","Trace tables","Binary and data representation","Pseudocode","Programming design, testing and refinement","Extended written response"],
  questions:items.map((item,index)=>({...item,id:"ocr-cs-j277-p"+paperNumber+"-q"+String(index+1).padStart(2,"0"),title:(paperNumber===2&&index>=14?"Section B · Practical programming · ":"Question ")+String(index+1).padStart(2,"0")+(paperNumber===2&&index<11?" · Section A": "")})),
 };
}
const m=(topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number):Item=>({topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance:"Award one mark for the correct option."});
const s=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"short",marks,prompt,guidance});
const c=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"calculation",marks,prompt,guidance});
const l=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"long",marks,prompt,guidance});

const paper1:Item[]=[
m("Systems architecture","Which CPU component carries out arithmetic and logical operations?",["Control unit","ALU","Cache","Register"],1),
m("Memory and storage","Which type of memory is volatile?",["ROM","Optical storage","RAM","SSD"],2),
m("Networks","Which device forwards data packets between different networks?",["Switch","Router","NIC","Repeater"],1),
m("Systems software","Which is an example of utility software?",["Word processor","Spreadsheet","Anti-malware tool","Web browser"],2),
s("Systems architecture",2,"State two functions of the control unit (CU).","Any two: coordinates CPU activities, fetches/decodes instructions, sends control signals, manages data flow between components."),
s("Systems architecture",2,"Explain one reason why a CPU uses cache memory.","Cache is very fast memory close to the CPU; it stores frequently used instructions/data to reduce access time and improve processing speed."),
s("Memory and storage",2,"Give two differences between RAM and ROM.","RAM is volatile and read/write; ROM is non-volatile and stores firmware/start-up instructions. Award two clear differences."),
s("Data representation",2,"Convert the binary number 1010 into denary.","8+2=10."),
s("Data representation",2,"How many bits are in one byte?","8 bits."),
s("Networks",2,"State two advantages of using a wired network rather than Wi-Fi.","Any two: generally more reliable, less interference, consistent speed, more difficult to intercept without physical access."),
c("Data representation",4,"Convert denary 45 into 8-bit binary. Show the place values used.","32+8+4+1; 00101101."),
s("Networks",4,"Explain how packet switching sends data across a network.","Data is split into packets; each packet carries addressing/sequence information; routers forward packets independently; destination reassembles them."),
s("Network security",4,"Explain two methods a business could use to reduce the risk of phishing attacks.","Staff awareness/training, spam filters, checking sender/URLs, multi-factor authentication, reporting procedures; explain two."),
c("Data representation",4,"A sound file is sampled at 8,000 samples per second using 8 bits per sample for 10 seconds. Calculate its uncompressed size in bytes.","8,000×8×10=640,000 bits; ÷8=80,000 bytes."),
s("Systems software",4,"Explain the role of an operating system in managing memory.","Allocates/deallocates memory to processes, tracks use, manages virtual memory and prevents processes interfering with each other."),
s("Ethical, legal, cultural and environmental impacts",4,"Explain one environmental impact of manufacturing and disposing of computer hardware.","Mining/energy use/emissions or e-waste/toxic materials; explain the impact and a relevant consequence."),
c("Data representation",4,"Convert the hexadecimal value 3A into denary.","3×16+10=58."),
s("Networks",4,"Explain the purpose of DNS when a user enters a website address.","DNS translates a human-readable domain name into an IP address so the device can locate the server."),
s("Systems architecture",4,"Describe the fetch-decode-execute cycle.","Fetch instruction from memory using PC; decode in CU; execute using CPU components; update PC/registers and repeat."),
l("Memory and storage",6,"Compare magnetic, optical and solid-state storage for a business that needs portable backups.","Compare capacity, speed, durability, portability, cost per GB and access method; apply to backups and reach a reasoned choice."),
l("Network security",6,"A school network stores personal information about students. Analyse three threats to the network and explain a suitable protection for each.","Threats may include malware, phishing, brute-force passwords, unauthorised access or denial of service. Pair each with relevant controls such as anti-malware, MFA, firewalls, strong passwords, backups and staff training."),
l("Networks",4,"Explain how a star network topology works and give one advantage.","All devices connect to a central switch; one device/cable failure does not normally stop other devices communicating."),
l("Ethical, legal, cultural and environmental impacts",6,"Explain how the Data Protection Act 2018 affects an organisation that stores customer information.","Personal data must be processed lawfully, fairly and transparently; kept accurate and secure; used for specified purposes; individuals have rights. Apply to the organisation."),
l("Systems architecture",8,"A company is choosing between upgrading individual desktop computers and moving its staff to a cloud-based system. Discuss the hardware, performance, security and environmental factors it should consider before deciding.","Discuss local CPU/RAM/storage and upgrade costs against cloud processing, network dependency, scalability, data security, backups, provider reliability, energy use and device lifespan. Develop balanced arguments and a justified conclusion. Indicative self-assessment only."),
];

const paper2:Item[]=[
m("Algorithms","Which symbol is commonly used to represent selection in a flowchart?",["Oval","Rectangle","Diamond","Parallelogram"],2),
m("Programming fundamentals","Which data type is most suitable for storing True or False?",["Integer","Boolean","String","Real"],1),
m("Producing robust programs","What is validation?",["Checking data is reasonable and follows rules","Proving a program has no bugs","Encrypting a file","Converting source code to machine code"],0),
m("Boolean logic","What is the output of NOT (True AND False)?",["True","False","0","Error"],0),
s("Algorithms",2,"State two characteristics of an algorithm.","Any two: finite, ordered steps, unambiguous, produces a result, solves a defined problem."),
s("Programming fundamentals",2,"Explain the difference between iteration and selection.","Iteration repeats instructions; selection chooses a path based on a condition."),
s("Boolean logic",2,"Complete the truth table result for A=1 and B=0: A AND B; A OR B.","A AND B = 0; A OR B = 1."),
c("Algorithms",4,"Trace the following pseudocode: SET total TO 0; FOR n FROM 1 TO 4; SET total TO total+n; ENDFOR. State the final value of total.","1+2+3+4=10."),
s("Programming fundamentals",4,"Explain the purpose of a variable and a constant in a program.","Variable stores a value that may change; constant stores a value intended not to change during execution."),
l("Algorithms",8,"A school wants an algorithm to identify the highest score from a list of 30 test scores. Describe a suitable algorithm and explain how it would handle the first value, comparisons and the final output.","Initialise highest to first score; loop through remaining values; compare each with highest and update when larger; output highest after loop. Explain why this works for all 30 values and handles equal scores."),
s("Programming fundamentals",9,"Explain how a program can use sequence, selection and iteration to process a list of customer orders and calculate the total value.","Describe ordered input/initialisation, a loop through orders, selection for valid/discounted orders and accumulation of each price; explain a logical sequence."),
l("Producing robust programs",9,"A program accepts a user's age and uses it to decide whether they can access a service. Explain how validation, authentication and testing could improve the reliability and security of the program.","Distinguish input validation from identity authentication; include range/type checks, boundary and erroneous test data, normal/abnormal/extreme tests, secure handling and expected results."),
l("Algorithms",5,"Explain how a binary search finds a target value and state the condition required for it to work correctly.","Compare the target with the middle item and repeatedly discard the half that cannot contain it. The list must be sorted."),
c("Algorithms",5,"Trace a linear search of the list [8, 3, 11, 6, 14] for the value 6. State the number of comparisons and the position found.","Compare 8, then 3, then 11, then 6: four comparisons; fourth item (index 3 if zero-based)."),
l("Boolean logic",5,"Explain how a truth table can be used to test a Boolean expression containing AND, OR and NOT.","List all input combinations, evaluate each operation in order and record the output; for three inputs there are eight combinations."),
s("Programming languages and IDEs",4,"Explain one difference between an interpreter and a compiler.","Interpreter translates/executes line by line; compiler translates the whole program before execution. Award a clear difference."),

l("Programming fundamentals",8,"Compare local and global variables. Explain how scope affects a program and discuss two risks of using global variables.","Local variables are restricted to a function/block; global variables can be accessed across wider parts of the program. Risks include unintended modification, naming conflicts, hidden dependencies and harder testing/debugging. Apply to a programming context."),
s("Algorithms",6,"Describe how a linear search finds a target value in an unsorted list, explain how it handles a missing target and state its worst-case number of comparisons for n items.","Check each item in order; if no match is found by the end, report not found; worst case n comparisons."),
l("Programming fundamentals",5,"Write pseudocode to count how many values in a list are greater than 100 and return the count.","Initialise count to 0; iterate through list; if value>100 then increment count; return count. Use clear loop and selection syntax."),
l("Producing robust programs",7,"A program sometimes crashes when a user enters text instead of a number. Describe how defensive design and testing could reduce this problem.","Check type/format before conversion; use validation and exception handling; display helpful error and re-prompt; test valid, invalid, boundary and unexpected inputs. Explain how the program should respond to invalid data."),
];
export const OCR_GCSE_COMPUTER_SCIENCE_FULL_MOCKS:OriginalMockBlueprint[]=[buildPaper(1,paper1),buildPaper(2,paper2)];
