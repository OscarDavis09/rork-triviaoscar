
import { ArrowRight, ArrowDown, Gamepad2, Play, TrendingUp, Zap, Info } from "lucide-react";

import type { SiteContentData } from "@/lib/content";

const TRIVIA_URL = "https://triviaoscar.rork.app";

type Project = {
  title: string;
  kind: string;
  summary: string;
  chips: string[];
  image: string;
  imageAlt: string;
  url?: string;
  cta: string;
  finance?: boolean;
  race?: boolean;
  simulator?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "Oscar’s Trivia",
    kind: "Game · Trivia",
    summary:
      "A game-show trivia night hosted by Oscar the owl. Race the 15-second clock, build a streak, and learn something from the explanation after every answer — across Classic, Endless, Survival and a Daily Challenge.",
    chips: ["1,000+ questions", "22 categories", "4 game modes", "Daily Challenge", "Free · no downloads"],
    image: "/images/owl_present.png",
    imageAlt: "Oscar the owl in a gold bow tie, presenting Oscar’s Trivia",
    url: TRIVIA_URL,
    cta: "Play Oscar’s Trivia",
  },
  {
    title: "Small banks, big questions",
    kind: "Finance · Research",
    summary:
      "An independent review of three small listed UK banks — Secure Trust, Metro and Arbuthnot — compared on margin, costs, capital and returns. Includes a Secure Trust deep dive, five recommendations, a what-if profitability tool and linked sources for every figure.",
    chips: ["3 banks compared", "Secure Trust deep dive", "What-if tool", "Every figure sourced"],
    image: "/images/owl_present.png",
    imageAlt: "Bar charts comparing three UK banks on margin, costs and capital",
    url: "/bank-review",
    cta: "Read the review",
    finance: true,
  },
  {
    title: "Exam Simulator",
    kind: "Education · Exam practice",
    summary: "Create original GCSE and A-level practice papers by qualification, exam board and subject. Complete papers online, save your progress and review indicative feedback.",
    chips: ["GCSE & A-level", "Six exam boards", "Original practice papers", "Autosave"],
    image: "",
    imageAlt: "Exam Simulator — original GCSE and A-level practice papers",
    url: "/exam-simulator",
    cta: "Build a practice paper",
    race: true,
    simulator: true,
  },
  {
    title: "Exam Race",
    kind: "Education · Revision game",
    summary:
      "Think fast, answer accurately and race against 19 simulated rivals. Choose GCSE or A-level, pick a subject and compete in a timed quiz. Every question includes an explanation to help you learn as you play.",
    chips: ["GCSE & A-level", "19 rivals", "5 subjects", "Timed questions", "Free · no downloads"],
    image: "",
    imageAlt: "Exam Race — compete against 19 rivals",
    url: "/exam-race",
    cta: "Play Exam Race",
    race: true,
  },
];

type HomeCopy = Record<string, unknown>;

function homeText(content: { homeCopy?: HomeCopy } | undefined, key: string, fallback: string): string {
  const value = content?.homeCopy?.[key];
  return typeof value === "string" ? value : fallback;
}

function homeList(content: { homeCopy?: HomeCopy } | undefined, key: string, fallback: string[]): string[] {
  const value = content?.homeCopy?.[key];
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value : fallback;
}

function BrandMark({ content }: { content?: { homeCopy?: HomeCopy } }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/icon.png" alt="" aria-hidden="true" className="h-8 w-8 rounded-lg shadow-sm" />
      <span className="text-[17px] font-bold tracking-tight text-[#17181C]">{homeText(content, "brand", "Interactive Education")}</span>
    </span>
  );
}

function ProjectCard({ project, content }: { project: Project; content?: { homeCopy?: HomeCopy } }) {
  return (
    <a
      href={project.url}
      aria-label={`${homeText(content, project.simulator ? "simulatorCta" : project.race ? "raceCta" : project.finance ? "bankCta" : "triviaCta", project.cta)} — open ${homeText(content, project.simulator ? "simulatorTitle" : project.race ? "raceTitle" : project.finance ? "bankTitle" : "triviaTitle", project.title)}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-[0_1px_3px_rgba(23,24,28,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-[#D8D3C6] hover:shadow-[0_12px_32px_rgba(23,24,28,0.10)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17181C]"
    >
      <span
        className="relative block overflow-hidden"
        style={{
          background: project.finance
            ? "linear-gradient(135deg, #E8EEF4 0%, #FFFFFF 58%, #DCE8EC 100%)"
            : project.simulator
              ? "linear-gradient(135deg, #102A43 0%, #1D4968 100%)"
              : project.race
                ? "radial-gradient(120% 150% at 50% 0%, #164E63 0%, #101827 72%)"
              : "radial-gradient(120% 150% at 50% 0%, #5A3A14 0%, #1C1217 68%)",
        }}
      >
        {project.finance ? (
          <svg viewBox="0 0 340 176" role="img" aria-label={homeText(content, project.race ? (project.title === "Exam Simulator" ? "simulatorAlt" : "raceAlt") : project.finance ? "bankAlt" : "triviaAlt", project.imageAlt)} className="mx-auto h-44 w-auto py-4">
            <rect x="52" y="34" width="52" height="104" rx="4" fill="#0E7C7B" />
            <rect x="144" y="66" width="52" height="72" rx="4" fill="#C98A1B" />
            <rect x="236" y="48" width="52" height="90" rx="4" fill="#8C3A46" />
            <line x1="40" y1="138" x2="300" y2="138" stroke="#10243E" strokeOpacity="0.22" strokeWidth="1.5" />
            <text x="78" y="158" textAnchor="middle" fill="#3D4A5E" fontSize="12" fontWeight="600">{homeText(content, "chartStbLabel", "STB")}</text>
            <text x="170" y="158" textAnchor="middle" fill="#C3CFE0" fontSize="12" fontWeight="600">{homeText(content, "chartMetroLabel", "MTRO")}</text>
            <text x="262" y="158" textAnchor="middle" fill="#C3CFE0" fontSize="12" fontWeight="600">{homeText(content, "chartArbLabel", "ARBB")}</text>
            
            <text x="170" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">{homeText(content, "chartMetroValue", "72.5%")}</text>
            <text x="262" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">{homeText(content, "chartArbValue", "86.9%")}</text>
          </svg>
        ) : project.simulator ? (
          <div className="mx-auto flex h-44 items-center justify-center gap-3 px-4 text-white">
            <div className="w-52 rounded-lg border border-white/30 bg-white p-4 text-[#173B5E] shadow-xl -rotate-2">
              <div className="border-b border-[#DCE3EA] pb-2 text-[9px] font-bold uppercase tracking-[.2em]">Interactive Education</div>
              <div className="mt-3 text-sm font-bold">GCSE · A-level</div>
              <div className="mt-1 text-[10px] text-[#526579]">Original practice examination</div>
              <div className="mt-4 space-y-2"><div className="h-1.5 w-full rounded bg-[#DCE3EA]"/><div className="h-1.5 w-4/5 rounded bg-[#DCE3EA]"/><div className="mt-3 h-8 rounded border border-dashed border-[#9CB2C5]"/></div>
            </div>
            <div className="text-right"><div className="text-3xl font-semibold">01</div><div className="text-xs uppercase tracking-widest text-[#D5E5F1]">Your next paper</div></div>
          </div>
        ) : project.race ? (
          <div className="mx-auto flex h-44 items-center justify-center gap-3 px-4">
            <div className="rounded-xl border border-cyan-200/40 bg-cyan-300/10 px-5 py-4 text-center text-cyan-100">
              <div className="text-3xl font-black">19</div>
              <div className="text-xs font-bold uppercase tracking-wider">{homeText(content, "raceRivalsLabel", "Rivals")}</div>
            </div>
            <div className="text-2xl font-black text-white">{homeText(content, "raceVsLabel", "VS")}</div>
            <div className="rounded-xl border border-amber-200/40 bg-amber-300/10 px-5 py-4 text-center text-amber-100">
              <div className="text-2xl font-black">{homeText(content, "raceYouLabel", "YOU")}</div>
              <div className="text-xs font-bold uppercase tracking-wider">{homeText(content, "raceWord", "Race")}</div>
            </div>
            <Zap className="absolute right-5 top-16 h-7 w-7 text-amber-300" />
          </div>
        ) : (
          <img src={project.image} alt={homeText(content, project.race ? "raceAlt" : project.finance ? "bankAlt" : "triviaAlt", project.imageAlt)} className="mx-auto h-44 w-auto object-contain py-4 transition duration-200 group-hover:scale-[1.02]" />
        )}
        <span className={`absolute left-4 top-4 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest ${project.finance ? "bg-black/45 text-[#F4C453]" : "bg-black/45 text-[#F4C453]"}`}>
          {homeText(content, project.simulator ? "simulatorKind" : project.race ? "raceKind" : project.finance ? "bankKind" : "triviaKind", project.kind)}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="block text-xl font-bold tracking-tight text-[#17181C]">{homeText(content, project.race ? "raceTitle" : project.finance ? "bankTitle" : "triviaTitle", project.title)}</span>
        <span className="mt-2 block flex-1 leading-relaxed text-[#4B4E57]">{homeText(content, project.simulator ? "simulatorSummary" : project.race ? "raceSummary" : project.finance ? "bankSummary" : "triviaSummary", project.summary)}</span>
        <span className="mt-4 flex flex-wrap gap-1.5" aria-label={`${homeText(content, project.race ? "raceTitle" : project.finance ? "bankTitle" : "triviaTitle", project.title)} highlights`}>
          {homeList(content, project.simulator ? "simulatorChips" : project.race ? "raceChips" : project.finance ? "bankChips" : "triviaChips", project.chips).map((chip) => (
            <span key={chip} className="rounded-full bg-[#F1EFE8] px-2.5 py-1 text-xs font-medium text-[#5C5F66]">
              {chip}
            </span>
          ))}
        </span>
        <span className={`mt-6 inline-flex items-center gap-1.5 font-semibold ${project.finance ? "text-[#8A5E0B]" : "text-[#8A5E0B]"}`}>
          {project.finance ? <TrendingUp className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
          {homeText(content, project.race ? "raceCta" : project.finance ? "bankCta" : "triviaCta", project.cta)}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>
  );
}

export default function OscarInteractiveHome({ content }: { content?: SiteContentData }) {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-[100dvh] bg-[#F7F6F3] font-sans text-[#17181C] antialiased">
      <header className="border-b border-[#E4E1D8] bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <BrandMark content={content} />
          <nav aria-label="Main" className="flex items-center gap-1 text-sm font-medium">
            <a href="#projects" className="rounded-full px-3 py-2 text-[#4B4E57] transition hover:bg-[#F1EFE8] hover:text-[#17181C]">{homeText(content, "navProjects", "Projects")}</a>
            <a href="/about" className="rounded-full px-3 py-2 text-[#4B4E57] transition hover:bg-[#F1EFE8] hover:text-[#17181C]">{homeText(content, "navAbout", "About")}</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <section className="mx-auto max-w-3xl pb-14 pt-16 text-center sm:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A5E0B]">{homeText(content, "heroEyebrow", "Interactive Education")}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#17181C] sm:text-6xl">
            {homeText(content, "heroTitle", "Project Centre")}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#5C5F66]">
            {content?.homeHeroIntro ?? "Interactive Education brings together interactive games, learning experiences and independent projects. Explore each one below and jump straight in — no downloads or accounts needed."}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[#17181C] px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#2A2C33] active:translate-y-px">
              {homeText(content, "browseButton", "Browse the projects")}<ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section id="projects" className="scroll-mt-6 pb-16" aria-labelledby="projects-heading">
          <div className="flex flex-wrap items-end justify-between gap-2 border-t border-[#E4E1D8] pt-10">
            <div>
              <h2 id="projects-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">{homeText(content, "projectsHeading", "Projects")}</h2>
              <p className="mt-1.5 text-[#5C5F66]">
                {content?.homeProjectsIntro ?? "A short summary on every box — press a box, or its button, to jump in."}
              </p>
            </div>
            <p className="text-sm font-medium text-[#8A8D94]">{homeText(content, "projectsAvailable", "4 available · more coming soon")}</p>
          </div>

          <div className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.title}
                content={content}
                project={{
                  ...project,
                  summary:
                    project.title === "Oscar’s Trivia"
                      ? (content?.hubTriviaSummary ?? project.summary)
                      : project.title === "Small banks, big questions"
                        ? (content?.hubBankSummary ?? project.summary)
                        : project.title === "Exam Race"
                          ? (content?.hubExamRaceSummary ?? project.summary)
                          : project.summary,
                }}
              />
            ))}

            <article className="flex flex-col items-start rounded-2xl border border-dashed border-[#CFCCC0] bg-white/60 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#F1EFE8] text-[#8A8D94]">
                <Gamepad2 className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#17181C]">{homeText(content, "nextProjectTitle", "The next project")}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-[#5C5F66]">
                {content?.comingSoonText ?? "Something new is in the works at Interactive Education. When it’s ready, it will get its own box right here — a short summary up top, and a button to jump straight in."}
              </p>
              <p className="mt-5">
                <span className="inline-flex cursor-default items-center rounded-full bg-[#F1EFE8] px-3 py-1.5 text-sm font-medium text-[#8A8D94]" aria-disabled="true">
                  {homeText(content, "comingSoonLabel", "Coming soon")}
                </span>
              </p>
            </article>
          </div>
        </section>

        <section id="about" className="scroll-mt-6 border-t border-[#E4E1D8] py-10" aria-labelledby="about-heading">
          <a href="/about" className="group flex flex-col gap-3 rounded-2xl border border-[#E4E1D8] bg-white p-6 shadow-[0_1px_3px_rgba(23,24,28,0.04)] transition hover:-translate-y-0.5 hover:border-[#D8D3C6] hover:shadow-[0_10px_28px_rgba(23,24,28,0.08)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#F1EFE8] text-[#8A5E0B]"><Info className="h-5 w-5" /></span>
              <span>
                <span id="about-heading" className="block text-xl font-bold tracking-tight text-[#17181C]">{homeText(content, "aboutHeading", "About Interactive Education")}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[#5C5F66]">Learn more about the projects, get in touch or share your feedback.</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold text-[#8A5E0B] sm:shrink-0">Explore About, Contact & Feedback <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </a>
        </section>
      </main>

      <footer className="border-t border-[#E4E1D8] bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-[#8A8D94] sm:px-6">
          <p>© {year} {homeText(content, "footerCopyright", "Interactive Education. All projects in one place.")}</p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium text-[#4B4E57]">
            <a href="/about" className="transition hover:text-[#17181C]">About</a>
            <a href="/about#feedback" className="transition hover:text-[#17181C]">Feedback</a>
            <a href="/about#contact" className="transition hover:text-[#17181C]">Contact us</a>
            <a href="#projects" className="inline-flex items-center gap-1.5 transition hover:text-[#17181C]">{homeText(content, "footerBack", "Back to the projects")}<ArrowRight className="h-4 w-4" /></a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
