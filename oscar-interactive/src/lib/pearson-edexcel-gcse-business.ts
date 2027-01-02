import type { OriginalMockBlueprint, OriginalMockQuestion } from "./exam-simulator-mock-papers";

type Item = Omit<OriginalMockQuestion, "id" | "title">;
const sectionATariffs = [1,1,2,2,3,3,4,4,5,5,5];
const sectionBTariffs = [2,3,5,8,12];
const sectionCTariffs = [2,3,5,15];

function buildPaper(paperNumber: 1 | 2, items: Item[], sources: { title: string; text: string }[]): OriginalMockBlueprint {
  const expected = [...sectionATariffs, ...sectionBTariffs, ...sectionCTariffs];
  if (items.length !== expected.length || items.some((item, index) => item.marks !== expected[index])) {
    throw new Error("Pearson Edexcel GCSE Business question tariff mismatch");
  }
  const theme = paperNumber === 1 ? "Theme 1: Investigating small business" : "Theme 2: Building a business";
  const topics = paperNumber === 1
    ? ["Enterprise and entrepreneurship","Spotting a business opportunity","Putting a business idea into practice","Making the business effective","Understanding external influences on business"]
    : ["Growing the business","Making marketing decisions","Making operational decisions","Making financial decisions","Making human resource decisions"];
  return {
    id: "pearson-edexcel-gcse-business-1bs0-paper-" + paperNumber,
    title: "Business · Paper " + paperNumber + ": " + theme,
    qualification: "GCSE", board: "Pearson Edexcel", subject: "Business",
    specificationCode: "1BS0/0" + paperNumber,
    specificationReferenceUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Business/2017/specification-and-sample-assessments/gcse-business-spec-2017.pdf",
    paperNumber, tier: "Not applicable", durationMinutes: 105, maximumMarks: 90, calculatorAllowed: true,
    topics, questionTypes: ["Multiple-choice","Short-answer","Business calculations","Case-study data response","Analysis","Extended evaluation"],
    sourceMaterial: sources,
    questions: items.map((item,index) => ({
      ...item,
      id: "edx-business-p" + paperNumber + "-q" + String(index+1).padStart(2,"0"),
      title: (index < 11 ? "Section A" : index < 16 ? "Section B" : "Section C") + " · Question " + String(index+1).padStart(2,"0"),
    })),
  };
}
const mcq=(topic:string,prompt:string,options:[string,string,string,string],correctAnswerIndex:number):Item=>({topic,type:"mcq",marks:1,prompt,options,correctAnswerIndex,guidance:"Award one mark for the correct option."});
const short=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"short",marks,prompt,guidance});
const calc=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"calculation",marks,prompt,guidance});
const long=(topic:string,marks:number,prompt:string,guidance:string):Item=>({topic,type:"long",marks,prompt,guidance});

const theme1: Item[] = [
  mcq("Enterprise and entrepreneurship","Which term describes the process of identifying and exploiting a business opportunity?",["Entrepreneurship","Delegation","Market segmentation","Globalisation"],0),
  mcq("Spotting a business opportunity","Which is an example of primary market research?",["A government census","A competitor's annual report","A questionnaire completed by potential customers","An industry report"],2),
  short("Enterprise and entrepreneurship",2,"State two characteristics commonly associated with successful entrepreneurs.","Any two relevant characteristics, such as creativity, resilience, calculated risk-taking, initiative or determination."),
  short("Spotting a business opportunity",2,"Explain one reason why a small business might carry out market research before launching a product.","For example, it can identify customer needs and estimate demand, reducing the risk of launching an unwanted product."),
  calc("Putting a business idea into practice",3,"A business sells 80 products for £15 each. Calculate its total revenue.","80 × £15 = £1,200."),
  short("Making the business effective",3,"Explain one benefit to a small business of using quality assurance rather than relying only on final inspection.","Quality is built into each stage, helping prevent defects earlier, reduce waste and maintain customer satisfaction."),
  calc("Putting a business idea into practice",4,"A business has fixed costs of £6,000, a selling price of £20 and variable costs of £8 per unit. Calculate its break-even output.","Contribution = £12; break-even output = £6,000 ÷ £12 = 500 units."),
  short("Understanding external influences on business",4,"Explain two ways an increase in interest rates could affect a small business.","Higher borrowing repayments may raise costs; customers may reduce spending, lowering sales. Credit both developed impacts."),
  calc("Putting a business idea into practice",5,"A business sells 400 units at £25 each. Variable costs are £6,000 and fixed costs are £2,500. Calculate its profit.","Revenue £10,000; total costs £8,500; profit £1,500."),
  long("Spotting a business opportunity",5,"Explain two reasons why a small start-up might choose to operate as a sole trader.","Relevant developed points include simple formation, owner control, keeping profits, privacy and fewer legal reporting requirements; recognise unlimited liability if used as a limitation."),
  long("Making the business effective",5,"Analyse how effective cash-flow management could help a small start-up survive its first year.","Explain timing of cash inflows/outflows, paying suppliers and wages, identifying shortfalls early and arranging finance; link to continuity and survival."),
  short("Putting a business idea into practice",2,"Identify two sources of start-up finance available to a small business.","Any two, such as personal savings, bank loan, overdraft, family/friends, crowdfunding or start-up grant."),
  calc("Putting a business idea into practice",3,"A business buys stock for £2,400 and sells it for £3,600. Calculate the gross profit.","£3,600 − £2,400 = £1,200."),
  long("Making the business effective",5,"Analyse one advantage and one disadvantage of using e-commerce for a small retailer.","Advantage such as wider reach/lower premises costs, developed; disadvantage such as delivery, cyber-security or intense competition, developed."),
  long("Making the business effective",8,"Using the Northstar Prints case study, analyse two factors the owner should consider before outsourcing delivery fulfilment.","Consider the potential for faster and more reliable deliveries, the additional cost per order, reduced direct control, customer experience, provider reliability and the effect on reputation. Apply two developed factors to the case study."),
  long("Spotting a business opportunity",12,"Using the LoopLunch case study, evaluate whether the founder should use a bank loan to finance the launch rather than relying only on personal savings.","Consider the amount and timing of finance, interest and repayments, retaining ownership/control, risk, stock and promotion needs, forecast demand and affordability. Apply to the source and reach a justified conclusion. Indicative self-assessment only."),
  short("Spotting a business opportunity",2,"State two ways a business can segment a consumer market.","Any two, such as age, income, location, lifestyle or buying behaviour."),
  calc("Putting a business idea into practice",3,"A business's sales rise from £40,000 to £46,000. Calculate the percentage increase.","Increase £6,000; percentage increase = 6,000 ÷ 40,000 × 100 = 15%."),
  long("Making the business effective",5,"Analyse how training employees could improve the performance of a small business.","Develop links to skills, productivity, quality, customer service, motivation and reduced errors; apply to a business context."),
  long("Making the business effective",15,"Using the Northstar Prints case study, evaluate whether the business should outsource its delivery fulfilment.","Consider delivery speed and reliability, the provider's expertise, additional cost per order, control over service quality, customer satisfaction, the business's capacity and the risk of depending on an external provider. Apply to Northstar Prints and reach a justified conclusion. Indicative self-assessment only."),
];

const theme2: Item[] = [
  mcq("Growing the business","Which is an example of external growth?",["Opening another branch using retained profit","A merger with another business","Increasing output in the existing factory","Recruiting additional staff"],1),
  mcq("Making marketing decisions","Which element of the marketing mix concerns how a product reaches customers?",["Product","Price","Promotion","Place"],3),
  short("Making operational decisions",2,"State two methods a business could use to improve product quality.","Any two relevant methods, such as quality assurance, quality control, staff training, supplier checks or customer feedback."),
  short("Making human resource decisions",2,"Identify two methods of non-financial motivation.","Any two, such as job rotation, job enrichment, teamworking, recognition or flexible working."),
  calc("Making financial decisions",3,"A business has revenue of £75,000 and total costs of £60,000. Calculate its net profit margin.","Net profit = £15,000; margin = 15,000 ÷ 75,000 × 100 = 20%."),
  short("Making marketing decisions",3,"Explain one reason why a business might use market segmentation when promoting a new product.","It can target customers with shared needs more precisely, making promotion more relevant and potentially cost-effective."),
  calc("Making operational decisions",4,"A business produces 1,200 units using 30 employees. Calculate labour productivity per employee.","1,200 ÷ 30 = 40 units per employee."),
  short("Growing the business",4,"Explain one advantage and one risk of a business expanding by franchising.","Advantage: franchisees provide investment/local knowledge and support faster growth. Risk: less direct control over quality or reputation. Develop both."),
  calc("Making financial decisions",5,"A business has current assets of £36,000 and current liabilities of £24,000. Calculate its current ratio in the form x:1.","36,000 ÷ 24,000 = 1.5:1."),
  long("Making human resource decisions",5,"Analyse how effective recruitment and selection could improve a growing business.","Link suitable skills to productivity, lower errors, customer service and reduced staff turnover; explain cost/time implications."),
  long("Making marketing decisions",5,"Analyse how a business could use the marketing mix to launch a new product in a competitive market.","Consider coordinated product, price, promotion and place decisions; apply to target customers and competitors."),
  short("Making operational decisions",2,"State two possible benefits of holding buffer stock.","Any two: reduce risk of stock-outs, cope with demand fluctuations, protect against supplier delays or maintain production."),
  calc("Making financial decisions",3,"A business's sales revenue is £120,000 and cost of sales is £72,000. Calculate gross profit margin.","Gross profit £48,000; margin = 48,000 ÷ 120,000 × 100 = 40%."),
  long("Growing the business",5,"Analyse one benefit and one drawback of using external finance to fund expansion.","Benefit could be enabling investment without waiting for retained profit; drawback could be interest, repayments, loss of control or security requirements. Develop both."),
  long("Making operational decisions",8,"A growing food producer is considering introducing just-in-time stock management. Analyse two factors it should consider before making the change.","Consider supplier reliability, delivery frequency, storage costs, cash flow, disruption risk, quality and demand predictability; apply to the food producer."),
  long("Making operational decisions",12,"Using the FreshFork case study, evaluate whether the business should invest in the automated packing line.","Consider increased capacity, packing accuracy, delivery performance, labour costs, the £120,000 investment, loan repayments or sharing control with an investor, demand forecasts and the risk of disruption. Apply to FreshFork and reach a justified conclusion. Indicative self-assessment only."),
  short("Making marketing decisions",2,"Identify two methods of promotion a business could use.","Any two, such as social media, advertising, sales promotion, sponsorship, public relations or direct marketing."),
  calc("Making financial decisions",3,"A business has fixed costs of £18,000 and contribution per unit of £6. Calculate its break-even output.","£18,000 ÷ £6 = 3,000 units."),
  long("Making human resource decisions",5,"Analyse how effective communication between managers and employees could improve business performance.","Develop links to clarity, coordination, motivation, fewer mistakes, problem-solving and employee voice."),
  long("Growing the business",15,"A successful regional retailer is considering expanding nationally through opening its own stores or using franchising. Evaluate which option it should choose.","Compare control, investment, speed, local knowledge, consistency, brand reputation, quality and financial risk. Apply to the retailer and reach a justified conclusion. Indicative self-assessment only."),
];

const theme1Sources=[
 {title:"Source Booklet · Case study A: LoopLunch",text:"LoopLunch is a proposed start-up selling reusable lunch containers to commuters and office workers. The founder has identified growing concern about single-use packaging. A survey of 200 local commuters found that 62% regularly buy lunch away from home, and 48% said they would consider a reusable container if it cost less than £18. Three established brands already sell similar products online. LoopLunch plans to sell each container for £16. Its estimated variable cost is £7 per unit and monthly fixed costs are £4,500. The founder has £8,000 of personal savings and is considering a bank loan to fund initial stock and promotion."},
 {title:"Source Booklet · Case study B: Northstar Prints",text:"Northstar Prints is a small family-run company producing personalised stationery. It employs 12 people and sells through its website and two independent retailers. Revenue increased from £180,000 to £210,000 over the last year, but customer complaints about late deliveries have risen. The owner is considering outsourcing delivery fulfilment to a specialist provider. This could improve delivery speed but would increase the cost per order and reduce direct control over the customer experience."}
];
const theme2Sources=[
 {title:"Source Booklet · Case study A: FreshFork",text:"FreshFork is a regional meal-kit business with 45 employees. It has grown rapidly through online subscriptions. Customer numbers increased from 4,000 to 6,500 in one year, but late deliveries and packaging errors have increased. The operations director is considering a new automated packing line costing £120,000. The business could finance this using a bank loan or by bringing in an outside investor. The business currently uses several small suppliers and holds three days of ingredient stock."},
 {title:"Source Booklet · Case study B: UrbanStride",text:"UrbanStride is a sportswear retailer with eight stores and an online shop. It wants to expand into new regions. Its brand is known for sustainable materials and premium customer service. Management is considering opening company-owned stores or franchising the brand. Company-owned stores would give greater control but require significant investment. Franchising could accelerate expansion and use local operators, but the business would need strong training, quality checks and franchise agreements to protect its reputation."}
];
export const PEARSON_EDX_GCSE_BUSINESS_FULL_MOCKS: OriginalMockBlueprint[] = [
 buildPaper(1,theme1,theme1Sources),buildPaper(2,theme2,theme2Sources),
];
