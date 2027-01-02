import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";

const reference = "https://qualifications.pearson.com/en/qualifications/edexcel-gcses/computer-science-2020.html";
const q = (id: string, title: string, topic: string, marks: number, prompt: string, guidance: string, type: "short" | "long" | "calculation" = "long") => ({ id, title, topic, marks, prompt, guidance, type });

/**
 * Original Pearson Edexcel GCSE Computer Science (1CP2) mock papers.
 * Both compulsory papers are 75 marks and 50%: Paper 1 is a 90-minute
 * non-calculator written exam; Paper 2 is a two-hour on-screen Python 3
 * programming assessment. The Paper 2 text tasks simulate the coding brief;
 * they do not claim to provide Pearson's IDE or executable starter files.
 */
export const PEARSON_GCSE_COMPUTER_SCIENCE_1CP2_MOCKS: OriginalMockBlueprint[] = [
  {
    id: "pearson-gcse-computer-science-1cp2-paper-1",
    title: "Paper 1 · Principles of Computer Science",
    qualification: "GCSE", board: "Pearson Edexcel", subject: "Computer Science",
    specificationCode: "1CP2/01", specificationReferenceUrl: reference,
    paperNumber: 1, tier: "Not applicable", durationMinutes: 90, maximumMarks: 75, calculatorAllowed: false,
    topics: ["Computational thinking", "Data", "Computers", "Networks", "Issues and impact"],
    questionTypes: ["Five compulsory topic-based questions", "Multiple choice", "Short and extended responses", "Tabular and diagrammatic items", "Algorithm and truth-table tasks"],
    sourceMaterial: [{ title: "Scenario · Smart parcel locker network", text: "A delivery company operates smart parcel lockers at several locations. Each locker has a controller, a keypad, a screen, a barcode reader and a network connection. Customers enter a collection code to open a compartment. The company stores parcel status and locker availability centrally and wants to improve security and reduce energy use." }],
    questions: [
      q("pearson-1cp2-p1-q01","Question 1 · Computational thinking","Computational thinking",15,"A new parcel-locker system must accept a collection code, check whether the parcel is stored in the selected locker and unlock the correct compartment. Explain how decomposition and abstraction could be used to design the system. Then write pseudocode for checking a code and displaying an appropriate result.","Decompose into input, validation, lookup, authorisation, unlock and logging modules. Abstraction retains relevant details and ignores irrelevant detail. Pseudocode must accept code, validate format, search for matching parcel/locker, check status, unlock only if valid and available, otherwise show safe error. Up to 15.","long"),
      q("pearson-1cp2-p1-q02","Question 2 · Data","Data",15,"A locker controller stores customer names, parcel identifiers and event timestamps. Explain how binary data is represented and stored. Include a binary-to-denary conversion, one method of compression and one reason data integrity matters.","Conversion question: 11010110₂ = 214₁₀. Explain bits/bytes and character encoding; storage of records; compression trade-offs (lossless for records, lossy unsuitable for exact identifiers); integrity prevents incorrect parcel/customer association and supports reliable retrieval. Up to 15.","calculation"),
      q("pearson-1cp2-p1-q03","Question 3 · Computers","Computers",15,"Explain the roles of the CPU, RAM, secondary storage and operating system in a locker controller. Compare high-level and low-level programming languages and explain the role of a translator.","CPU fetch-decode-execute; RAM volatile active instructions/data; secondary storage non-volatile; OS manages processes, memory, devices and files. High-level readability/portability versus low-level hardware control; compiler/interpreter/assembler translates to machine code. Up to 15.","long"),
      q("pearson-1cp2-p1-q04","Question 4 · Networks","Networks",15,"The lockers communicate with a central server over the internet. Explain the difference between a LAN and WAN, describe two network threats and recommend controls for secure communication.","LAN covers limited site; WAN connects geographically separated networks. Threats may include interception, spoofing, malware, denial of service, phishing. Controls: TLS/encryption, authentication, access controls, firewall, patching, network segmentation and monitoring. Up to 15.","long"),
      q("pearson-1cp2-p1-q05","Question 5 · Issues and impact","Issues and impact",15,"Evaluate the social, ethical, legal and environmental implications of replacing staffed parcel collection points with automated lockers. Consider personal data, accessibility, employment, reliability and energy use.","Balanced evaluation: data minimisation/security and lawful processing; accessible design and alternatives for users without smartphones/disabilities; job changes; service availability and outage resilience; energy/device lifecycle/e-waste; convenience and reduced travel; reasoned conclusion. Up to 15.","long"),
    ],
  },
  {
    id: "pearson-gcse-computer-science-1cp2-paper-2",
    title: "Paper 2 · Application of Computational Thinking (Python 3 practice simulation)",
    qualification: "GCSE", board: "Pearson Edexcel", subject: "Computer Science",
    specificationCode: "1CP2/02", specificationReferenceUrl: reference,
    paperNumber: 2, tier: "Not applicable", durationMinutes: 120, maximumMarks: 75,
    topics: ["Problem solving with programming", "Program design", "Python 3", "Data structures", "Testing and refinement"],
    questionTypes: ["Six compulsory programming tasks", "Code reading and completion", "Algorithm design", "Testing, debugging and refinement"],
    sourceMaterial: [{ title: "Constructed coding brief · School equipment booking", text: "A school wants a Python 3 program to manage equipment bookings. Each item has an item code, description and availability status. A booking stores a student identifier, item code, start date and return date. The program should validate user input, prevent double-booking, allow staff to search for items, display overdue loans and produce a summary of the most frequently borrowed equipment. Use a list of records or an equivalent structure." }],
    questions: [
      q("pearson-1cp2-p2-q01","Task 1 · Read and trace code","Problem solving with programming",10,"A program starts with total = 0 and processes the values [4, 7, 2, 9]. It adds a value to total only if it is greater than 5. Complete a trace table and state the final value. Explain the condition used.","Trace: 4 skipped, 7 added (total 7), 2 skipped, 9 added (total 16). Award correct intermediate values, final 16 and explanation of selection condition. Up to 10.","calculation"),
      q("pearson-1cp2-p2-q02","Task 2 · Input and validation","Problem solving with programming",12,"Write a Python 3 function that asks for a return date in the format DD/MM/YYYY and rejects blank or incorrectly formatted input. Explain one limitation of checking only the format.","Function should prompt, strip whitespace, check length/separators/digit positions or use a suitable date parser, handle invalid input and re-prompt/return valid value. Format-only checks may accept impossible dates such as 31/02/2027. Up to 12.","long"),
      q("pearson-1cp2-p2-q03","Task 3 · Data structures and search","Problem solving with programming",13,"Write Python 3 code or clear pseudocode to search a list of equipment records for a given item code and return the matching item's availability status. Explain how the program should behave if no item matches.","Loop over records, compare item code, return/display status on match; after loop return/display not found. Correct handling of record fields and no-match case. Up to 13.","long"),
      q("pearson-1cp2-p2-q04","Task 4 · Booking logic","Problem solving with programming",12,"Design a function that creates a booking only when the item exists and is available. The function must update the item's status and return a success or failure message. Explain how it prevents a double-booking.","Check item exists; check availability; create/store booking; update status to unavailable; return clear result. Ensure state update occurs only after successful checks; consider repeated requests and consistent records. Up to 12.","long"),
      q("pearson-1cp2-p2-q05","Task 5 · Iteration and aggregation","Problem solving with programming",14,"Write an algorithm that identifies overdue bookings using today's date and counts the number of loans for each equipment item. Explain how the results could be used to produce a summary report.","Compare return dates with current date and exclude returned loans; count by item code using dictionary/list; identify overdue records; report item descriptions, counts and overdue totals. Up to 14.","long"),
      q("pearson-1cp2-p2-q06","Task 6 · Testing and refinement","Problem solving with programming",14,"Create a test plan for the booking function. Include normal, boundary and erroneous data, expected outcomes, and explain how you would use failed tests to refine the program.","Tests: available existing item, unavailable item, unknown item code, blank student ID, invalid date, same item booked twice, return date before start date, boundary dates. Record expected/actual results, pass/fail, fix defect and rerun regression tests. Up to 14.","long"),
    ],
  },
];
