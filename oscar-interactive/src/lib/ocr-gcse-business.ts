import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Item = Omit<OriginalMockQuestion, "id" | "title">;
type Mcq = { topic: string; prompt: string; options: [string,string,string,string]; correctAnswerIndex: number };
const writtenTariffs = [2,2,2,2,3,1,1,7,1,1,2,3,3,3,6,9,6,5,3,3];

function makeQuestions(prefix: string, mcqs: Mcq[], written: Item[]): OriginalMockQuestion[] {
  if (mcqs.length !== 15 || written.length !== writtenTariffs.length || written.some((q,i) => q.marks !== writtenTariffs[i])) {
    throw new Error("OCR GCSE Business question tariff mismatch");
  }
  return [
    ...mcqs.map((q,i) => ({
      id: prefix+"-a"+String(i+1).padStart(2,"0"),
      title: "Section A · Multiple choice · Question "+(i+1),
      topic:q.topic,type:"mcq" as const,marks:1,prompt:q.prompt,options:q.options,correctAnswerIndex:q.correctAnswerIndex,
      guidance:"Award one mark for the single correct option.",
    })),
    ...written.map((q,i) => ({
      ...q,id:prefix+"-b"+String(i+1).padStart(2,"0"),
      title:"Section B · Stimulus response · Question "+(i+1),
    })),
  ];
}
function paper(paperNumber:1|2,title:string,topics:string[],mcqs:Mcq[],written:Item[],sources:{title:string;text:string}[]):OriginalMockBlueprint {
  return {
    id:"ocr-gcse-business-j204-paper-"+paperNumber,title:"Business · Paper "+paperNumber+": "+title,
    qualification:"GCSE",board:"OCR",subject:"Business",specificationCode:"J204/0"+paperNumber,
    specificationReferenceUrl:"https://www.ocr.org.uk/qualifications/gcse/business-j204-from-2017/specification-at-a-glance/",
    paperNumber,tier:"Not applicable",durationMinutes:90,maximumMarks:80,calculatorAllowed:true,
    topics,questionTypes:["Multiple-choice","Short-answer","Business calculations","Stimulus-based response","Analysis","Evaluation and recommendation"],
    sourceMaterial:sources,questions:makeQuestions("ocr-business-p"+paperNumber,mcqs,written),
  };
}
const m=(topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number):Mcq=>({topic,prompt,options,correctAnswerIndex});
const s=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"short",marks,prompt,guidance});
const c=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"calculation",marks,prompt,guidance});
const l=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"long",marks,prompt,guidance});

const p1Mcq:Mcq[]=[
m("Business activity","Which of these is a primary sector business activity?",["Manufacturing furniture","Extracting timber","Selling furniture","Delivering furniture"],1),
m("Business activity","Which is a benefit of a private limited company?",["Shares can be sold to the general public","Owners have limited liability","There are no legal requirements","Owners are personally liable for all debts"],1),
m("Business activity","Which stakeholder is most likely to be interested in receiving loan repayments?",["Employees","Customers","Lenders","Local residents"],2),
m("Business activity","What is meant by added value?",["Total revenue minus all costs","Selling price minus the cost of bought-in materials and components","Profit after tax","The number of products sold"],1),
m("Business activity","Which is an example of organic growth?",["A merger with a competitor","Taking over a supplier","Opening a new store using retained profit","Buying a franchisee"],2),
m("Marketing","Which is primary market research?",["A questionnaire completed by potential customers","A government population report","A competitor's website","An industry research report"],0),
m("Marketing","What is market segmentation?",["Selling one product at one price","Dividing customers into groups with similar characteristics","Increasing production capacity","Reducing the number of suppliers"],1),
m("Marketing","Which element of the marketing mix concerns product distribution?",["Product","Price","Promotion","Place"],3),
m("Marketing","Which is most likely to be a benefit of a strong brand?",["Higher customer loyalty","Guaranteed lower costs","No competition","No need for promotion"],0),
m("Marketing","A product in the maturity stage of its life cycle is most likely to have:",["No sales","Rapidly rising sales from launch","High and relatively stable sales","Been withdrawn from the market"],2),
m("People","Which document outlines the tasks and responsibilities of a job?",["Person specification","Job description","Employment contract","Training plan"],1),
m("People","Which is an example of non-financial motivation?",["Piece-rate pay","Commission","Job enrichment","Bonus"],2),
m("People","What is induction training designed to do?",["Prepare a business for expansion","Introduce a new employee to the organisation and role","Replace all external recruitment","Set the selling price"],1),
m("People","Which communication method is most likely to provide a permanent written record?",["Telephone call","Face-to-face discussion","Email","Informal conversation"],2),
m("Business activity","A business has sales revenue of £20,000 and cost of sales of £12,000. What is its gross profit?",["£8,000","£12,000","£20,000","£32,000"],0),
];
const p1Written:Item[]=[
s("Business activity",2,"State two characteristics of an entrepreneur.","Any two valid characteristics, such as creativity, resilience, initiative, determination or calculated risk-taking."),
s("Business activity",2,"Explain one reason why a business might set a growth objective.","For example, growth may increase market share, revenue or economies of scale; develop the link."),
s("Business activity",2,"Identify two possible sources of finance for a new small business.","Any two valid sources, such as personal savings, bank loan, overdraft, crowdfunding or retained profit."),
s("Marketing",2,"State two methods a business could use to collect primary market research.","Any two, such as questionnaires, interviews, focus groups or observation."),
s("Marketing",3,"Explain one benefit of targeting a specific market segment.","Develop how a tailored product or promotion can meet the group's needs and improve conversion or customer loyalty."),
s("People",1,"Identify one item normally included in a person specification.","A required qualification, skill, experience or personal attribute."),
s("People",1,"State one example of an internal recruitment method.","Promotion, internal vacancy notice, transfer or internal application."),
l("Business activity",7,"Using the GlowBikes stimulus, analyse how producing a more distinctive product could help the business compete with larger bicycle retailers.","Apply to its specialist bicycle design. Develop links to differentiation, customer willingness to pay, loyalty, reduced direct price competition and costs or imitation."),
s("Marketing",1,"Identify one method of sales promotion.","For example, a discount, coupon, loyalty scheme or buy-one-get-one-free offer."),
s("People",1,"State one possible disadvantage of high employee turnover.","Recruitment and training costs, loss of experience, lower morale or disruption."),
s("People",2,"Explain one benefit to BentoBox of providing staff training.","Link improved skills to service speed, food safety, product quality, customer satisfaction or fewer mistakes."),
c("Marketing",3,"BentoBox sells 240 lunch boxes at £6 each. Calculate its total revenue.","240 × £6 = £1,440."),
l("People",3,"Analyse one way flexible working could help BentoBox recruit employees.","Link flexibility to a wider applicant pool, work-life balance, retention or covering peak demand."),
l("Business activity",3,"Explain one advantage to ShirtStudio of operating as a private limited company.","Limited liability, continuity or ability to raise share capital privately; explain the impact on owners/business."),
l("Business activity",6,"Using the ShirtStudio business plan, analyse two factors the owners should consider before expanding production.","Consider demand forecasts, finance, premises, machinery, staff, capacity, cash flow and operational risk; develop two source-applied chains."),
l("Business activity",9,"Evaluate whether ShirtStudio should use a bank loan to finance its proposed expansion.","Consider access to funds, interest and repayments, retaining ownership/control, cash-flow risk, expected returns and alternatives. Apply to the plan and reach a supported judgement. This is an indicative self-assessment guide, not an OCR mark scheme."),
l("Marketing",6,"Using the GlowBikes stimulus, analyse how two elements of the marketing mix could help it attract its target customers.","Choose two from product, price, place and promotion. Explain each with clear application to the specialist bicycle market."),
l("People",5,"Analyse how effective communication between managers and employees could improve business performance.","Develop links to clarity, coordination, motivation, fewer errors, feedback and problem-solving."),
c("Marketing",3,"A product's price falls from £50 to £42. Calculate the percentage decrease.","Decrease £8; £8 ÷ £50 × 100 = 16%."),
l("People",3,"Recommend one suitable method of training for a newly recruited BentoBox employee.","Make a supported choice such as induction or on-the-job training; explain suitability for food hygiene, service routines and customer care."),
];

const p2Mcq:Mcq[]=[
m("Operations","Which is an example of batch production?",["One unique product made to order","A set quantity of products made together","A continuous flow of identical products","A product made by the customer"],1),
m("Operations","Which is a benefit of quality assurance?",["Problems are only found after delivery","Quality is built into each stage of production","It removes the need for suppliers","It guarantees zero defects"],1),
m("Operations","What is meant by just-in-time stock control?",["Holding large quantities of all stock","Ordering stock only when it is needed","Buying stock once a year","Selling stock below cost"],1),
m("Operations","Which factor is most important when choosing a supplier for a time-critical component?",["Reliability of delivery","Colour of the supplier's logo","Number of social media followers","Distance from the nearest competitor"],0),
m("Finance","Which statement best describes cash flow?",["The difference between assets and liabilities","Money entering and leaving a business over time","The total value of stock held","Profit after tax"],1),
m("Finance","Which is a fixed cost?",["Raw materials per unit","Packaging per unit","Monthly rent","Sales commission per unit"],2),
m("Finance","A business has revenue of £10,000 and total costs of £7,500. What is its profit?",["£2,500","£7,500","£10,000","£17,500"],0),
m("Finance","Which source of finance is usually repaid with interest?",["Owner's share capital","Bank loan","Retained profit","Sale of an old asset"],1),
m("Finance","What is the break-even point?",["Where revenue equals total costs","Where fixed costs equal variable costs","Where cash flow is always positive","Where sales revenue is zero"],0),
m("Influences on business","Which is an example of an external influence?",["A manager's leadership style","Employee absence","A change in VAT","A firm's production layout"],2),
m("Influences on business","What is meant by globalisation?",["A business selling only locally","Increasing connections and interdependence between countries","A reduction in international trade","A business employing only domestic workers"],1),
m("Influences on business","Which is a possible benefit of ethical sourcing?",["Guaranteed lowest purchase price","Improved reputation among concerned customers","No need to monitor suppliers","Removal of all business risks"],1),
m("Interdependent nature of business","A shortage of raw materials is most likely to affect:",["Only the marketing department","Only shareholders","Production, costs and customer delivery","Only the business logo"],2),
m("Finance","A business has current assets of £18,000 and current liabilities of £12,000. What is its current ratio?",["0.67:1","1.5:1","6:1","30:1"],1),
m("Operations","Which is most likely to reduce waste in production?",["Ignoring defects","Improving quality control and staff training","Increasing unnecessary stock","Reducing supplier communication"],1),
];
const p2Written:Item[]=[
s("Operations",2,"State two methods a business could use to improve quality.","Any two valid methods, such as quality assurance, quality control, staff training, supplier checks or customer feedback."),
s("Operations",2,"Explain one reason why a business might use just-in-time stock control.","It can reduce storage costs and cash tied up in inventory; recognise the risk of supplier delays."),
s("Finance",2,"Identify two possible short-term sources of finance.","Any two, such as overdraft, trade credit, short-term loan or delaying payments within agreed terms."),
s("Influences on business",2,"State two ways an increase in interest rates could affect a business.","Higher borrowing costs and reduced consumer spending are valid examples."),
s("Operations",3,"Explain one benefit to FreshFoods of using quality assurance.","Explain how checking each stage can prevent defects, reduce waste and protect reputation/customer satisfaction."),
s("Finance",1,"Identify one example of a current asset.","Cash, inventory, trade receivables or short-term investments."),
s("Operations",1,"State one possible advantage of using a specialist supplier.","Expertise, quality, reliability or economies of scale."),
l("Operations",7,"Using the FreshFoods stimulus, analyse how a disruption to ingredient deliveries could affect the business.","Apply to production and delivery commitments. Develop chains through shortages, idle capacity, higher costs, lost sales, customer dissatisfaction and reputation."),
s("Influences on business",1,"Identify one way a business could reduce its environmental impact.","For example, reduce packaging, energy use, waste or transport emissions."),
s("Finance",1,"State one item included in a cash-flow forecast.","Cash inflows, cash outflows or opening/closing balance for a period."),
s("Finance",2,"Explain one reason why a profitable business may still experience cash-flow problems.","Profit is not the same as cash; delayed customer payments or large short-term outflows can create a timing shortfall."),
c("Finance",3,"PixelPrint has opening cash of £2,000, inflows of £7,500 and outflows of £8,200. Calculate its closing cash balance.","£2,000 + £7,500 − £8,200 = £1,300."),
l("Finance",3,"Analyse one way PixelPrint could improve its cash flow without increasing sales.","For example, faster debt collection, negotiating supplier credit, reducing inventory or controlling expenses; explain the timing impact."),
l("Operations",3,"Explain one benefit of using technology in a production process.","Could increase speed, consistency, capacity, accuracy or reduce unit costs; develop one link."),
l("Finance",6,"Using the PixelPrint data, analyse two ways the business could respond to a forecast cash-flow shortage.","Consider reducing/deferring outflows, faster receivables, overdraft, negotiating credit or delaying investment; explain consequences and risks."),
l("Finance",9,"Using the PixelPrint and GreenTech stimuli, evaluate whether a bank loan is an appropriate way to finance investment in more efficient equipment.","Consider cost savings, productivity, environmental impact, interest, repayments, cash-flow risk, investment horizon and alternative finance. Apply to both sources and reach a supported judgement. This is an indicative self-assessment guide, not an OCR mark scheme."),
l("Influences on business",6,"Using the GreenTech stimulus, analyse two ways changes in exchange rates could affect the business.","Develop effects on import costs, export competitiveness, pricing, profit margins and uncertainty; apply to the source."),
l("Operations",5,"Analyse how closer supplier relationships could improve the reliability of a business's operations.","Develop links to communication, quality, delivery schedules, problem-solving, continuity and possible dependence."),
c("Finance",3,"A business's revenue is £80,000 and its cost of sales is £52,000. Calculate gross profit.","£80,000 − £52,000 = £28,000."),
l("Interdependent nature of business",3,"Recommend one action GreenTech should take to reduce the environmental impact of its supply chain.","Make a supported recommendation such as supplier standards, local sourcing, efficient transport or lower-carbon materials; explain feasibility and impact."),
];

const p1Sources=[
{title:"Stimulus 1 · GlowBikes",text:"GlowBikes is a small business that designs and assembles specialist bicycles for commuters and recreational cyclists. It employs 14 people and sells through its website and two independent retailers. A survey of 150 potential customers found that 60% value durability and repairability, while 35% would pay more for a bicycle designed for easier maintenance. Two large national retailers have recently launched low-priced commuter ranges. GlowBikes is considering introducing a modular bicycle with replaceable components. The new design would increase unit costs by £35 but could help the business stand out."},
{title:"Stimulus 2 · BentoBox",text:"BentoBox is a small lunch business with two outlets near office districts. It employs 18 people, many on part-time contracts. Customer numbers rise sharply between 11:30 and 14:00. The owner has received complaints about queues and inconsistent service. BentoBox is considering introducing a short induction programme and recruiting two additional part-time employees. The owner is concerned about training time and wage costs."},
{title:"Stimulus 3 · ShirtStudio business plan",text:"ShirtStudio is a private limited company owned by two friends. It produces printed clothing from a small rented workshop. The owners want to buy a second printing machine and move to larger premises. They have forecast increased demand following interest from a local sports club and two schools. The plan includes a bank loan, recruitment of one production worker and a new online promotion campaign. The owners have not yet included a detailed cash-flow forecast or a comparison of alternative suppliers."}
];
const p2Sources=[
{title:"Stimulus 1 · FreshFoods",text:"FreshFoods manufactures chilled ready meals for independent supermarkets. It employs 42 people and buys ingredients from several suppliers. A recent delivery delay meant that one production line operated below capacity for two days. The business holds only a small amount of chilled stock because storage is expensive. Its operations manager is considering changing supplier arrangements and introducing more detailed quality checks."},
{title:"Stimulus 2 · PixelPrint financial information",text:"PixelPrint is a small printing business. Its opening cash balance for April was £2,000. Forecast cash inflows were £7,500 and forecast cash outflows were £8,200. The owner is considering purchasing a more energy-efficient printer. The printer would cost £9,000 and is expected to reduce electricity and maintenance costs, but the business has limited cash reserves and several customers pay invoices after 30 days."},
{title:"Stimulus 3 · GreenTech",text:"GreenTech imports electronic components and assembles energy-monitoring devices in the UK. It sells to domestic customers and exports a small proportion of its output. Some components are purchased in US dollars. The business is under pressure to reduce packaging and transport emissions. Management is considering sourcing more components from a closer supplier, although the quoted unit price is higher. The business believes customers may value stronger environmental credentials."}
];
export const OCR_GCSE_BUSINESS_FULL_MOCKS:OriginalMockBlueprint[]=[
paper(1,"Business activity, marketing and people",["Business activity","Marketing","People"],p1Mcq,p1Written,p1Sources),
paper(2,"Operations, finance and influences on business",["Operations","Finance","Influences on business","The interdependent nature of business"],p2Mcq,p2Written,p2Sources),
];
