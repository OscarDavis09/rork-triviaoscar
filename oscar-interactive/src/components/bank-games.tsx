import { useMemo, useState } from "react";
import type { SiteContentData } from "@/lib/content";
import {
  Banknote,
  CheckCircle2,
  Lightbulb,
  Pause,
  Play,
  RefreshCw,
  Scale,
  Sparkles,
  XCircle,
} from "lucide-react";

// ---------------------------------------------------------------- Quiz

type QuizQuestion = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

const QUIZ: QuizQuestion[] = [
  {
    q: "What is a bank's \"net interest margin\"?",
    options: [
      "The profit left after paying all staff costs",
      "The gap between what it earns on loans and pays on deposits",
      "The money set aside for bad loans",
      "The fee income from cards and accounts",
    ],
    answer: 1,
    why: "Margin is the spread between lending income and deposit costs. All three banks here earn between about 3% and 4.7% — small differences that swing millions in profit.",
  },
  {
    q: "Secure Trust Bank's cost-to-income ratio fell from 47.4% to 45.2% in 2025. What does that mean?",
    options: [
      "It lost 45.2p of every pound it lent",
      "It spent 45.2p on running the bank for every £1 of income",
      "It paid 45.2% tax on its profits",
      "45.2% of its loans went bad",
    ],
    answer: 1,
    why: "Cost-to-income is the classic efficiency measure: running costs divided by income. Lower is better — Arbuthnot's 86.9% means it keeps under 14p of each pound it earns.",
  },
  {
    q: "Which bank ended 2025 with the strongest capital buffer (CET1 ratio)?",
    options: [
      "Secure Trust Bank (12.9%)",
      "Metro Bank (12.5%)",
      "Arbuthnot (13.3%)",
      "They were all identical",
    ],
    answer: 2,
    why: "Arbuthnot's 13.3% CET1 plus £1.42bn of surplus liquidity makes it the most conservative of the three — safe, but that money earns little while parked.",
  },
  {
    q: "Metro Bank's deposits are its \"cheapest in the high street\". Why does that matter?",
    options: [
      "Cheap deposits mean customers can leave any time",
      "It lowers the bank's tax bill",
      "Paying less for deposits widens the lending margin",
      "It removes the need for capital",
    ],
    answer: 2,
    why: "Deposits are a bank's raw material. If Metro pays less for its £13.4bn of deposits than rivals do, every loan it makes on top earns a wider spread.",
  },
  {
    q: "Why did Secure Trust Bank sell its vehicle-finance business?",
    options: [
      "It was losing customers to app-only rivals",
      "To simplify the bank and release capital for growth",
      "The regulator ordered the sale",
      "Vehicle lending had become unprofitable",
    ],
    answer: 1,
    why: "The sale (completed 25 February 2026) simplified the group, lifted pro-forma CET1 to 14.7%, and funded a £10m buyback — a reshape, not a rescue.",
  },
  {
    q: "What is the main risk that comes with Secure Trust's plan to grow lending about 10% a year?",
    options: [
      "Regulators will cap its deposit rates",
      "Rapid lending growth usually means rising bad loans",
      "Bigger banks will copy its products within months",
      "Its branch network cannot cope",
    ],
    answer: 1,
    why: "Cost of risk already rose from 0.8% to 1.0% in 2025. Growing 10% a year into consumer and property credit means the losses arrive with the growth — the question is how fast.",
  },
];

function QuizGame({ questions, copy }: { questions: QuizQuestion[]; copy: Record<string, string> }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const question = questions[index];
  const isLast = index === questions.length - 1;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === question.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (isLast) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="text-center">
        <p className="text-5xl font-extrabold tabular-nums text-[#10243E]">{score}/{questions.length}</p>
        <p className="mt-2 font-medium text-[#3D4A5E]">
          {score === questions.length
            ? (copy.quizPerfect || "Perfect — an honorary bank analyst.")
            : score >= 4
              ? (copy.quizStrong || "Strong result. You read the numbers well.")
              : (copy.quizStart || "A good start — the charts above will help.")}
        </p>
        <button onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0E7C7B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5C5B]">
          <RefreshCw className="h-4 w-4" /> {copy.quizPlayAgain || "Play again"}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[#71809A]">
        <span>{copy.questionLabel || "Question"} {index + 1} {copy.ofLabel || "of"} {questions.length}</span>
        <span>{copy.scoreLabel || "Score"} {score}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EDF0F4]">
        <div className="h-full rounded-full bg-[#0E7C7B] transition-all duration-300" style={{ width: String((index / questions.length) * 100) + "%" }} />
      </div>

      <h3 className="mt-5 text-lg font-bold leading-snug text-[#10243E]">{question.q}</h3>

      <div className="mt-4 space-y-2.5">
        {question.options.map((opt, i) => {
          const isAnswer = i === question.answer;
          const isPicked = i === picked;
          let cls = "border-[#D9DEE6] bg-white hover:border-[#0E7C7B] hover:bg-[#F0F8F8]";
          if (picked !== null && isAnswer) cls = "border-[#0E7C7B] bg-[#EAF5F4]";
          else if (picked !== null && isPicked) cls = "border-[#C0392B] bg-[#FBEFED]";
          return (
            <button
              key={opt}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={"flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium text-[#1B2A3F] transition " + cls}
            >
              {opt}
              {picked !== null && isAnswer && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0E7C7B]" />}
              {picked !== null && isPicked && !isAnswer && <XCircle className="h-5 w-5 shrink-0 text-[#C0392B]" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-4 rounded-xl bg-[#F2F6F9] p-4">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-[#3D4A5E]">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A1B]" />
            {question.why}
          </p>
          <button onClick={next} className="mt-3 rounded-full bg-[#10243E] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1B3A5C]">
            {isLast ? (copy.seeScore || "See my score") : (copy.nextQuestion || "Next question")}
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Which bank wins?

type Metric = { label: string; note: string; better: "high" | "low"; values: { stb: number; mtro: number; arbb: number }; format: (n: number) => string };

const METRICS: Metric[] = [
  { label: "Net interest margin", note: "FY2025. Higher is better — more spread per pound lent.", better: "high", values: { stb: 4.7, mtro: 2.98, arbb: 4.7 }, format: (n) => n.toFixed(2).replace(/0$/, "") + "%" },
  { label: "Cost-to-income ratio", note: "FY2025. Lower is better — less of each pound spent on running costs.", better: "low", values: { stb: 45.2, mtro: 72.5, arbb: 86.9 }, format: (n) => n.toFixed(1).replace(/\.0$/, "") + "%" },
  { label: "CET1 capital ratio", note: "31 Dec 2025. Higher is a bigger safety buffer.", better: "high", values: { stb: 12.9, mtro: 12.5, arbb: 13.3 }, format: (n) => n.toFixed(1) + "%" },
  { label: "Profit before tax, FY2025", note: "As reported: STB continuing, Metro underlying.", better: "high", values: { stb: 59.3, mtro: 98.1, arbb: 24.2 }, format: (n) => "£" + n.toFixed(1).replace(/\.0$/, "") + "m" },
  { label: "Cost of risk", note: "Bad-loan charges. Lower is better.", better: "low", values: { stb: 1.0, mtro: 0.16, arbb: 0.15 }, format: (n) => n.toFixed(2).replace(/0$/, "") + "%" },
];

type BankKey = "stb" | "mtro" | "arbb";

const BANKS: Record<BankKey, { name: string; color: string }> = {
  stb: { name: "Secure Trust", color: "#0E7C7B" },
  mtro: { name: "Metro", color: "#C98A1B" },
  arbb: { name: "Arbuthnot", color: "#8C3A46" },
};

function PodiumGame({ metrics, bankNames, copy }: { metrics: Metric[]; bankNames: Record<BankKey, string>; copy: Record<string, string> }) {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<BankKey | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const metric = metrics[round];

  const best = useMemo(() => {
    const entries = (Object.keys(metric.values) as BankKey[]).map((k) => ({ k, v: metric.values[k] }));
    return entries.reduce((a, b) => (metric.better === "high" ? (b.v > a.v ? b : a) : b.v < a.v ? b : a)).k;
  }, [metric]);

  const pick = (k: BankKey) => {
    if (picked) return;
    setPicked(k);
    if (k === best) setScore((s) => s + 1);
  };

  const next = () => {
    if (round === metrics.length - 1) {
      setDone(true);
      return;
    }
    setPicked(null);
    setRound((r) => r + 1);
  };

  const restart = () => {
    setRound(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="text-center">
        <p className="text-5xl font-extrabold tabular-nums text-[#10243E]">{score}/{metrics.length}</p>
        <p className="mt-2 font-medium text-[#3D4A5E]">
          {score === metrics.length
            ? (copy.quizPerfect || "Perfect — an honorary bank analyst.")
            : score >= Math.ceil(metrics.length * 0.67)
              ? (copy.quizStrong || "Strong result. You read the numbers well.")
              : (copy.quizStart || "A good start — the charts above will help.")}
        </p>
        <button onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0E7C7B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5C5B]">
          <RefreshCw className="h-4 w-4" /> {copy.quizPlayAgain || "Play again"}
        </button>
      </div>
    );
  }

  const max = Math.max(...Object.values(metric.values));

  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[#71809A]">
        <span>{copy.roundLabel || "Round"} {round + 1} {copy.ofLabel || "of"} {metrics.length}</span>
        <span>{copy.scoreLabel || "Score"} {score}</span>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-[#10243E]">
        {copy.whichBank || "Which bank"} {metric.better === "high" ? (copy.scoresHighest || "scores highest") : (copy.scoresLowest || "scores lowest")} on <span className="text-[#0E7C7B]">{metric.label.toLowerCase()}</span>?
      </h3>

      <div className="mt-5 space-y-2.5">
        {(Object.keys(BANKS) as BankKey[]).map((k) => {
          const isBest = k === best;
          const isPicked = k === picked;
          let cls = "border-[#D9DEE6] bg-white hover:border-[#0E7C7B]";
          if (picked && isBest) cls = "border-[#0E7C7B] bg-[#EAF5F4]";
          else if (picked && isPicked) cls = "border-[#C0392B] bg-[#FBEFED]";
          return (
            <button
              key={k}
              onClick={() => pick(k)}
              disabled={picked !== null}
              className={"w-full rounded-xl border px-4 py-3 text-left transition " + cls}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold text-[#10243E]">{bankNames[k]}</span>
                {picked !== null && <span className="text-sm font-bold tabular-nums text-[#10243E]">{metric.format(metric.values[k])}</span>}
              </span>
              {picked !== null && (
                <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-[#EDF0F4]">
                  <span
                    className="block h-full rounded-full transition-all duration-500"
                    style={{ width: String((metric.values[k] / max) * 100) + "%", background: BANKS[k].color }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-4 rounded-xl bg-[#F2F6F9] p-4">
          <p className="text-sm font-semibold text-[#10243E]">
            {picked === best ? (copy.correctPrefix || "Correct! ") : (copy.notThisTime || "Not this time. ")}
            {bankNames[best]} {copy.leadsWith || "leads with"} {metric.format(metric.values[best])}.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#3D4A5E]">{metric.note}</p>
          <button onClick={next} className="mt-3 rounded-full bg-[#10243E] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1B3A5C]">
            {round + 1 === metrics.length ? (copy.seeScore || "See my score") : (copy.nextRound || "Next round")}
          </button>
        </div>
      )}

    </div>
  );
}

// ---------------------------------------------------------------- Where does the pound go?

function PoundSplit({ split, bankNames, copy }: { split: Record<BankKey, { income: number; costs: number; impairments: number; profit: number }>; bankNames: Record<BankKey, string>; copy: Record<string, string> }) {
  const [selected, setSelected] = useState<BankKey>("stb");
  const b = split[selected];

  const segments = [
    { label: copy.splitCosts || "Running costs", value: b.costs, color: "#C98A1B" },
    { label: copy.splitImpairments || "Bad-loan charges", value: b.impairments, color: "#C0392B" },
    { label: copy.splitProfit || "Profit before tax", value: b.profit, color: "#0E7C7B" },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(BANKS) as BankKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setSelected(k)}
            className={"rounded-full border px-4 py-1.5 text-sm font-semibold transition " + (selected === k ? "border-[#10243E] bg-[#10243E] text-white" : "border-[#D9DEE6] bg-white text-[#3D4A5E] hover:border-[#10243E]")}
          >
            {bankNames[k]}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#3D4A5E]">
        {copy.splitIntro || "Out of every £1 these three banks earned in 2025, here is where it went. The pill shows the split; hover or tap each segment for the exact figure."}
      </p>

      <div className="mt-5 flex h-14 w-full overflow-hidden rounded-full" role="img" aria-label={"Split of each £1 of income for " + bankNames[selected]}>
        {segments.map((s) => (
          <div
            key={s.label}
            className="group relative flex items-center justify-center transition-all duration-500"
            style={{ width: String(s.value) + "%", background: s.color }}
            title={s.label + ": " + s.value.toFixed(1) + "p"}
          >
            {s.value > 12 && <span className="text-xs font-bold tabular-nums text-white">{s.value.toFixed(0)}p</span>}
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {segments.map((s) => (
          <div key={s.label} className="rounded-xl bg-[#F2F6F9] px-4 py-3">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#71809A]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} /> {s.label}
            </p>
            <p className="mt-1 text-xl font-extrabold tabular-nums text-[#10243E]">{s.value.toFixed(1)}p</p>
          </div>
        ))}
      </div>

      <p className="mt-4 rounded-xl bg-[#F2F6F9] p-4 text-sm leading-relaxed text-[#3D4A5E]">
        {copy.splitAnalysis || "Arbuthnot keeps just 11.6p of each pound after costs and bad-loan charges — against Secure Trust’s 47.8p. That gap is what cost-to-income means in practice, and why Metro’s cheapest-in-the-high-street deposits matter: they are the raw material every other cost has to fit around."}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-[#71809A]">
        {copy.splitNote || "Illustrative split from FY2025 reported figures: STB continuing (cost-to-income 45.2%, cost of risk 1.0%), Metro underlying (2026 guidance midpoint 72.5%, cost of risk 0.16%), Arbuthnot calculated (86.9%, ~£2.5m impairments on £169.5m income)."}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- Run your own bank

const EVENTS: Array<{
  headline: string;
  detail: string;
  options: Array<{ label: string; result: string; pbt: number; cor: number; cet1: number }>;
}> = [
  {
    headline: "Quarter 1 — a big retail partner wants to expand",
    detail: "A kitchen retailer wants to double its point-of-sale credit limits with you. Faster growth, but into consumer credit just as rates ease.",
    options: [
      { label: "Accept — growth is the plan", result: "Lending jumps, but arrears ticks up with it.", pbt: +8, cor: +0.1, cet1: -0.3 },
      { label: "Take half the volume", result: "Steady growth; risk rises only slightly.", pbt: +4, cor: +0.05, cet1: -0.1 },
      { label: "Decline for now", result: "Capital stays strong; the partner is annoyed.", pbt: -2, cor: 0, cet1: +0.1 },
    ],
  },
  {
    headline: "Quarter 2 — the Bank of England cuts rates",
    detail: "Base rate falls 0.25%. Your savings deposits reprice down slowly; your lending margins are under pressure immediately.",
    options: [
      { label: "Hold lending prices, absorb the squeeze", result: "Margin narrows; customers stay loyal.", pbt: -6, cor: 0, cet1: 0 },
      { label: "Reprice new loans upward", result: "Margin holds; lending growth slows.", pbt: -1, cor: -0.05, cet1: +0.2 },
      { label: "Chase volume with cheaper loans", result: "Growth arrives, margin thins further.", pbt: -3, cor: +0.05, cet1: -0.2 },
    ],
  },
  {
    headline: "Quarter 3 — a commercial property loan wobbles",
    detail: "One of your larger real-estate borrowers misses payments. Your options say a lot about how the bank handles bad news.",
    options: [
      { label: "Restructure and support the borrower", result: "Cheaper now, riskier later if the market turns.", pbt: -4, cor: +0.05, cet1: -0.1 },
      { label: "Recognise the loss immediately", result: "Painful quarter; clean book and honest numbers.", pbt: -9, cor: +0.1, cet1: -0.4 },
      { label: "Extend and hope", result: "Nothing recognised — yet. The problem is parked.", pbt: 0, cor: -0.05, cet1: 0 },
    ],
  },
  {
    headline: "Quarter 4 — year-end capital review",
    detail: "Your CET1 sits above target. The board wants to know what to do with the buffer before the annual report.",
    options: [
      { label: "Announce a share buyback", result: "Returns rise; the buffer shrinks.", pbt: +3, cor: 0, cet1: -0.8 },
      { label: "Keep the capital for growth", result: "Flexibility preserved; investors unimpressed.", pbt: 0, cor: 0, cet1: +0.3 },
      { label: "Lend the surplus into a new market", result: "Ambitious — and new risk you haven't priced yet.", pbt: +5, cor: +0.1, cet1: -0.5 },
    ],
  },
];

function RunBankGame({ events, copy }: { events: typeof EVENTS; copy: Record<string, string> }) {
  const [step, setStep] = useState(0);
  const [pbt, setPbt] = useState(30);
  const [cor, setCor] = useState(0.9);
  const [cet1, setCet1] = useState(13.0);
  const [log, setLog] = useState<Array<{ headline: string; result: string }>>([]);
  const [choosing, setChoosing] = useState(false);
  const [finished, setFinished] = useState(false);

  const event = events[step];

  const choose = (i: number) => {
    if (choosing) return;
    setChoosing(true);
    const opt = event.options[i];
    setPbt((p) => p + opt.pbt);
    setCor((c) => Math.max(0, Math.min(2.5, c + opt.cor)));
    setCet1((c) => Math.max(8, Math.min(18, c + opt.cet1)));
    setLog((l) => [...l, { headline: event.headline, result: opt.result }]);
  };

  const advance = () => {
    setChoosing(false);
    if (step === events.length - 1) {
      setFinished(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  const restart = () => {
    setStep(0);
    setPbt(30);
    setCor(0.9);
    setCet1(13.0);
    setLog([]);
    setChoosing(false);
    setFinished(false);
  };

  const corTone = cor > 1.2 ? "text-[#C0392B]" : cor > 1.0 ? "text-[#C98A1B]" : "text-[#0E7C7B]";
  const cet1Tone = cet1 < 12.5 ? "text-[#C0392B]" : cet1 < 13.5 ? "text-[#C98A1B]" : "text-[#0E7C7B]";

  if (finished) {
    const grade =
      pbt >= 40 && cor <= 1.1 ? (copy.runGradeStrong || "You grew fast without letting losses run — Secure Trust's playbook.")
      : pbt >= 30 ? (copy.runGradeBalanced || "A solid, balanced year. Like the real banks, the trade-offs got harder each quarter.")
      : (copy.runGradeTesting || "A testing year. Cheap funding and easy growth both have a cost — as Metro and Secure Trust each learned.");
    return (
      <div className="text-center">
        <p className="text-5xl font-extrabold tabular-nums text-[#10243E]">£{pbt.toFixed(0)}m</p>
        <p className="mt-1 text-sm font-medium uppercase tracking-wide text-[#71809A]">{copy.profitAfterQuarters || "Profit before tax after 4 quarters"}</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#3D4A5E]">{grade}</p>
        <button onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0E7C7B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5C5B]">
          <RefreshCw className="h-4 w-4" /> {copy.runAgain || "Run the bank again"}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-[#F2F6F9] px-3 py-3 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#71809A]">{copy.profitLabel || "Profit"}</p>
          <p className="text-lg font-extrabold tabular-nums text-[#10243E]">£{pbt.toFixed(0)}m</p>
        </div>
        <div className="rounded-xl bg-[#F2F6F9] px-3 py-3 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#71809A]">{copy.costOfRiskLabel || "Cost of risk"}</p>
          <p className={"text-lg font-extrabold tabular-nums " + corTone}>{cor.toFixed(2)}%</p>
        </div>
        <div className="rounded-xl bg-[#F2F6F9] px-3 py-3 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#71809A]">{copy.cet1Label || "CET1"}</p>
          <p className={"text-lg font-extrabold tabular-nums " + cet1Tone}>{cet1.toFixed(1)}%</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[#71809A]">
          <span>{copy.quarterLabel || "Quarter"} {step + 1} {copy.ofLabel || "of"} {events.length}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EDF0F4]">
          <div className="h-full rounded-full bg-[#0E7C7B] transition-all duration-300" style={{ width: String((step / events.length) * 100) + "%" }} />
        </div>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-[#10243E]">{event.headline}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#3D4A5E]">{event.detail}</p>

      <div className="mt-4 space-y-2.5">
        {event.options.map((opt, i) => (
          <button
            key={opt.label}
            onClick={() => choose(i)}
            disabled={choosing}
            className="w-full rounded-xl border border-[#D9DEE6] bg-white px-4 py-3 text-left text-sm font-medium text-[#1B2A3F] transition hover:border-[#0E7C7B] hover:bg-[#F0F8F8] disabled:opacity-60"
          >
            {opt.label}
          </button>
        ))}
      </div>

      {choosing && log.length > 0 && (
        <div className="mt-4 rounded-xl bg-[#F2F6F9] p-4">
          <p className="text-sm leading-relaxed text-[#3D4A5E]">{log[log.length - 1].result}</p>
          <button onClick={advance} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#10243E] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1B3A5C]">
            {step === events.length - 1 ? <><CheckCircle2 className="h-4 w-4" /> {copy.seeYear || "See my year"}</> : <><Pause className="h-4 w-4" /> {copy.nextQuarter || "Next quarter"}</>}
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Section wrapper

function GameCard({ id, icon, title, blurb, children }: { id: string; icon: React.ReactNode; title: string; blurb: string; children: React.ReactNode }) {
  return (
    <div id={id} className="rounded-2xl border border-[#10243E]/15 bg-white p-6 shadow-sm">
      <h3 className="flex items-center gap-2 text-lg font-bold text-[#10243E]">{icon} {title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#3D4A5E]">{blurb}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

export function MiniGames({ content }: { content: SiteContentData }) {
  const text = (key: string, fallback: string) => typeof content.bankCopy[key] === "string" ? content.bankCopy[key] as string : fallback;
  const rawQuestions = content.bankCopy.gameQuestions;
  const questions = Array.isArray(rawQuestions) && rawQuestions.length > 0 && rawQuestions.every((q) => q && typeof q === "object" && !Array.isArray(q) && typeof q.q === "string" && Array.isArray(q.options) && q.options.every((option) => typeof option === "string") && typeof q.answer === "number" && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length && typeof q.why === "string")
    ? rawQuestions as unknown as QuizQuestion[] : QUIZ;
  const metrics = METRICS.map((base, index) => {
    const raw = Array.isArray(content.bankCopy.gameMetrics) ? content.bankCopy.gameMetrics[index] : null;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    const item = raw as Record<string, unknown>;
    const values = item.values && typeof item.values === "object" && !Array.isArray(item.values) ? item.values as Record<string, unknown> : {};
    return {
      ...base,
      label: typeof item.label === "string" ? item.label : base.label,
      note: typeof item.note === "string" ? item.note : base.note,
      better: item.better === "high" || item.better === "low" ? item.better : base.better,
      values: {
        stb: typeof values.stb === "number" && Number.isFinite(values.stb) ? values.stb : base.values.stb,
        mtro: typeof values.mtro === "number" && Number.isFinite(values.mtro) ? values.mtro : base.values.mtro,
        arbb: typeof values.arbb === "number" && Number.isFinite(values.arbb) ? values.arbb : base.values.arbb,
      },
      format: base.format,
    };
  });
  const rawEvents = content.bankCopy.gameEvents;
  const events = Array.isArray(rawEvents) && rawEvents.length > 0 && rawEvents.every((event) => event && typeof event === "object" && !Array.isArray(event) && typeof event.headline === "string" && typeof event.detail === "string" && Array.isArray(event.options) && event.options.every((option) => option && typeof option === "object" && !Array.isArray(option) && typeof (option as Record<string, unknown>).label === "string" && typeof (option as Record<string, unknown>).result === "string" && typeof (option as Record<string, unknown>).pbt === "number" && Number.isFinite((option as Record<string, number>).pbt) && typeof (option as Record<string, unknown>).cor === "number" && Number.isFinite((option as Record<string, number>).cor) && typeof (option as Record<string, unknown>).cet1 === "number" && Number.isFinite((option as Record<string, number>).cet1)))
    ? rawEvents as unknown as typeof EVENTS : EVENTS;
  const splitDefault = {
    stb: { income: 100, costs: 45.2, impairments: 7, profit: 47.8 },
    mtro: { income: 100, costs: 72.5, impairments: 1.6, profit: 25.9 },
    arbb: { income: 100, costs: 86.9, impairments: 1.5, profit: 11.6 },
  };
  const rawSplit = content.bankCopy.gameSplit;
  const validSplit = rawSplit && typeof rawSplit === "object" && !Array.isArray(rawSplit)
    && (["stb", "mtro", "arbb"] as const).every((key) => {
      const item = (rawSplit as Record<string, unknown>)[key];
      return item && typeof item === "object" && !Array.isArray(item)
        && ["income", "costs", "impairments", "profit"].every((field) => typeof (item as Record<string, unknown>)[field] === "number" && Number.isFinite((item as Record<string, number>)[field]));
    });
  const split = validSplit ? rawSplit as typeof splitDefault : splitDefault;
  const bankNames = {
    stb: text("chartBankStb", "Secure Trust Bank"),
    mtro: text("chartBankMetro", "Metro Bank"),
    arbb: text("chartBankArb", "Arbuthnot"),
  };
  const copy = content.bankCopy as Record<string, string>;
  return (
    <div className="space-y-6">
      <GameCard
        id="game-quiz"
        icon={<Sparkles className="h-5 w-5 text-[#0E7C7B]" />}
        title={text("gameQuizTitle", "Quiz: how well do you know these banks?")}
        blurb={text("gameQuizBlurb", "Six questions drawn from the review. Every answer comes with the evidence, so you learn even when you guess.")}
      >
        <QuizGame questions={questions} copy={copy} />
      </GameCard>

      <GameCard
        id="game-podium"
        icon={<Scale className="h-5 w-5 text-[#C98A1B]" />}
        title={text("gamePodiumTitle", "Who wins on each measure?")}
        blurb={text("gamePodiumBlurb", "One metric at a time: guess which bank leads, then see the real bar. Five rounds, from margin to bad-loan charges.")}
      >
        <PodiumGame metrics={metrics} bankNames={bankNames} copy={copy} />
      </GameCard>

      <GameCard
        id="game-pound"
        icon={<Banknote className="h-5 w-5 text-[#8C3A46]" />}
        title={text("gamePoundTitle", "Follow the pound")}
        blurb={text("gamePoundBlurb", "Every £1 a bank earns is split three ways: running costs, bad-loan charges and profit. Switch banks and watch the balance shift.")}
      >
        <PoundSplit split={split} bankNames={bankNames} copy={copy} />
      </GameCard>

      <GameCard
        id="game-run-bank"
        icon={<Play className="h-5 w-5 text-[#10243E]" />}
        title={text("gameRunTitle", "Run your own bank for a year")}
        blurb={text("gameRunBlurb", "Four quarters, four decisions. Grow the book, defend the margin, or protect the capital — and see where the year ends.")}
      >
        <RunBankGame events={events} copy={copy} />
      </GameCard>
    </div>
  );
}
