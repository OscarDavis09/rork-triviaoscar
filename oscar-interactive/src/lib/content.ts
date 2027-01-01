// Editable site content: defaults live here in code; owner edits made on the hidden /edit page
// are stored on the server and merged over these defaults.
export type MetricSet = { stb: number; mtro: number; arbb: number };
export type StatItem = { label: string; value: string; sub: string };
export type TableRow = { label: string; stb: string; mtro: string; arbb: string };
export type RecItem = { title: string; body: string };

export type ContentJsonValue = string | number | boolean | null | ContentJsonValue[] | { [key: string]: ContentJsonValue };

export type SiteContentData = {
  hubTriviaSummary: string;
  hubExamRaceSummary: string;
  examRaceCopy: Record<string, string>;
  examRaceQuestionBanks?: { [key: string]: ContentJsonValue };
  examRaceGeneralQuestions?: ContentJsonValue[];
  examRaceQuestionBanksVersion?: number;
  hubBankSummary: string;
  homeHeroIntro: string;
  homeProjectsIntro: string;
  comingSoonText: string;
  aboutPara1: string;
  aboutPara2Before: string;
  aboutPara2After: string;
  aboutBankBefore: string;
  aboutBankAfter: string;
  aboutRaceProject: string;
  heroIntro: string;
  verdict: string;
  stats: StatItem[];
  deepPara1: string;
  deepPara2: string;
  aimingPara: string;
  targetValues: string[];
  risks: string[];
  metroParas: string[];
  arbbParas: string[];
  recs: RecItem[];
  metrics: { nim: MetricSet; cir: MetricSet; cet1: MetricSet };
  table: TableRow[];
  triviaContent: { [key: string]: ContentJsonValue };
  homeCopy: { [key: string]: ContentJsonValue };
  bankCopy: { [key: string]: ContentJsonValue };
};

export const DEFAULT_CONTENT: SiteContentData = {
  hubTriviaSummary:
    "A game-show trivia night hosted by Oscar the owl. Race the 15-second clock, build a streak, and learn something from the explanation after every answer — across Classic, Endless, Survival and a Daily Challenge.",
  hubExamRaceSummary:
    "Think fast, answer accurately and race against 19 simulated rivals. Choose GCSE or A-level, pick a subject and compete in a timed quiz. Every question includes an explanation to help you learn as you play.",
  examRaceCopy: {
    backLink: "← Back to projects", title: "EXAM RACE", tagline: "20 competitors. Up to 10 questions. One winner. Can you beat all 19 practice rivals?",
    bankHeading: "Board-specific bank development", chooseSubject: "Choose your subject", rivalsHeading: "Your practice rivals", rivalsCount: "You + 19 computer rivals", practiceNote: "Practice mode · computer-controlled opponents, not live players",
    startButton: "START THE RACE →", raceRules: "10 questions per race · 30 seconds each · No repeats until your selected bank has been exhausted",
    score: "Your score", streak: "Current streak", time: "Time available", reviewHeading: "Review your answers", reviewNote: "Every question includes the correct answer and an explanation.", leaderboard: "Final leaderboard", retryButton: "RETRY MISSED QUESTIONS →", raceAgain: "RACE AGAIN →",
    correct: "CORRECT", incorrect: "INCORRECT", skipped: "SKIPPED", timedOut: "TIME UP", yourAnswer: "Your answer:", correctAnswer: "Correct answer:", accuracy: "Accuracy", bestStreak: "Best streak", averageTime: "Average answer time", backToSetup: "Back to setup",
    catalogCompletedSuffix: "eligible combinations completed", catalogRemaining: "eligible combinations still need specification review and question writing.", catalogNotOffered: "tracked combinations are currently marked as not offered by their board.",
    catalogProgressAria: "Tracked Exam Race combinations with completed question banks", qualificationConfirmed: "Qualification codes confirmed so far:", qualificationSuffix: "combinations. This is separate from completed question banks.",
    verifiedBankTemplate: "Board-specific practice questions · {board} {qualification} {subject}. Original revision material, not official exam-board questions.", onlyCompletedBanks: "Only completed, checked banks will unlock as board-specific practice.", generalRevisionLabel: "General revision", noAnswerSubmitted: "No answer submitted", skippedAnswer: "Skipped",
    englishLanguage1EN0: "English Language (1EN0)", englishLanguage1EN2: "English Language 2.0 (1EN2)",
    legacyWjecGcseEnglishNote: "Legacy WJEC course (3700QS/3720QS). New Year 10 cohorts from September 2025 use the combined English Language and Literature qualification 3750QS/3750QD; cohorts from September 2026 use 3755QD/3755QS. Check your entry code before practising.",
    wjecGcseScienceUnit3Note: "WJEC updated its separate-science GCSE specifications with a new Unit 3 scientific-enquiry/practical assessment for teaching from September 2026. This bank is theory revision and does not yet cover that Unit 3; check your course version.",
    gcseLabel: "GCSE", aLevelLabel: "A-level",
    subjectMaths: "Maths", subjectEnglishLanguage: "English Language", subjectEnglishLiterature: "English Literature",
    subjectBiology: "Biology", subjectChemistry: "Chemistry", subjectPhysics: "Physics",
    boardAQA: "AQA", boardPearsonEdexcel: "Pearson Edexcel", boardOCR: "OCR", boardWJEC: "WJEC", boardEduqas: "Eduqas", boardCCEA: "CCEA",
    bankHeaderTemplate: "{qualification} · {subject} · {board} {specification}",
    generalRevisionTemplate: "{qualification} · {subject} · {general}",
    examBoardLabel: "Exam board", specificationLabel: "Specification", tierLabel: "Exam tier", foundationTier: "Foundation", higherTier: "Higher",
    generalBankNote: "General revision practice for now. This selection's board-specific question bank is still being built and will not be presented as exam-board-verified.",
    youLabel: "YOU", questionsLeftBoard: "unseen questions left", allBoardQuestionsDone: "questions completed · fresh shuffled cycle ready", questionsLeftGeneral: "unseen general revision questions left",
    allQuestionsDone: "questions completed · fresh shuffled cycle ready", nextRaceLabel: "Next race:", questionWord: "question", questionPlural: "questions",
    questionLabel: "Question", questionOf: "of", skipButton: "SKIP THIS QUESTION",
    feedbackTimeUp: "Time is up. Take a look at the explanation.", feedbackSkipped: "Question skipped. Take a look at the explanation.",
    feedbackCorrect: "Correct! Great work.", feedbackIncorrect: "Not quite. Keep going!", pointsEarned: "points earned",
    pointsBase: "base", pointsSpeed: "speed bonus", pointsStreak: "streak bonus",
    noPoints: "No points for this question. Your streak resets, but your total score is not reduced.",
    skillFocus: "Skill focus:", seeResults: "SEE MY RESULTS →", nextQuestionButton: "NEXT QUESTION →",
    raceComplete: "RACE COMPLETE!", outOfPlayers: "out of 20 players", pointsLabel: "points",
    youGot: "You got", outOf: "out of", questionsCorrectAndBeat: "questions correct and beat", rivalsLabel: "rivals.",
    toRevisit: "to revisit", footerLine: "Exam Race · Interactive Education · GCSE and A-level revision",
    retrySingular: "RETRY MISSED QUESTION →", retryPlural: "RETRY MISSED QUESTIONS →"
  },
  hubBankSummary:
    "An independent review of three small listed UK banks — Secure Trust, Metro and Arbuthnot — compared on margin, costs, capital and returns. Includes a Secure Trust deep dive, five recommendations, a what-if profitability tool and linked sources for every figure.",
  homeHeroIntro:
    "Interactive Education brings together interactive games, learning experiences and independent projects. Explore each one below and jump straight in — no downloads or accounts needed.",
  homeProjectsIntro:
    "A short summary on every box — press a box, or its button, to jump in.",
  comingSoonText:
    "Something new is in the works at Interactive Education. When it’s ready, it will get its own box right here — a short summary up top, and a button to jump straight in.",
  aboutPara1:
    "Interactive Education is an independent project creating short games and interactive experiences for the web. This page is the one place to find them all: every project gets its own box above, with a brief summary and a button to jump in.",
  aboutPara2Before:
    "Everything runs in your browser on a phone, tablet or computer — no downloads, no accounts and no fuss. The first project in the collection is",
  aboutPara2After:
    ", a timed trivia game hosted by Oscar the owl, and new projects will join it here as they are ready. Bookmark interactiveeducation.org and you’ll always know where to find what’s new.",
  aboutBankBefore:
    "Interactive Education is not only games. It also publishes independent research — most recently",
  aboutBankAfter:
    ", a close look at three small listed UK banks — Secure Trust, Metro and Arbuthnot — compared on margin, costs, capital and returns, with a source linked for every figure. It is analysis of published information, not financial advice, and it sits in its own box above like everything else here.",
  aboutRaceProject: "",
  heroIntro:
    "Three small listed UK banks, one deep dive. Secure Trust Bank earns like a specialist and spends like a big bank; Metro Bank is trying to sell itself at exactly the moment its turnaround starts to show; Arbuthnot is safe, private — and expensive to run. Here is the evidence, in plain English.",
  verdict:
    "Secure Trust Bank is the strongest of the three today. In 2025 it turned a 4.7% margin and a 45.2% cost-to-income ratio into a 14.3% return on equity, then simplified itself by selling its vehicle-finance business. Its question is whether lending can grow about 10% a year without bad loans rising. Metro Bank has the cheapest deposits and a credible path to much higher returns, but it has opened a formal sale process, so its future is uncertain by choice. Arbuthnot is solidly capitalised, yet an 87% cost-to-income ratio leaves it little room when rates fall.",
  stats: [
    { label: "Return on average equity", value: "14.3%", sub: "2025, continuing" },
    { label: "Net interest margin", value: "4.7%", sub: "Held despite falling rates" },
    { label: "Cost-to-income ratio", value: "45.2%", sub: "Down from 47.4%" },
    { label: "CET1 capital ratio", value: "12.9%", sub: "14.7% pro forma after sale*" },
  ],
  deepPara1:
    "Secure Trust lends where big banks often will not. Retail Finance (the V12 business) provides point-of-sale credit so customers can buy furniture, kitchens and appliances in instalments — new business there grew to a 15.5% market share in 2025. Business Finance lends against property (real-estate finance up 9.4%) and to businesses through commercial finance. A savings division gathers the deposits: £3.5 billion by the end of 2025, up 8.2% in a year.",
  deepPara2:
    "The standout decision of 2025 was leaving consumer vehicle finance. The bank stopped new lending, sold the business (completed 25 February 2026), released capital, and cut costs. By June 2026 CET1 had risen to 14.3%, net lending was £3.5 billion (+4.9% in the half year), adjusted profit before tax was £31.3m (+9.4%), and a £10m share buyback was under way. Cost savings were running at about £15m a year. New retail partners signed in 2026 include Magnet and Centrica British Gas, and Retail Finance app registrations passed 660,000.",
  aimingPara:
    "First-half 2026 evidence is encouraging but not finished: lending grew, the risk-adjusted margin held at 4.2%, and the cost of risk eased to 0.9%. October 2026 trading news said the bank was on track for its full-year guidance and its 2028 targets. The honest caveat: the adjusted cost-to-income ratio ticked up to 46.5% in the half year, against 45.5% a year earlier — savings are arriving, but income needs to do the heavy lifting.",
  targetValues: ["c. 10% a year", "Above 16%", "35–40% ambition", "c. 13.0%"],
  risks: [
    "Bad loans rose in 2025. Cost of risk went from 0.8% to 1.0%, driven by three specific cases in Business Finance and normalising retail charges. Growth must not repeat this.",
    "Consumer credit is cyclical. Retail Finance lends to households; in a downturn, arrears rise first and margins come second.",
    "Property exposure. Real-estate finance is the fastest-growing book, so a weak property market would be felt quickly.",
    "Rate pressure. Holding a 4.7% margin while base rates fall needs pricing discipline every quarter, not one good year.",
  ],
  metroParas: [
    "Metro finally made real money in 2025: underlying profit before tax of £98m, its highest yet, with return on tangible equity up to 6.4%. The engine is balance-sheet rotation — shrinking low-yield run-off books and growing corporate, commercial, SME and specialist mortgage lending. By Q3 2026 target lending was up 37% year on year at £6.6bn, exit margin reached 3.45%, and management says it has the lowest cost of deposits of any UK high-street bank.",
    "Then, on 12 November 2026, the board opened a formal sale process with Morgan Stanley while continuing the standalone plan — guidance of above 13% RoTE in Q4 2026, 15% in 2027 and 18% in 2028 was reaffirmed a week earlier. No offer is guaranteed. For a business reader the lesson is timing: the sale process begins when results improve, not when they recover fully.",
  ],
  arbbParas: [
    "Arbuthnot Latham is a private bank for wealthy clients, plus a leasing business, inside a listed group. Its 4.7% average margin looks strong until costs enter: £147.2m of operating expenses against £169.5m of operating income is an 86.9% cost-to-income ratio, and profit before tax fell from £35.1m to £24.2m in 2025 as Bank Rate cuts squeezed lending income.",
    "Its defence is balance-sheet prudence: a 13.3% CET1 ratio and £1.42bn of surplus liquidity, with excess cash parked in short-dated gilts to delay the effect of rate cuts by three to twelve months. Safe, certainly — but safety that earns little is a strategic choice, not an accident. Its dividend rose even as profit fell.",
  ],
  recs: [
    { title: "Put surplus capital to work — visibly.", body: "With CET1 around 14% against a c.13% ambition, the buyback already under way is the right tool. Keep returning capital shareholders do not need for 10% lending growth, rather than hoarding a buffer that drags returns." },
    { title: "Grow at the speed credit quality allows.", body: "The 2025 cost-of-risk rise came from three Business Finance cases. Approve growth market by market, publish segment-level arrears, and be willing to slow a product whose losses move first." },
    { title: "Make the savings permanent.", body: "About £15m of annual savings should show up as a falling cost-to-income ratio by 2027 (guidance: c.47% for 2026, ambition 35–40% medium term). If the ratio stalls near 46%, the strategy story weakens." },
    { title: "Defend the risk-adjusted margin, not just the margin.", body: "Price for expected losses as rates fall. A stable 4.2% risk-adjusted margin with low losses beats a higher headline margin that arrives with impairments a year later." },
    { title: "Report the rewired bank clearly.", body: "With vehicle finance gone, segment disclosure for Retail Finance, Business Finance and Savings should let an outsider track growth, margin and losses per division every half year. Clarity is cheap credibility." },
  ],
  metrics: {
    nim: { stb: 4.7, mtro: 2.98, arbb: 4.7 },
    cir: { stb: 45.2, mtro: 72.5, arbb: 86.9 },
    cet1: { stb: 12.9, mtro: 12.5, arbb: 13.3 },
  },
  bankCopy: {
    brand: "Interactive Education", returnMain: "Return to main page", eyebrow: "Interactive Education · Business research",
    pageTitle: "Small banks, big questions", metaLine: "Independent analysis · December 2026 · Figures from the banks own published results · Not investment advice",
    verdictHeading: "The verdict in 30 seconds", deepDiveLabel: "The deep dive",
    stbHeading: "Secure Trust Bank: narrower, cheaper, more profitable", proFormaNote: "*Pro forma for the Consumer Vehicle Finance sale, which completed on 25 February 2026. By 30 June 2026 the CET1 ratio was 14.3%.",
    whatItDoesHeading: "What it does", bigChangeHeading: "The big change: simpler and better capitalised",
    aimsHeading: "What it is aiming for", targetColumn: "Medium-term target", goalColumn: "Goal",
    targetLendingGrowth: "Net lending growth", targetRoae: "Return on average equity", targetCir: "Cost-to-income ratio", targetCet1: "CET1 ratio",
    risksHeading: "The risks to watch", compareHeading: "How the three compare",
    compareIntro: "Different banks slice their numbers differently — Secure Trust reports continuing business, Metro reports underlying figures — so treat this as a guide and follow the source links. One pattern is clear: margin is not efficiency. Arbuthnot earns the same 4.7% margin as Secure Trust but spends far more of each pound it makes.",
    tableDate: "FY2025 (year to 31 Dec 2025)", stbName: "Secure Trust", metroName: "Metro Bank", arbuthnotName: "Arbuthnot",
    tableFootnote: "*Arbuthnot reported £1.42bn of liquidity above its regulatory minimum at the end of 2025 — a strength, but also money not lent to customers.",
    metroHeading: "Metro Bank: turnaround, then a sale process", arbuthnotHeading: "Arbuthnot: private, safe, and costly",
    whatIfHeading: "Try it yourself: what makes a bank profitable?",
    whatIfIntro: "A bank makes money three ways: charge more for loans than deposits cost (margin), spend less (cost-to-income), and lose less to bad loans (cost of risk). Drag the sliders — the defaults are roughly Secure Trust in 2025.",
    miniGamesHeading: "Play the numbers: four mini-games",
    miniGamesIntro: "Reading a bank review is one thing; making the calls yourself is another. Each game below uses the real 2025 figures from the comparison above — no tricks, just the trade-offs the banks actually face.",
    recommendationsHeading: "Recommendations for Secure Trust Bank", sourcesHeading: "Sources",
    sourcesIntro: "Every figure above comes from these published documents. Definitions differ by bank (continuing vs underlying vs adjusted), which the charts and table flag. Figures are as reported; ratios calculated from reported income and expenses are marked as such.",
    closingDisclaimer: "Interactive Education is an independent research project. This review is analysis of published information, not investment advice, and is not affiliated with any bank mentioned.",
    footerLine: "Interactive Education · Small banks, big questions · December 2026", footerLink: "interactiveeducation.org",
    chartNimTitle: "Net interest margin", chartNimNote: "FY2025. STB continuing business; Arbuthnot average margin.",
    chartCirTitle: "Cost-to-income ratio", chartCirNote: "FY2025 for STB and Arbuthnot (calculated). Metro bar shows the midpoint of its 70–75% guidance for 2026. Lower is better.",
    chartCet1Title: "CET1 capital ratio", chartCet1Note: "31 December 2025. Higher means a bigger capital buffer.",
    toolBookLabel: "Lending book (£ billion)", toolNimLabel: "Net interest margin", toolCirLabel: "Cost-to-income ratio",
    toolCorLabel: "Cost of risk (bad loans)", toolGrowthLabel: "Annual lending growth",
    toolIncome: "Income (margin + fees)", toolCosts: "Operating costs", toolImpairments: "Impairments", toolProfit: "Profit before tax",
    toolGrowthSentence: "At", toolGrowthTail: "annual growth the book reaches about", toolGrowthEnd: "in three years.",
    toolRule: "A useful rule of thumb: every", toolRuleMiddle: "of margin on a", toolRuleEnd: "book is worth about", toolRuleTail: "of yearly profit before tax — if the loans stay good.",
    toolDisclaimer: "Illustrative only. It assumes fee income of 0.6% of lending and that costs, margin and losses move exactly as you set them. Real banks also hold treasury assets, other income and one-off items. It is a thinking tool, not a forecast.",
    gameQuizTitle: "Quiz: how well do you know these banks?",
    gameQuizBlurb: "Six questions drawn from the review. Every answer comes with the evidence, so you learn even when you guess.",
    gamePodiumTitle: "Who wins on each measure?",
    gamePodiumBlurb: "One metric at a time: guess which bank leads, then see the real bar. Five rounds, from margin to bad-loan charges.",
    gamePoundTitle: "Follow the pound",
    gamePoundBlurb: "Every £1 a bank earns is split three ways: running costs, bad-loan charges and profit. Switch banks and watch the balance shift.",
    gameRunTitle: "Run your own bank for a year",
    gameRunBlurb: "Four quarters, four decisions. Grow the book, defend the margin, or protect the capital — and see where the year ends.",
    quizPerfect: "Perfect — an honorary bank analyst.", quizStrong: "Strong result. You read the numbers well.", quizStart: "A good start — the charts above will help.",
    quizPlayAgain: "Play again", questionLabel: "Question", roundLabel: "Round", scoreLabel: "Score", ofLabel: "of",
    seeScore: "See my score", nextQuestion: "Next question", nextRound: "Next round",
    whichBank: "Which bank", scoresHighest: "scores highest", scoresLowest: "scores lowest",
    correctPrefix: "Correct! ", notThisTime: "Not this time. ", leadsWith: "leads with",
    podiumSummaryPrefix: "You scored", outOf: "out of", podiumSummarySuffix: "across all rounds — play again to beat it.",
    runGradeStrong: "You grew fast without letting losses run — Secure Trust's playbook.",
    runGradeBalanced: "A solid, balanced year. Like the real banks, the trade-offs got harder each quarter.",
    runGradeTesting: "A testing year. Cheap funding and easy growth both have a cost — as Metro and Secure Trust each learned.",
    profitAfterQuarters: "Profit before tax after 4 quarters", runAgain: "Run the bank again",
    profitLabel: "Profit", costOfRiskLabel: "Cost of risk", cet1Label: "CET1", quarterLabel: "Quarter",
    seeYear: "See my year", nextQuarter: "Next quarter",
    gameQuestions: [
      { q: "What is a bank's \"net interest margin\"?", options: ["The profit left after paying all staff costs", "The gap between what it earns on loans and pays on deposits", "The money set aside for bad loans", "The fee income from cards and accounts"], answer: 1, why: "Margin is the spread between lending income and deposit costs. All three banks here earn between about 3% and 4.7% — small differences that swing millions in profit." },
      { q: "Secure Trust Bank's cost-to-income ratio fell from 47.4% to 45.2% in 2025. What does that mean?", options: ["It lost 45.2p of every pound it lent", "It spent 45.2p on running the bank for every £1 of income", "It paid 45.2% tax on its profits", "45.2% of its loans went bad"], answer: 1, why: "Cost-to-income is the classic efficiency measure: running costs divided by income. Lower is better — Arbuthnot's 86.9% means it keeps under 14p of each pound it earns." },
      { q: "Which bank ended 2025 with the strongest capital buffer (CET1 ratio)?", options: ["Secure Trust Bank (12.9%)", "Metro Bank (12.5%)", "Arbuthnot (13.3%)", "They were all identical"], answer: 2, why: "Arbuthnot's 13.3% CET1 plus £1.42bn of surplus liquidity makes it the most conservative of the three — safe, but that money earns little while parked." },
      { q: "Metro Bank's deposits are its \"cheapest in the high street\". Why does that matter?", options: ["Cheap deposits mean customers can leave any time", "It lowers the bank's tax bill", "Paying less for deposits widens the lending margin", "It removes the need for capital"], answer: 2, why: "Deposits are a bank's raw material. If Metro pays less for its £13.4bn of deposits than rivals do, every loan it makes on top earns a wider spread." },
      { q: "Why did Secure Trust Bank sell its vehicle-finance business?", options: ["It was losing customers to app-only rivals", "To simplify the bank and release capital for growth", "The regulator ordered the sale", "Vehicle lending had become unprofitable"], answer: 1, why: "The sale (completed 25 February 2026) simplified the group, lifted pro-forma CET1 to 14.7%, and funded a £10m buyback — a reshape, not a rescue." },
      { q: "What is the main risk that comes with Secure Trust's plan to grow lending about 10% a year?", options: ["Regulators will cap its deposit rates", "Rapid lending growth usually means rising bad loans", "Bigger banks will copy its products within months", "Its branch network cannot cope"], answer: 1, why: "Cost of risk already rose from 0.8% to 1.0% in 2025. Growing 10% a year into consumer and property credit means the losses arrive with the growth — the question is how fast." }
    ],
    gameMetrics: [
      { label: "Net interest margin", note: "FY2025. Higher is better — more spread per pound lent.", better: "high", values: { stb: 4.7, mtro: 2.98, arbb: 4.7 } },
      { label: "Cost-to-income ratio", note: "FY2025. Lower is better — less of each pound spent on running costs.", better: "low", values: { stb: 45.2, mtro: 72.5, arbb: 86.9 } },
      { label: "CET1 capital ratio", note: "31 Dec 2025. Higher is a bigger safety buffer.", better: "high", values: { stb: 12.9, mtro: 12.5, arbb: 13.3 } },
      { label: "Profit before tax, FY2025", note: "As reported: STB continuing, Metro underlying.", better: "high", values: { stb: 59.3, mtro: 98.1, arbb: 24.2 } },
      { label: "Cost of risk", note: "Bad-loan charges. Lower is better.", better: "low", values: { stb: 1.0, mtro: 0.16, arbb: 0.15 } }
    ],
    gameEvents: [
      { headline: "Quarter 1 — a big retail partner wants to expand", detail: "A kitchen retailer wants to double its point-of-sale credit limits with you. Faster growth, but into consumer credit just as rates ease.", options: [{ label: "Accept — growth is the plan", result: "Lending jumps, but arrears ticks up with it.", pbt: 8, cor: 0.1, cet1: -0.3 }, { label: "Take half the volume", result: "Steady growth; risk rises only slightly.", pbt: 4, cor: 0.05, cet1: -0.1 }, { label: "Decline for now", result: "Capital stays strong; the partner is annoyed.", pbt: -2, cor: 0, cet1: 0.1 }] },
      { headline: "Quarter 2 — the Bank of England cuts rates", detail: "Base rate falls 0.25%. Your savings deposits reprice down slowly; your lending margins are under pressure immediately.", options: [{ label: "Hold lending prices, absorb the squeeze", result: "Margin narrows; customers stay loyal.", pbt: -6, cor: 0, cet1: 0 }, { label: "Reprice new loans upward", result: "Margin holds; lending growth slows.", pbt: -1, cor: -0.05, cet1: 0.2 }, { label: "Chase volume with cheaper loans", result: "Growth arrives, margin thins further.", pbt: -3, cor: 0.05, cet1: -0.2 }] },
      { headline: "Quarter 3 — a commercial property loan wobbles", detail: "One of your larger real-estate borrowers misses payments. Your options say a lot about how the bank handles bad news.", options: [{ label: "Restructure and support the borrower", result: "Cheaper now, riskier later if the market turns.", pbt: -4, cor: 0.05, cet1: -0.1 }, { label: "Recognise the loss immediately", result: "Painful quarter; clean book and honest numbers.", pbt: -9, cor: 0.1, cet1: -0.4 }, { label: "Extend and hope", result: "Nothing recognised — yet. The problem is parked.", pbt: 0, cor: -0.05, cet1: 0 }] },
      { headline: "Quarter 4 — year-end capital review", detail: "Your CET1 sits above target. The board wants to know what to do with the buffer before the annual report.", options: [{ label: "Announce a share buyback", result: "Returns rise; the buffer shrinks.", pbt: 3, cor: 0, cet1: -0.8 }, { label: "Keep the capital for growth", result: "Flexibility preserved; investors unimpressed.", pbt: 0, cor: 0, cet1: 0.3 }, { label: "Lend the surplus into a new market", result: "Ambitious — and new risk you haven't priced yet.", pbt: 5, cor: 0.1, cet1: -0.5 }] }
    ],
    gameSplit: {
      stb: { income: 100, costs: 45.2, impairments: 7, profit: 47.8 },
      mtro: { income: 100, costs: 72.5, impairments: 1.6, profit: 25.9 },
      arbb: { income: 100, costs: 86.9, impairments: 1.5, profit: 11.6 }
    },
    splitCosts: "Running costs", splitImpairments: "Bad-loan charges", splitProfit: "Profit before tax",
    splitIntro: "Out of every £1 these three banks earned in 2025, here is where it went. The pill shows the split; hover or tap each segment for the exact figure.",
    splitAnalysis: "Arbuthnot keeps just 11.6p of each pound after costs and bad-loan charges — against Secure Trust’s 47.8p. That gap is what cost-to-income means in practice, and why Metro’s cheapest-in-the-high-street deposits matter: they are the raw material every other cost has to fit around.",
    splitNote: "Illustrative split from FY2025 reported figures: STB continuing (cost-to-income 45.2%, cost of risk 1.0%), Metro underlying (2026 guidance midpoint 72.5%, cost of risk 0.16%), Arbuthnot calculated (86.9%, ~£2.5m impairments on £169.5m income).",
    chartBankStb: "Secure Trust Bank", chartBankMetro: "Metro Bank", chartBankArb: "Arbuthnot",
    source1: "Secure Trust Bank — 2025 annual results", source2: "Secure Trust Bank — first-half 2026 results (13 August 2026)",
    source3: "Metro Bank — full-year 2025 results (4 March 2026)", source4: "Metro Bank — Q3 2026 trading update (4 November 2026)",
    source5: "Metro Bank — strategic review and formal sale process (12 November 2026)",
    source6: "Arbuthnot Banking Group — audited final results for 2025 (26 March 2026)",
    source7: "Arbuthnot Banking Group — Q3 2026 trading update (22 October 2026)",
  },
  triviaContent: {},
  homeCopy: {
    brand: "Interactive Education", navProjects: "Projects", navAbout: "About",
    heroEyebrow: "Interactive Education", heroTitle: "Project Centre",
    browseButton: "Browse the projects", aboutButton: "About Interactive Education",
    projectsHeading: "Projects", projectsAvailable: "3 available · more coming soon",
    nextProjectTitle: "The next project", comingSoonLabel: "Coming soon",
    aboutHeading: "About Interactive Education", aboutTriviaLink: "Oscar’s Trivia", aboutBankLink: "Small banks, big questions", footerCopyright: "Interactive Education. All projects in one place.",
    footerBack: "Back to the projects",
    triviaTitle: "Oscar’s Trivia", triviaKind: "Game · Trivia",
    triviaChips: ["1,000+ questions", "22 categories", "4 game modes", "Daily Challenge", "Free · no downloads"],
    triviaAlt: "Oscar the owl in a gold bow tie, presenting Oscar’s Trivia", triviaCta: "Play Oscar’s Trivia",
    bankTitle: "Small banks, big questions", bankKind: "Finance · Research",
    bankChips: ["3 banks compared", "Secure Trust deep dive", "What-if tool", "Every figure sourced"],
    bankAlt: "Bar charts comparing three UK banks on margin, costs and capital", bankCta: "Read the review",
    raceTitle: "Exam Race", raceKind: "Education · Revision game",
    raceChips: ["GCSE & A-level", "19 rivals", "5 subjects", "Timed questions", "Free · no downloads"],
    raceAlt: "Exam Race — compete against 19 rivals", raceCta: "Play Exam Race",
    raceRivalsLabel: "Rivals", raceVsLabel: "VS", raceYouLabel: "YOU", raceWord: "Race",
    triviaSummary: "A game-show trivia night hosted by Oscar the owl. Race the 15-second clock, build a streak, and learn something from the explanation after every answer — across Classic, Endless, Survival and a Daily Challenge.",
    bankSummary: "An independent review of three small listed UK banks — Secure Trust, Metro and Arbuthnot — compared on margin, costs, capital and returns. Includes a Secure Trust deep dive, five recommendations, a what-if profitability tool and linked sources for every figure.",
    raceSummary: "Think fast, answer accurately and race against 19 simulated rivals. Choose GCSE or A-level, pick a subject and compete in a timed quiz. Every question includes an explanation to help you learn as you play.",
    chartStbLabel: "STB", chartMetroLabel: "MTRO", chartArbLabel: "ARBB",
    chartStbValue: "45.2%", chartMetroValue: "72.5%", chartArbValue: "86.9%",
  },
  table: [
    { label: "Profit before tax, FY2025", stb: "£59.3m (continuing)", mtro: "£98.1m (underlying)", arbb: "£24.2m" },
    { label: "Lending book", stb: "£3,296m net lending", mtro: "£8,823m loans", arbb: "Private banking + leasing" },
    { label: "Customer deposits", stb: "£3,510m", mtro: "£13,445m", arbb: "£1.42bn surplus liquidity*" },
    { label: "Net interest margin", stb: "4.7%", mtro: "2.98% (exit 3.17%)", arbb: "4.7% average" },
    { label: "Cost-to-income ratio", stb: "45.2%", mtro: "2026 guidance 70–75%", arbb: "86.9% (calculated)" },
    { label: "Cost of risk", stb: "1.0%", mtro: "0.16%", arbb: "£2.5m impairments" },
    { label: "CET1 ratio", stb: "12.9%", mtro: "12.5%", arbb: "13.3%" },
    { label: "Return measure", stb: "ROAE 14.3%", mtro: "RoTE 6.4%", arbb: "EPS 109.1p" },
    { label: "2026 headline", stb: "On track; >16% ROAE target", mtro: "Formal sale process opened", arbb: "Margin squeezed by rate cuts" },
  ],
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function mergeInto(base: unknown, override: unknown): unknown {
  if (Array.isArray(base)) {
    const changes = Array.isArray(override) ? override : [];
    return base.map((item, index) => mergeInto(item, index < changes.length ? changes[index] : undefined));
  }
  if (isRecord(base)) {
    const changes = isRecord(override) ? override : {};
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(base)) {
      out[key] = mergeInto(value, key in changes ? changes[key] : undefined);
    }
    for (const key of Object.keys(changes)) {
      if (!(key in base)) out[key] = changes[key];
    }
    return out;
  }
  if (typeof base === "string") return typeof override === "string" ? override : base;
  if (typeof base === "number") return typeof override === "number" && Number.isFinite(override) ? override : base;
  return base;
}

export function mergeContent(overrides: unknown, base: SiteContentData = DEFAULT_CONTENT): SiteContentData {
  return mergeInto(base, overrides) as SiteContentData;
}
