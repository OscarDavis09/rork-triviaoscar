import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";

const reference = "https://ccea.org.uk/downloads/docs/Specifications/GCSE/GCSE%20Digital%20Technology%20%282017%29/GCSE%20Digital%20Technology%20%282017%29-specification-Standard_0.pdf";
const q = (id: string, title: string, topic: string, marks: number, prompt: string, guidance: string, type: "short" | "long" | "calculation" = "long") => ({ id, title, topic, marks, prompt, guidance, type });

/**
 * Original CCEA GCSE Digital Technology written-unit practice.
 * CCEA does not title this qualification GCSE Computer Science. It offers
 * Multimedia (Units 1, 2 and controlled-assessment Unit 3) and Programming
 * (Units 1, 4 and controlled-assessment Unit 5) routes.
 * Timed mocks cover externally assessed written units only; practical units
 * are not presented as timed written examinations.
 */
export const CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_1: OriginalMockBlueprint = {
  id: "ccea-gcse-digital-technology-2650-unit-1",
  title: "Unit 1 · Digital Technology (compulsory core)",
  qualification: "GCSE", board: "CCEA", subject: "Digital Technology",
  specificationCode: "2650/1", specificationReferenceUrl: reference,
  paperNumber: 1, tier: "Not applicable", durationMinutes: 60, maximumMarks: 90,
  topics: ["Digital data", "Software", "Database applications", "Spreadsheet applications", "Computer hardware", "Network technologies", "Cyber security and data transfer", "Cloud technology", "Legal, ethical and environmental impacts", "Digital applications"],
  questionTypes: ["Short-answer knowledge", "Data calculations", "Applied scenarios", "Extended explanations"],
  sourceMaterial: [{ title: "Scenario · A community sports centre", text: "A community sports centre stores membership details, class bookings and payment records. Staff use desktop computers at reception and tablets in activity rooms. Members can book sessions through a website. The centre uses a cloud service for shared schedules and backs up its membership database each evening. Managers want to introduce digital access cards and analyse attendance patterns, while protecting personal information." }],
  questions: [
    q("ccea-dt-u1-q01","Question 1 · Binary data","Digital data",8,"Convert the denary number 45 to 8-bit binary. Then convert 00101101₂ to denary and explain why a computer represents data using binary.","Award for place-value method and correct values: 45 = 00101101; 00101101₂ = 45. Explain two-state electronic representation/on-off states, reliable storage/processing or logic circuits. Up to 8.","calculation"),
    q("ccea-dt-u1-q02","Question 2 · File sizes","Digital data",8,"A photograph is 2400 pixels wide and 1600 pixels high, with 24 bits per pixel. Calculate its uncompressed size in bits and bytes. State one reason why the stored file may be smaller.","Pixels = 3,840,000; bits = 92,160,000; bytes = 11,520,000 (using 8 bits per byte). Credit working and correct units. Compression may reduce size by removing redundancy or reducing detail; distinguish lossless/lossy where explained. Up to 8.","calculation"),
    q("ccea-dt-u1-q03","Question 3 · Software","Software",8,"Explain the roles of an operating system and utility software on the centre's computers. Give two examples of utility software and describe their purposes.","Operating system manages hardware/resources, files, memory, processes and user interface. Utilities may include anti-virus, backup, compression, disk clean-up/defragmentation or encryption, with accurate purposes. Up to 8.","long"),
    q("ccea-dt-u1-q04","Question 4 · Database applications","Database applications",10,"Design a suitable structure for the centre's membership database. Identify three appropriate fields, choose a primary key and explain why the database should use related tables rather than one large table.","Credit fields such as MemberID, name, date of birth, contact details, membership type; unique primary key; separate Members, Bookings, Classes and Payments tables; foreign keys/relationships; reduce duplication and update anomalies; improve consistency and query capability. Up to 10.","long"),
    q("ccea-dt-u1-q05","Question 5 · Spreadsheet applications","Spreadsheet applications",8,"The centre records monthly attendance in a spreadsheet. Describe how a formula could calculate total attendance and how a chart could help managers identify patterns. Include one appropriate validation rule.","Use SUM over relevant cells/range; chart such as line or column chart with suitable axes/labels to compare months/classes; interpret trends/peaks; validation such as whole number within sensible range, date range or list of class names. Up to 8.","long"),
    q("ccea-dt-u1-q06","Question 6 · Hardware","Computer hardware",8,"Explain the purpose of RAM, secondary storage and the processor in a computer used at reception. Describe one difference between RAM and secondary storage.","Processor executes instructions and processes data; RAM temporarily holds currently used programs/data and is volatile; secondary storage retains files when power is off and is non-volatile. Apply to reception system. Up to 8.","long"),
    q("ccea-dt-u1-q07","Question 7 · Networks","Network technologies",10,"The sports centre wants reception computers, tablets and a network printer to share information. Recommend a suitable network arrangement and compare wired and wireless connections.","Local area network; router/switch and wireless access point as appropriate; wired Ethernet reliability/speed/security and installation limits; Wi-Fi mobility/ease but interference/range/security considerations; reasoned recommendation for mixed environment. Up to 10.","long"),
    q("ccea-dt-u1-q08","Question 8 · Cyber security","Cyber security and data transfer",10,"Identify three threats to the centre's membership data and explain a suitable control for each threat.","Threat/control pairs: phishing and staff training/MFA; malware and anti-malware/patching; unauthorised access and role-based permissions/strong authentication; interception and encryption/TLS; data loss and tested backups; social engineering and verification. Up to 10.","long"),
    q("ccea-dt-u1-q09","Question 9 · Cloud technology","Cloud technology",8,"Evaluate the use of cloud storage and shared booking software for the centre. Include benefits and limitations.","Benefits: access across devices/locations, collaboration, scalability, reduced local infrastructure and managed updates. Limitations: internet dependency, recurring cost, provider outage/lock-in, privacy, data location and security. Balanced conclusion. Up to 8.","long"),
    q("ccea-dt-u1-q10","Question 10 · Impacts and legislation","Legal, ethical and environmental impacts",12,"Discuss the legal, ethical and environmental responsibilities the centre should consider before introducing digital access cards and attendance analytics.","Personal data must be processed lawfully, transparently, securely and for defined purposes; minimise data, restrict access and retain only as needed; explain monitoring and obtain/establish appropriate lawful basis; consider bias, accessibility and exclusion; environmental impacts of device manufacture, energy, repair and e-waste; balanced recommendations. Up to 12.","long"),
  ],
};

export const CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_2: OriginalMockBlueprint = {
  id: "ccea-gcse-digital-technology-2650-unit-2",
  title: "Unit 2 · Digital Authoring Concepts (Multimedia route)",
  qualification: "GCSE", board: "CCEA", subject: "Digital Technology (Multimedia)",
  specificationCode: "2650/2", specificationReferenceUrl: reference,
  paperNumber: 2, tier: "Not applicable", durationMinutes: 90, maximumMarks: 120,
  topics: ["Designing solutions", "Digital development considerations", "Multimedia applications", "Multimedia authoring", "Database development", "Testing", "Evaluation against user requirements"],
  questionTypes: ["Applied design questions", "Database and multimedia concepts", "Testing and evaluation", "Extended scenario responses"],
  sourceMaterial: [{ title: "Scenario · Local heritage website", text: "A local heritage group commissions a website for visitors. It needs an accessible set of pages, an image gallery, searchable opening times and an events database. Volunteers will update the site. The group wants a consistent visual identity, clear navigation, copyright-compliant media and a design that works on phones and desktop computers." }],
  questions: [
    q("ccea-dt-u2-q01","Question 1 · User requirements","Designing solutions",10,"Identify five functional or non-functional requirements for the heritage website and explain how each could be checked.","Requirements may include search events, gallery, opening times, responsive layout, accessibility, consistency, performance, ease of updating, security. Each must be testable and paired with an appropriate acceptance check. Up to 10.","long"),
    q("ccea-dt-u2-q02","Question 2 · Planning a solution","Designing solutions",12,"Describe how a storyboard, navigation structure and page layout plan could be used before building the website. Explain why the client should review the designs.","Storyboard/page sketches show content and layout; site map shows hierarchy and links; navigation plan supports user journeys; client review checks requirements, catches misunderstandings early and reduces costly rework. Up to 12.","long"),
    q("ccea-dt-u2-q03","Question 3 · Multimedia assets","Multimedia applications",12,"Recommend suitable image and audio formats for the website. Explain the trade-offs between file size, quality, compatibility and accessibility.","Appropriate formats such as JPEG/WebP for photographs, PNG/SVG for graphics/logos and compressed audio formats; explain lossy/lossless trade-offs, transparency/scalability, file size and browser support; provide alt text/captions/transcripts and avoid autoplay. Up to 12.","long"),
    q("ccea-dt-u2-q04","Question 4 · Web authoring","Multimedia authoring",14,"Explain how consistent page templates, semantic headings, hyperlinks and a clear navigation menu would improve the website. Include accessibility considerations.","Consistent templates improve predictability; semantic heading hierarchy supports screen readers and structure; descriptive links clarify destination; navigation aids orientation; keyboard access, contrast, text alternatives, responsive design and readable language. Up to 14.","long"),
    q("ccea-dt-u2-q05","Question 5 · Database structure","Database development",14,"Design a relational database for events. Identify suitable tables, fields, primary keys and a relationship that avoids repeating organiser details for every event.","Events table with EventID, title, date, venue, OrganiserID; Organisers table with OrganiserID and contact details; optional Venues table; primary keys unique; foreign key relationship; one-to-many relationship; reduce duplication and update anomalies. Up to 14.","long"),
    q("ccea-dt-u2-q06","Question 6 · Queries and reports","Database development",12,"Describe how a query could find all events taking place in the next 30 days and how a report could present the results to visitors or volunteers.","Criteria on event date between current date and current date + 30 days; sort by date; select relevant fields; report groups/formats records with headings, clear date/time and venue; distinguish query selection from report presentation. Up to 12.","long"),
    q("ccea-dt-u2-q07","Question 7 · Validation","Database development",10,"Explain the difference between presence, range, type, length and format checks. Give an example of each for an event record.","Accurate definitions and relevant examples: required event title (presence); capacity 1–500 (range); date field (type); postcode/phone length; date or email pattern (format). Up to 10.","short"),
    q("ccea-dt-u2-q08","Question 8 · Testing","Testing",14,"Create a test plan for the event booking form. Include normal, abnormal and extreme test data, expected outcomes and evidence that should be recorded.","Test cases must cover valid event/date/name/contact, missing required field, invalid email/date, capacity boundary and over-capacity booking; expected result and actual result; pass/fail; evidence/screenshots and correction/retest. Up to 14.","long"),
    q("ccea-dt-u2-q09","Question 9 · Evaluation","Evaluation against user requirements",12,"Explain how the completed website should be evaluated against the original requirements. Describe how feedback could lead to improvements.","Evaluate each requirement with evidence, user testing and measurable criteria; identify met/partly met/not met; gather feedback from representative users; prioritise changes; retest after modification. Up to 12.","long"),
    q("ccea-dt-u2-q10","Question 10 · Copyright and inclusion","Digital development considerations",10,"Discuss the legal and ethical issues involved in publishing photographs, recordings and visitor information on the website.","Copyright/licensing and permission; privacy and consent for identifiable people; lawful handling of personal data; accuracy and accessibility; inclusive design; attribution and secure storage. Up to 10.","long"),
  ],
};

export const CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_4: OriginalMockBlueprint = {
  id: "ccea-gcse-digital-technology-2650-unit-4",
  title: "Unit 4 · Digital Development Concepts (Programming route)",
  qualification: "GCSE", board: "CCEA", subject: "Digital Technology (Programming)",
  specificationCode: "2650/4", specificationReferenceUrl: reference,
  paperNumber: 4, tier: "Not applicable", durationMinutes: 90, maximumMarks: 120,
  topics: ["Contemporary trends in software development", "Digital data", "Digital design principles", "Programming constructs", "Simple error handling", "Testing", "Evaluation against user requirements"],
  questionTypes: ["Algorithm design and tracing", "Data representation calculations", "Programming constructs", "Testing and evaluation", "Extended scenario responses"],
  sourceMaterial: [{ title: "Scenario · Library self-service kiosk", text: "A library wants a self-service kiosk. A visitor enters a membership number, selects an action and confirms a loan or return. The program must validate input, check whether a book is available, update the loan record and display a clear message. Staff need a simple way to review errors and test the system before release." }],
  questions: [
    q("ccea-dt-u4-q01","Question 1 · Number representation","Digital data",12,"Convert 10110110₂ to denary and hexadecimal. Then convert 3A₁₆ to 8-bit binary. Show your working.","10110110₂ = 182₁₀ = B6₁₆; 3A₁₆ = 00111010₂. Award place-value/nibble working and each correct result. Up to 12.","calculation"),
    q("ccea-dt-u4-q02","Question 2 · Data types","Digital data",8,"Choose suitable data types for a membership number, a member's name, a number of books on loan and whether an account is active. Justify each choice.","Membership number may be string if leading zeros/format matter; name string; number of books integer; active Boolean. Credit justified alternatives where appropriate and explain valid operations/constraints. Up to 8.","short"),
    q("ccea-dt-u4-q03","Question 3 · Algorithm design","Digital design principles",14,"Write pseudocode that asks for a membership number, checks that it is not blank, and allows up to three attempts before displaying an error message.","Award input, initialisation, loop/counter, condition for blank input, increment attempts, success exit and final error after three invalid attempts. Accept clear language-independent pseudocode. Up to 14.","long"),
    q("ccea-dt-u4-q04","Question 4 · Trace tables","Programming constructs",10,"A program starts with total = 0 and processes the values 4, 7 and 2. It adds each value to total only when the value is greater than 3. Complete the final total and explain the decisions.","4 and 7 are added; 2 is not. Final total = 11. Award trace and explanation of condition. Up to 10.","calculation"),
    q("ccea-dt-u4-q05","Question 5 · Selection and iteration","Programming constructs",12,"Explain the difference between sequence, selection and iteration. Give a suitable example of each in the library kiosk.","Sequence executes in order; selection chooses a branch based on condition; iteration repeats instructions. Apply examples such as reading input, checking availability, looping through attempts or records. Up to 12.","long"),
    q("ccea-dt-u4-q06","Question 6 · Modular design","Digital design principles",10,"Explain how the kiosk program could be decomposed into modules or functions. Give three suitable modules and describe their responsibilities.","Possible modules: validateMember, checkAvailability, updateLoan, displayMessage, recordError. Explain clear inputs/outputs, reuse, testing and maintainability. Up to 10.","long"),
    q("ccea-dt-u4-q07","Question 7 · Search algorithms","Programming constructs",12,"Describe how a binary search could find a membership record in a sorted list. State why the list must be sorted and give one limitation.","Compare middle item, discard half depending on comparison, repeat; sorted order enables elimination; limitation: sorting/maintaining order costs time, unsuitable for unsorted data without preparation, or less suitable for frequently changing small lists. Up to 12.","long"),
    q("ccea-dt-u4-q08","Question 8 · Error handling","Simple error handling",10,"Identify three possible errors in the kiosk program and explain how validation or error handling could prevent or respond to each.","Examples: blank/invalid membership number, non-numeric quantity, unavailable book, database/network failure, duplicate loan. Appropriate validation, exception handling, user feedback, logging and safe rollback. Up to 10.","long"),
    q("ccea-dt-u4-q09","Question 9 · Testing","Testing",12,"Design a test plan for the membership-number input. Include valid, invalid and boundary test data, expected results and a retest after a correction.","Include known valid number, unknown number, blank input, too short/long, leading zeros, prohibited characters, boundary lengths; expected outcomes, actual result, pass/fail and retest evidence. Up to 12.","long"),
    q("ccea-dt-u4-q10","Question 10 · Evaluation and trends","Evaluation against user requirements",10,"Evaluate two ways a modern software-development approach could improve the kiosk project and identify one risk that the library must manage.","Accept iterative/agile prototyping, version control, modular development, automated tests or user feedback; explain benefits for change, quality or collaboration; risk may include security, privacy, dependency, accessibility or scope creep. Up to 10.","long"),
    q("ccea-dt-u4-q11","Question 11 · Boolean logic","Programming constructs",10,"A kiosk allows a loan only when a member account is active AND the book is available. Construct a truth table for these two conditions and explain the result when the account is inactive but the book is available.","Award for a complete four-row AND truth table: 00→0, 01→0, 10→0, 11→1 (where 1 means true). For inactive account and available book, the expression is false because both conditions are not true. Credit clear identification of inputs/output and correct application. Up to 10.","calculation"),
  ],
};

const makeRouteCore = (route: "multimedia" | "programming"): OriginalMockBlueprint => ({
  ...CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_1,
  id: `ccea-gcse-digital-technology-2650-unit-1-${route}`,
  subject: route === "multimedia" ? "Digital Technology (Multimedia)" : "Digital Technology (Programming)",
  specificationCode: route === "multimedia" ? "2650/1 · Multimedia route" : "2650/1 · Programming route",
  questions: CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_1.questions.map(question => ({
    ...question,
    id: `${question.id}-${route}`,
  })),
});

export const CCEA_GCSE_DIGITAL_TECHNOLOGY_MULTIMEDIA_MOCKS = [
  makeRouteCore("multimedia"),
  CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_2,
];
export const CCEA_GCSE_DIGITAL_TECHNOLOGY_PROGRAMMING_MOCKS = [
  makeRouteCore("programming"),
  CCEA_GCSE_DIGITAL_TECHNOLOGY_UNIT_4,
];
