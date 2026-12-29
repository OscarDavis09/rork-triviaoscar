import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Landmark, ShieldAlert, TrendingUp } from "lucide-react";

import { MiniGames } from "@/components/bank-games";

import { DEFAULT_CONTENT, type SiteContentData } from "@/lib/content";

const MAIN_PAGE = "/";

function bankText(content: SiteContentData, key: string, fallback: string): string {
  const value = content.bankCopy?.[key];
  return typeof value === "string" ? value : fallback;
}

const SOURCES = [
  { label: "Secure Trust Bank — 2025 annual results", href: "https://www.securetrustbank.com/investor-relations/document-library/press-release-2025-final-905476464137" },
  { label: "Secure Trust Bank — first-half 2026 results (13 August 2026)", href: "https://www.securetrustbank.com/investor-relations/document-library/press-release-2026-interim-9422267049" },
  { label: "Metro Bank — full-year 2025 results (4 March 2026)", href: "https://www.metrobankonline.co.uk/about-us/press-releases/news/metro-bank-full-year-results-2025/" },
  { label: "Metro Bank — Q3 2026 trading update (4 November 2026)", href: "https://www.metrobankonline.co.uk/globalassets/trading-update/trading-update-q3-2026.pdf" },
  { label: "Metro Bank — strategic review and formal sale process (12 November 2026)", href: "https://www.metrobankonline.co.uk/globalassets/documents/investor_documents/2026/announcement-november-2026.pdf" },
  { label: "Arbuthnot Banking Group — audited final results for 2025 (26 March 2026)", href: "https://www.londonstockexchange.com/en/news/article/ARBB/audited-final-results-for-the-year-to-31-12-2025/17520474" },
  { label: "Arbuthnot Banking Group — Q3 2026 trading update (22 October 2026)", href: "https://www.arbuthnotlatham.co.uk/group/news-media/press-releases/third_quarter_update_2026" },
];

type BankKey = "stb" | "mtro" | "arbb";

const BANK_STYLE: Record<BankKey, { name: string; short: string; color: string }> = {
  stb: { name: "Secure Trust Bank", short: "STB", color: "#0E7C7B" },
  mtro: { name: "Metro Bank", short: "MTRO", color: "#C98A1B" },
  arbb: { name: "Arbuthnot", short: "ARBB", color: "#8C3A46" },
};


type ChartDef = { title: string; note: string; values: Record<BankKey, number>; format: (n: number) => string };
function buildCharts(c: SiteContentData): ChartDef[] {
  return [
    {
      title: bankText(c, "chartNimTitle", "Net interest margin"),
      note: bankText(c, "chartNimNote", "FY2025. STB continuing business; Arbuthnot average margin."),
      values: c.metrics.nim,
      format: (n) => n.toFixed(2).replace(/\.?0+$/, "") + "%",
    },
    {
      title: bankText(c, "chartCirTitle", "Cost-to-income ratio"),
      note: bankText(c, "chartCirNote", "FY2025 for STB and Arbuthnot (calculated). Metro bar shows the midpoint of its 70–75% guidance for 2026. Lower is better."),
      values: c.metrics.cir,
      format: (n) => n.toFixed(1).replace(/\.0$/, "") + "%",
    },
    {
      title: bankText(c, "chartCet1Title", "CET1 capital ratio"),
      note: bankText(c, "chartCet1Note", "31 December 2025. Higher means a bigger capital buffer."),
      values: c.metrics.cet1,
      format: (n) => n.toFixed(1) + "%",
    },
  ];
}

function BarChart({ chart, content }: { chart: ChartDef; content: SiteContentData }) {
  const max = Math.max(...Object.values(chart.values)) * 1.15;
  return (
    <div className="rounded-2xl border border-[#D9DEE6] bg-white p-5">
      <h3 className="text-base font-bold text-[#10243E]">{chart.title}</h3>
      <div className="mt-4 space-y-3">
        {(Object.keys(BANK_STYLE) as BankKey[]).map((key) => {
          const bank = BANK_STYLE[key];
          const bankName = bankText(content, key === "stb" ? "chartBankStb" : key === "mtro" ? "chartBankMetro" : "chartBankArb", bank.name);
          const value = chart.values[key];
          return (
            <div key={key}>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-[#3D4A5E]">{bankName}</span>
                <span className="font-bold tabular-nums text-[#10243E]">{chart.format(value)}</span>
              </div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#EDF0F4]">
                <div className="h-full rounded-full" style={{ width: String((value / max) * 100) + "%", background: bank.color }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#71809A]">{chart.note}</p>
    </div>
  );
}

type SliderProps = { label: string; value: number; min: number; max: number; step: number; suffix: string; onChange: (n: number) => void };
function Slider({ label, value, min, max, step, suffix, onChange }: SliderProps) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-[#3D4A5E]">{label}</span>
        <span className="text-base font-bold tabular-nums text-[#10243E]">{value.toFixed(step < 1 ? 1 : 0)}{suffix}</span>
      </span>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[#0E7C7B]"
        aria-label={label}
      />
    </label>
  );
}

function WhatIfTool({ content }: { content: SiteContentData }) {
  const [book, setBook] = useState(3.3);
  const [nim, setNim] = useState(4.7);
  const [cir, setCir] = useState(45);
  const [cor, setCor] = useState(1.0);
  const [growth, setGrowth] = useState(10);

  const lending = book * 1000; // £m
  const income = lending * ((nim + 0.6) / 100); // NIM plus an assumed 0.6% fee/other income
  const costs = income * (cir / 100);
  const impairments = lending * (cor / 100);
  const pbt = income - costs - impairments;
  const book3 = book * Math.pow(1 + growth / 100, 3);
  const money = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

  const rows: Array<[string, string]> = [
    [bankText(content, "toolIncome", "Income (margin + fees)"), "£" + money.format(income) + "m"],
    [bankText(content, "toolCosts", "Operating costs"), "£" + money.format(costs) + "m"],
    [bankText(content, "toolImpairments", "Impairments"), "£" + money.format(impairments) + "m"],
    [bankText(content, "toolProfit", "Profit before tax"), "£" + money.format(pbt) + "m"],
  ];

  return (
    <div className="rounded-2xl border border-[#10243E]/15 bg-white p-6 shadow-sm">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <Slider label={bankText(content, "toolBookLabel", "Lending book (£ billion)") } value={book} min={0.5} max={10} step={0.1} suffix="bn" onChange={setBook} />
          <Slider label={bankText(content, "toolNimLabel", "Net interest margin") } value={nim} min={2} max={6.5} step={0.1} suffix="%" onChange={setNim} />
          <Slider label={bankText(content, "toolCirLabel", "Cost-to-income ratio") } value={cir} min={30} max={95} step={1} suffix="%" onChange={setCir} />
          <Slider label={bankText(content, "toolCorLabel", "Cost of risk (bad loans)") } value={cor} min={0} max={2.5} step={0.1} suffix="%" onChange={setCor} />
          <Slider label={bankText(content, "toolGrowthLabel", "Annual lending growth") } value={growth} min={0} max={20} step={1} suffix="%" onChange={setGrowth} />
        </div>
        <div>
          <dl className="divide-y divide-[#EDF0F4]">
            {rows.map(([label, value], index) => (
              <div key={label} className="flex items-baseline justify-between py-2.5">
                <dt className="text-sm text-[#3D4A5E]">{label}</dt>
                <dd className={index === 3 ? "text-xl font-extrabold tabular-nums text-[#10243E]" : "font-bold tabular-nums text-[#10243E]"}>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-xl bg-[#F2F6F9] p-4 text-sm leading-relaxed text-[#3D4A5E]">
            {bankText(content, "toolGrowthSentence", "At")} <strong>{growth}%</strong> {bankText(content, "toolGrowthTail", "annual growth the book reaches about")} <strong>£{book3.toFixed(1)} billion</strong> {bankText(content, "toolGrowthEnd", "in three years.")}{" "}
            {bankText(content, "toolRule", "A useful rule of thumb: every")} <strong>0.1%</strong> {bankText(content, "toolRuleMiddle", "of margin on a")} <strong>£{book.toFixed(1)}bn</strong> {bankText(content, "toolRuleEnd", "book is worth about")}{" "}
            <strong>£{money.format(book * 10)}m</strong> {bankText(content, "toolRuleTail", "of yearly profit before tax — if the loans stay good.")}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#71809A]">
            {bankText(content, "toolDisclaimer", "Illustrative only. It assumes fee income of 0.6% of lending and that costs, margin and losses move exactly as you set them. Real banks also hold treasury assets, other income and one-off items. It is a thinking tool, not a forecast.")}
          </p>
        </div>
      </div>
    </div>
  );
}


export default function BankReview({ content = DEFAULT_CONTENT }: { content?: SiteContentData }) {
  const charts = buildCharts(content);
  return (
    <div className="min-h-[100dvh] bg-[#F6F7F9] font-sans text-[#1B2A3F] antialiased">
      <header className="bg-[#10243E] text-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <span className="flex items-center gap-2.5">
            <img src="/icon.png" alt="" aria-hidden="true" className="h-8 w-8 rounded-lg" />
            <span className="text-[17px] font-bold tracking-tight">{bankText(content, "brand", "Interactive Education")}</span>
          </span>
          <a href={MAIN_PAGE} className="inline-flex items-center gap-1.5 rounded-full border border-white/35 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-[#10243E]">
            <ArrowLeft className="h-4 w-4" /> {bankText(content, "returnMain", "Return to main page")}
          </a>
        </div>
        <div className="mx-auto w-full max-w-5xl px-4 pb-14 pt-8 sm:px-6 sm:pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7FC8C7]">{bankText(content, "eyebrow", "Interactive Education · Business research")}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-[1.1] sm:text-5xl">{bankText(content, "pageTitle", "Small banks, big questions")}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#C3CFE0]">{content.heroIntro}</p>
          <p className="mt-4 text-sm text-[#8FA3BC]">{bankText(content, "metaLine", "Independent analysis · December 2026 · Figures from the banks own published results · Not investment advice")}</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        {/* verdict */}
        <section aria-labelledby="verdict" className="rounded-2xl bg-[#10243E] p-6 text-white sm:p-8">
          <h2 id="verdict" className="flex items-center gap-2 text-xl font-bold"><TrendingUp className="h-5 w-5 text-[#7FC8C7]" /> {bankText(content, "verdictHeading", "The verdict in 30 seconds")}</h2>
          <p className="mt-3 leading-relaxed text-[#C3CFE0]">{content.verdict}</p>
        </section>

        {/* STB deep dive */}
        <section aria-labelledby="stb-heading" className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0E7C7B]">{bankText(content, "deepDiveLabel", "The deep dive")}</p>
          <h2 id="stb-heading" className="mt-2 font-serif text-3xl font-bold text-[#10243E]">{bankText(content, "stbHeading", "Secure Trust Bank: narrower, cheaper, more profitable")}</h2>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {content.stats.map(({ label, value, sub }) => (
              <div key={label} className="rounded-2xl border border-[#D9DEE6] bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-[#71809A]">{label}</p>
                <p className="mt-1 text-3xl font-extrabold tabular-nums text-[#10243E]">{value}</p>
                <p className="mt-1 text-xs text-[#71809A]">{sub}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#71809A]">{bankText(content, "proFormaNote", "*Pro forma for the Consumer Vehicle Finance sale, which completed on 25 February 2026. By 30 June 2026 the CET1 ratio was 14.3%.")}</p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 leading-relaxed text-[#3D4A5E]">
              <h3 className="text-lg font-bold text-[#10243E]">{bankText(content, "whatItDoesHeading", "What it does")}</h3>
              <p>
                {content.deepPara1}
              </p>
              <h3 className="text-lg font-bold text-[#10243E]">{bankText(content, "bigChangeHeading", "The big change: simpler and better capitalised")}</h3>
              <p>
                {content.deepPara2}
              </p>
            </div>
            <div className="space-y-4 leading-relaxed text-[#3D4A5E]">
              <h3 className="text-lg font-bold text-[#10243E]">{bankText(content, "aimsHeading", "What it is aiming for")}</h3>
              <div className="overflow-hidden rounded-2xl border border-[#D9DEE6]">
                <table className="w-full text-left text-sm">
                  <thead><tr className="bg-[#10243E] text-white"><th className="px-4 py-2.5 font-semibold">{bankText(content, "targetColumn", "Medium-term target")}</th><th className="px-4 py-2.5 text-right font-semibold">{bankText(content, "goalColumn", "Goal")}</th></tr></thead>
                  <tbody className="divide-y divide-[#EDF0F4] bg-white">
                    <tr><td className="px-4 py-2.5">{bankText(content, "targetLendingGrowth", "Net lending growth")}</td><td className="px-4 py-2.5 text-right font-bold tabular-nums">{content.targetValues[0]}</td></tr>
                    <tr><td className="px-4 py-2.5">{bankText(content, "targetRoae", "Return on average equity")}</td><td className="px-4 py-2.5 text-right font-bold tabular-nums">{content.targetValues[1]}</td></tr>
                    <tr><td className="px-4 py-2.5">{bankText(content, "targetCir", "Cost-to-income ratio")}</td><td className="px-4 py-2.5 text-right font-bold tabular-nums">{content.targetValues[2]}</td></tr>
                    <tr><td className="px-4 py-2.5">{bankText(content, "targetCet1", "CET1 ratio")}</td><td className="px-4 py-2.5 text-right font-bold tabular-nums">{content.targetValues[3]}</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                {content.aimingPara}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E5D9BE] bg-[#FBF6E9] p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#10243E]"><ShieldAlert className="h-5 w-5 text-[#C98A1B]" /> {bankText(content, "risksHeading", "The risks to watch")}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-[#5C5140]">{content.risks.map((risk) => (<li key={risk}>{risk}</li>))}</ul>
          </div>
        </section>

        {/* comparison */}
        <section aria-labelledby="compare-heading" className="mt-14">
          <h2 id="compare-heading" className="font-serif text-3xl font-bold text-[#10243E]">{bankText(content, "compareHeading", "How the three compare")}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#3D4A5E]">
            {bankText(content, "compareIntro", "Different banks slice their numbers differently — Secure Trust reports continuing business, Metro reports underlying figures — so treat this as a guide and follow the source links. One pattern is clear: margin is not efficiency. Arbuthnot earns the same 4.7% margin as Secure Trust but spends far more of each pound it makes.")}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {charts.map((chart) => <BarChart key={chart.title} chart={chart} content={content} />)}
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#D9DEE6] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-[#10243E] text-white">
                  <th className="px-4 py-3 font-semibold">{bankText(content, "tableDate", "FY2025 (year to 31 Dec 2025)")}</th>
                  <th className="px-4 py-3 font-semibold">{bankText(content, "stbName", "Secure Trust")}</th>
                  <th className="px-4 py-3 font-semibold">{bankText(content, "metroName", "Metro Bank")}</th>
                  <th className="px-4 py-3 font-semibold">{bankText(content, "arbuthnotName", "Arbuthnot")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0F4]">
                {content.table.map((row) => (
                  <tr key={row.label}>
                    <th className="px-4 py-3 font-medium text-[#3D4A5E]">{row.label}</th>
                    <td className="px-4 py-3 font-semibold tabular-nums text-[#10243E]">{row.stb}</td>
                    <td className="px-4 py-3 tabular-nums text-[#3D4A5E]">{row.mtro}</td>
                    <td className="px-4 py-3 tabular-nums text-[#3D4A5E]">{row.arbb}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-[#71809A]">{bankText(content, "tableFootnote", "*Arbuthnot reported £1.42bn of liquidity above its regulatory minimum at the end of 2025 — a strength, but also money not lent to customers.")}</p>
        </section>

        {/* Metro & Arbuthnot */}
        <section aria-labelledby="others-heading" className="mt-14 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#D9DEE6] bg-white p-6">
            <h2 id="others-heading" className="font-serif text-2xl font-bold text-[#10243E]">{bankText(content, "metroHeading", "Metro Bank: turnaround, then a sale process")}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-[#3D4A5E]">{content.metroParas.map((p) => (<p key={p}>{p}</p>))}</div>
          </article>
          <article className="rounded-2xl border border-[#D9DEE6] bg-white p-6">
            <h2 className="font-serif text-2xl font-bold text-[#10243E]">{bankText(content, "arbuthnotHeading", "Arbuthnot: private, safe, and costly")}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-[#3D4A5E]">{content.arbbParas.map((p) => (<p key={p}>{p}</p>))}</div>
          </article>
        </section>

        {/* what-if */}
        <section aria-labelledby="whatif-heading" className="mt-14">
          <h2 id="whatif-heading" className="font-serif text-3xl font-bold text-[#10243E]">{bankText(content, "whatIfHeading", "Try it yourself: what makes a bank profitable?")}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#3D4A5E]">
            {bankText(content, "whatIfIntro", "A bank makes money three ways: charge more for loans than deposits cost (margin), spend less (cost-to-income), and lose less to bad loans (cost of risk). Drag the sliders — the defaults are roughly Secure Trust in 2025.")}
          </p>
          <div className="mt-5"><WhatIfTool content={content} /></div>
        </section>

        {/* mini-games */}
        <section aria-labelledby="games-heading" className="mt-14">
          <h2 id="games-heading" className="font-serif text-3xl font-bold text-[#10243E]">{bankText(content, "miniGamesHeading", "Play the numbers: four mini-games")}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#3D4A5E]">
            {bankText(content, "miniGamesIntro", "Reading a bank review is one thing; making the calls yourself is another. Each game below uses the real 2025 figures from the comparison above — no tricks, just the trade-offs the banks actually face.")}
          </p>
          <div className="mt-5"><MiniGames content={content} /></div>
        </section>

        {/* recommendations */}
        <section aria-labelledby="recs-heading" className="mt-14">
          <h2 id="recs-heading" className="font-serif text-3xl font-bold text-[#10243E]">{bankText(content, "recommendationsHeading", "Recommendations for Secure Trust Bank")}</h2>
          <ol className="mt-5 space-y-4">
            {content.recs.map(({ title, body }, i) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-[#D9DEE6] bg-white p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0E7C7B] text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-bold text-[#10243E]">{title}</h3>
                  <p className="mt-1 leading-relaxed text-[#3D4A5E]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* sources */}
        <section aria-labelledby="sources-heading" className="mt-14 border-t border-[#D9DEE6] pt-8">
          <h2 id="sources-heading" className="flex items-center gap-2 text-xl font-bold text-[#10243E]"><Landmark className="h-5 w-5 text-[#0E7C7B]" /> {bankText(content, "sourcesHeading", "Sources")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#71809A]">
            {bankText(content, "sourcesIntro", "Every figure above comes from these published documents. Definitions differ by bank (continuing vs underlying vs adjusted), which the charts and table flag. Figures are as reported; ratios calculated from reported income and expenses are marked as such.")}
          </p>
          <ul className="mt-4 space-y-2">
            {SOURCES.map((s, i) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1.5 font-medium text-[#0B5C5B] underline-offset-4 hover:underline">
                  {bankText(content, `source${i + 1}`, s.label)}<ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#10243E] p-6 text-white">
            <p className="max-w-xl text-sm leading-relaxed text-[#C3CFE0]">
              {bankText(content, "closingDisclaimer", "Interactive Education is an independent research project. This review is analysis of published information, not investment advice, and is not affiliated with any bank mentioned.")}
            </p>
            <a href={MAIN_PAGE} className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#10243E] transition hover:bg-[#E8EDF3]">
              <ArrowLeft className="h-4 w-4" /> {bankText(content, "returnMain", "Return to main page")}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D9DEE6] bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-[#71809A] sm:px-6">
          <p>© {bankText(content, "footerLine", "Interactive Education · Small banks, big questions · December 2026")}</p>
          <a href={MAIN_PAGE} className="font-medium text-[#10243E] underline-offset-4 hover:underline">{bankText(content, "footerLink", "interactiveeducation.org")}</a>
        </div>
      </footer>
    </div>
  );
}
