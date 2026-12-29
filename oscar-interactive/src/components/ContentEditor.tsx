import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Lock, RotateCcw, Save, LogOut, Search, ChevronDown, ChevronRight } from "lucide-react";

import type { SiteContentData } from "@/lib/content";
import { getEditorContent, resetContent, saveContent, verifyPassword } from "@/lib/content.functions";

const SESSION_KEY = "oi-edit-password";
const TRIVIA_SESSION_KEY = "oi-trivia-edit-password";

const SECTION_TITLES: Record<string, string> = {
  hubTriviaSummary: "Main page — Oscar’s Trivia box summary",
  hubExamRaceSummary: "Main page — Exam Race box summary",
  examRaceCopy: "Exam Race — in-game wording",
  examRaceQuestionBanks: "Exam Race — editable question banks",
  examRaceGeneralQuestions: "Exam Race — general revision question bank",
  hubBankSummary: "Main page — Bank review box summary",
  homeHeroIntro: "Main page — big intro under the heading",
  homeProjectsIntro: "Main page — line above the project boxes",
  comingSoonText: "Main page — “The next project” box text",
  aboutPara1: "Main page — About paragraph 1",
  aboutPara2Before: "Main page — About paragraph 2 (before the Oscar’s Trivia link)",
  aboutPara2After: "Main page — About paragraph 2 (after the Oscar’s Trivia link)",
  aboutBankBefore: "Main page — About bank paragraph (before the bank review link)",
  aboutBankAfter: "Main page — About bank paragraph (after the bank review link)",
  aboutRaceProject: "About page — Exam Race project description",
  heroIntro: "Bank review — opening paragraph",
  verdict: "Bank review — verdict box",
  stats: "Bank review — headline figures (Secure Trust)",
  deepPara1: "Bank review — “What it does” paragraph",
  deepPara2: "Bank review — “The big change” paragraph",
  aimingPara: "Bank review — targets paragraph",
  targetValues: "Bank review — target table values",
  risks: "Bank review — risk bullets",
  metroParas: "Bank review — Metro Bank section",
  arbbParas: "Bank review — Arbuthnot section",
  recs: "Bank review — recommendations",
  metrics: "Bank review — chart numbers",
  table: "Bank review — comparison table",
  triviaContent: "Oscar’s Trivia — all registered wording",
  homeCopy: "Main page — navigation, headings, project cards and footer",
  bankCopy: "Bank review — headings, chart labels, explanations and navigation",
  "triviaContent.gameCopy": "Oscar’s Trivia — gameplay wording",
  "triviaContent.gameData": "Oscar’s Trivia — categories, modes and achievements",
  "triviaContent.questionBank": "Oscar’s Trivia — question bank",
};

const KEY_LABELS: Record<string, string> = {
  stb: "Secure Trust",
  mtro: "Metro Bank",
  arbb: "Arbuthnot",
  nim: "Net interest margin chart",
  cir: "Cost-to-income chart",
  cet1: "CET1 capital ratio / impact",
  label: "Label",
  value: "Value",
  sub: "Note underneath",
  title: "Heading",
  correctAnswerIndex: "Correct answer index (0–3)",
  difficulty: "Difficulty label",
  topic: "Topic",
  subtopic: "Subtopic",
  correct: "Correct answer index (0–3)",
  answer: "Correct answer index (0–3)",
  q: "Question text",
  why: "Explanation",
  better: "Better result",
  pbt: "Profit impact",
  cor: "Cost-of-risk impact",
  question: "Question text",
  explanation: "Explanation",
  learningObjective: "Learning objective",
  body: "Text",
};

type Leaf = { path: string[]; text: string; isNumber: boolean };

function collectLeaves(value: unknown, path: string[], out: Leaf[]) {
  if (typeof value === "string") {
    out.push({ path, text: value, isNumber: false });
  } else if (typeof value === "number") {
    out.push({ path, text: String(value), isNumber: true });
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => collectLeaves(item, [...path, String(i)], out));
  } else if (typeof value === "object" && value !== null) {
    Object.entries(value).forEach(([k, v]) => {
      if (path.includes("questionBank") && ["id", "category", "difficulty"].includes(k)) return;
      if (path.includes("examRaceQuestionBanks") && ["id", "qualification", "subject", "examBoard", "specificationCode", "specificationVersion", "tier", "questionType", "specificationReference", "originalityChecked"].includes(k)) return;
      if (path.includes("examRaceGeneralQuestions") && ["subject", "level"].includes(k)) return;
      collectLeaves(v, [...path, k], out);
    });
  }
}


function updateByPath(root: SiteContentData, path: string[], raw: string, isNumber: boolean): SiteContentData {
  const next = { ...root } as SiteContentData;
  let source: unknown = root;
  let target: unknown = next;
  for (let i = 0; i < path.length - 1; i++) {
    const key = path[i] as string;
    const sourceChild = (source as Record<string, unknown>)[key];
    const targetChild = Array.isArray(sourceChild) ? [...sourceChild] : { ...(sourceChild as Record<string, unknown>) };
    (target as Record<string, unknown>)[key] = targetChild;
    source = sourceChild;
    target = targetChild;
  }
  const last = path[path.length - 1] as string;
  (target as Record<string, unknown>)[last] = isNumber ? Number(raw) : raw;
  return next;
}

function leafLabel(path: string[]): string {
  const answerIndex = path.lastIndexOf("answers");
  if (answerIndex >= 0 && /^\d+$/.test(path[answerIndex + 1] ?? "")) {
    const option = Number(path[answerIndex + 1]) + 1;
    const before = path.slice(0, answerIndex).map((seg) => /^\d+$/.test(seg) ? "#" + String(Number(seg) + 1) : KEY_LABELS[seg] ?? seg);
    return [...before, `Option ${option}`].join(" · ");
  }
  return path
    .map((seg) => {
      if (/^\d+$/.test(seg)) return "#" + String(Number(seg) + 1);
      return KEY_LABELS[seg] ?? seg.replace(/([a-z])([A-Z])/g, "$1 $2");
    })
    .join(" · ");
}
function getByPath(root: unknown, path: string[]): unknown {
  return path.reduce<unknown>((value, key) => value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined, root);
}

function setByPath(rootObj: SiteContentData, path: string[], raw: string, isNumber: boolean) {
  let cur: unknown = rootObj;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = path[i] as string;
    if (typeof cur !== "object" || cur === null) return;
    cur = (cur as Record<string, unknown>)[seg];
  }
  if (typeof cur !== "object" || cur === null) return;
  const last = path[path.length - 1] as string;
  (cur as Record<string, unknown>)[last] = isNumber ? Number(raw) : raw;
}

export default function ContentEditor() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [notSetUp, setNotSetUp] = useState(false);
  const [draft, setDraft] = useState<SiteContentData | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [triviaConnected, setTriviaConnected] = useState(false);
  const [triviaPassword, setTriviaPassword] = useState("");
  const [triviaConnecting, setTriviaConnecting] = useState(false);

  async function tryPassword(pw: string): Promise<boolean> {
    const res = await verifyPassword({ data: { password: pw } });
    if (!res.configured) {
      setNotSetUp(true);
      setMessage("The editor is not switched on yet — no password has been set.");
      return false;
    }
    if (res.locked) {
      setMessage("Too many wrong tries — wait a minute and try again.");
      return false;
    }
    if (!res.ok) {
      setMessage("Wrong password.");
      return false;
    }
    sessionStorage.setItem(SESSION_KEY, pw);
    setPassword(pw);
    setTriviaPassword(pw);
    setAuthed(true);
    setMessage("");
    const current = await getEditorContent();
    try {
      const triviaResponse = await fetch("https://triviaoscar.rork.app/api/editor-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get", password: pw }),
      });
      const triviaResult = await triviaResponse.json() as { ok?: boolean; content?: Record<string, unknown>; error?: string };
      if (triviaResponse.ok && triviaResult.ok && triviaResult.content) {
        current.triviaContent = triviaResult.content as SiteContentData["triviaContent"];
        setTriviaConnected(true);
      } else {
        setTriviaConnected(false);
        setMessage("Main editor opened. Oscar’s Trivia could not be connected using this password: " + (triviaResult.error ?? "check its editor password/configuration."));
      }
    } catch {
      setTriviaConnected(false);
      setMessage("Main editor opened, but Oscar’s Trivia could not be reached. Its wording is not loaded.");
    }
    setDraft(current);
    return true;
  }

  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored) void tryPassword(stored);
    // Runs once on your device only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await tryPassword(password);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function connectTrivia(savedPassword?: string) {
    const pw = (savedPassword ?? triviaPassword).trim();
    if (!pw) return;
    setTriviaConnecting(true);
    try {
      const response = await fetch("https://triviaoscar.rork.app/api/editor-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get", password: pw }),
      });
      const result = await response.json() as { ok?: boolean; content?: Record<string, unknown>; error?: string };
      if (response.ok && result.ok && result.content) {
        setDraft((current) => current ? { ...current, triviaContent: result.content as SiteContentData["triviaContent"] } : current);
        sessionStorage.setItem(TRIVIA_SESSION_KEY, pw);
        setTriviaConnected(true);
        setMessage("Oscar’s Trivia is connected. Its wording is now loaded into this editor.");
      } else {
        sessionStorage.removeItem(TRIVIA_SESSION_KEY);
        setTriviaConnected(false);
        setMessage("Oscar’s Trivia did not accept that password: " + (result.error ?? "check the password and try again."));
      }
    } catch {
      sessionStorage.removeItem(TRIVIA_SESSION_KEY);
      setTriviaConnected(false);
      setMessage("Oscar’s Trivia could not be reached. Its editor API may not be deployed yet.");
    } finally {
      setTriviaConnecting(false);
    }
  }

  async function onSave() {
    if (!draft) return;
    setBusy(true);
    try {
      const res = await saveContent({ data: { password, content: draft } });
      if (!res.ok) {
        setMessage("Main website not saved: " + res.error);
        return;
      }
      if (!triviaConnected) {
        setMessage("Main website saved. Oscar’s Trivia was not connected, so its changes were not saved.");
        return;
      }
      const triviaResponse = await fetch("https://triviaoscar.rork.app/api/editor-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", password: triviaPassword || password, content: draft.triviaContent }),
      });
      const triviaResult = await triviaResponse.json() as { ok?: boolean; error?: string };
      setMessage(triviaResponse.ok && triviaResult.ok
        ? "Saved — main website and Oscar’s Trivia wording have both been updated."
        : "Main website saved, but Oscar’s Trivia was not saved: " + (triviaResult.error ?? "connection error."));
    } finally {
      setBusy(false);
    }
  }

  async function onReset() {
    if (!window.confirm("Put all the wording back to the original? Your edits will be removed.")) return;
    setBusy(true);
    try {
      const res = await resetContent({ data: { password } });
      if (res.ok) {
        const nextDraft = await getEditorContent();
        let triviaReset = true;
        if (triviaConnected) {
          const triviaResponse = await fetch("https://triviaoscar.rork.app/api/editor-content", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "reset", password: triviaPassword || password }),
          });
          const triviaResult = await triviaResponse.json() as { ok?: boolean; error?: string };
          triviaReset = triviaResponse.ok && triviaResult.ok === true;
          nextDraft.triviaContent = triviaReset
            ? (triviaResult as { content?: SiteContentData["triviaContent"] }).content ?? {}
            : draft?.triviaContent ?? {};
        }
        setDraft(nextDraft);
        setMessage(triviaConnected && !triviaReset
          ? "The main website was reset, but Oscar’s Trivia could not be reset: check its connection and try again."
          : triviaConnected ? "Both sites have been restored to their original wording and question banks." : "The main website has been restored. Connect Oscar’s Trivia to reset its content too.");
      } else {
        setMessage("Not reset: " + res.error);
      }
    } finally {
      setBusy(false);
    }
  }

  function onSignOut() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(TRIVIA_SESSION_KEY);
    setPassword("");
    setTriviaPassword("");
    setTriviaConnected(false);
    setAuthed(false);
    setDraft(null);
    setMessage("");
  }

  // Defer the expensive 5,600-question index while the user is typing.
  const deferredDraft = useDeferredValue(draft);
  const deferredSearch = useDeferredValue(search);

  const sections = useMemo(() => {
    const specs = Object.keys(deferredDraft ?? {}).flatMap((key) => {
      if (key === "triviaContent" && deferredDraft?.triviaContent && typeof deferredDraft.triviaContent === "object") {
        return Object.keys(deferredDraft.triviaContent).map((subkey) => ({ key: key + "." + subkey, path: [key, subkey] }));
      }
      if (key === "examRaceQuestionBanks" && deferredDraft?.examRaceQuestionBanks && typeof deferredDraft.examRaceQuestionBanks === "object") {
        return Object.keys(deferredDraft.examRaceQuestionBanks).map((subkey) => ({ key: key + "." + subkey, path: [key, subkey] }));
      }
      return [{ key, path: [key] }];
    });
    const searching = Boolean(deferredSearch.trim());
    return specs.map(({ key, path }) => {
      const defaultExpanded = key !== "triviaContent.questionBank"
        && !key.startsWith("examRaceQuestionBanks.")
        && key !== "examRaceGeneralQuestions";
      const isExpanded = expanded[key] ?? (searching ? true : defaultExpanded);
      const shouldIndex = searching || isExpanded;
      const leaves: Leaf[] = [];
      if (shouldIndex && deferredDraft) collectLeaves(getByPath(deferredDraft, path), path, leaves);
      const title = SECTION_TITLES[key] ?? (path[0] === "examRaceQuestionBanks"
        ? "Exam Race — " + path[1].split("-").map((part) => ["gcse", "aqa", "ocr", "wjec"].includes(part.toLowerCase()) ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1)).join(" ")
        : path.length > 1
          ? "Oscar’s Trivia — " + path[1].replace(/([a-z])([A-Z])/g, "$1 $2")
          : key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()));
      const filtered = searching
        ? leaves.filter((leaf) => `${title} ${leafLabel(leaf.path.slice(path.length))} ${leaf.text}`.toLowerCase().includes(deferredSearch.toLowerCase()))
        : leaves;
      return { key, path, title, leaves: filtered, total: leaves.length, isExpanded };
    }).filter((section) => !searching || section.leaves.length > 0);
  }, [deferredDraft, deferredSearch, expanded]);

  if (!authed) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-[#10243E] px-4 font-sans">
        <form onSubmit={onLogin} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
          <p className="flex items-center gap-2 text-lg font-bold text-[#10243E]"><Lock className="h-5 w-5" /> Site editor</p>
          <p className="mt-2 text-sm leading-relaxed text-[#5C6B82]">
            {notSetUp
              ? "This editor has not been switched on yet. Nothing here needs fixing — the public site works as normal."
              : "Private page for the site owner. Enter your password to edit the site's wording and numbers."}
          </p>
          {!notSetUp && (
            <>
              <label className="mt-4 block text-sm font-medium text-[#3D4A5E]" htmlFor="edit-password">Password</label>
              <input
                id="edit-password" type="password" value={password} autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D9DEE6] px-3 py-2.5 text-[#10243E] outline-none focus:border-[#0E7C7B]"
              />
              <button type="submit" disabled={busy || password.length === 0} className="mt-4 w-full rounded-full bg-[#10243E] py-2.5 font-semibold text-white transition hover:bg-[#1B3658] disabled:opacity-50">
                {busy ? "Checking…" : "Open the editor"}
              </button>
            </>
          )}
          {message && <p className="mt-3 text-sm text-[#B3261E]" role="status">{message}</p>}
        </form>
      </div>
    );
  }



  return (
    <div className="min-h-[100dvh] bg-[#F6F7F9] font-sans text-[#1B2A3F]">
      <header className="bg-[#10243E] text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <p className="font-bold">Site editor <span className="ml-2 text-sm font-normal text-[#8FA3BC]">only you can see this page</span></p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <a href="/" className="inline-flex items-center gap-1.5 rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]"><ArrowLeft className="h-4 w-4" /> Main page</a>
            <a href="/bank-review" className="rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]">Bank review</a>
            <button type="button" onClick={onSignOut} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-[#10243E] transition hover:bg-[#E8EDF3]"><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <p className="leading-relaxed text-[#3D4A5E]">
          Edit registered wording and figures across the main website, Exam Race, bank review and Oscar’s Trivia. New registered content fields appear automatically. Both apps keep their existing content stores. If they use different passwords, enter the Oscar’s Trivia password below to connect it.
        </p>
        <p className="mt-3 text-xs font-medium text-[#71809A]" role="status">Oscar’s Trivia connection: {triviaConnected ? "connected" : "not connected — check password and deployment"}</p>
        {!triviaConnected && (
          <div className="mt-4 flex flex-wrap items-end gap-3 rounded-2xl border border-[#D9DEE6] bg-white p-4">
            <div className="min-w-[220px] flex-1">
              <label htmlFor="trivia-editor-password" className="block text-sm font-semibold text-[#10243E]">Oscar’s Trivia editor password</label>
              <input id="trivia-editor-password" type="password" autoComplete="current-password" value={triviaPassword}
                onChange={(e) => setTriviaPassword(e.target.value)}
                placeholder="Use the same password or its separate password"
                className="mt-1.5 w-full rounded-xl border border-[#D9DEE6] px-3 py-2.5 outline-none focus:border-[#0E7C7B]" />
            </div>
            <button type="button" onClick={() => void connectTrivia()} disabled={busy || triviaConnecting || !triviaPassword.trim()}
              className="rounded-full bg-[#10243E] px-5 py-2.5 font-semibold text-white disabled:opacity-50">
              {triviaConnecting ? "Connecting…" : "Connect Oscar’s Trivia"}
            </button>
          </div>
        )}
        {message && <p className="mt-4 rounded-xl bg-[#E9F4F3] px-4 py-3 text-sm font-medium text-[#0B4F4E]" role="status">{message}</p>}

        {draft && (
          <div className="mt-6 rounded-2xl border border-[#D9DEE6] bg-white p-4">
            <label htmlFor="editor-search" className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#10243E]"><Search className="h-4 w-4" /> Search every editable field</label>
            <input id="editor-search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search wording, headings, figures…" className="w-full rounded-xl border border-[#D9DEE6] px-4 py-3 outline-none focus:border-[#0E7C7B]" />
            <p className="mt-2 text-xs text-[#71809A]">Showing {sections.reduce((sum, section) => sum + section.leaves.length, 0)} matching fields across {sections.length} sections.</p>
          </div>
        )}

        {draft && sections.map(({ key, path, title, leaves, total, isExpanded }) => (
          <section key={key} className="mt-5 overflow-hidden rounded-2xl border border-[#D9DEE6] bg-white">
            <button type="button" onClick={() => setExpanded((prev) => ({ ...prev, [key]: !(prev[key] ?? (search.trim() ? true : key !== "triviaContent.questionBank" && !key.startsWith("examRaceQuestionBanks.") && key !== "examRaceGeneralQuestions")) }))} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC]">
              <span><span className="block font-bold text-[#10243E]">{title}</span><span className="mt-1 block text-xs text-[#71809A]">{search ? `${leaves.length} matching` : isExpanded ? `${total} editable fields` : "Expand to load editable fields"}</span></span>
              {isExpanded ? <ChevronDown className="h-5 w-5 shrink-0" /> : <ChevronRight className="h-5 w-5 shrink-0" />}
            </button>
            {isExpanded && <div className="space-y-4 border-t border-[#E7EBF0] p-5">
              {leaves.map((leaf) => {
                const label = leafLabel(leaf.path.slice(path.length));
                const id = leaf.path.join(".");
                const currentValue = getByPath(draft, leaf.path);
                const currentText = String(currentValue ?? "");
                const long = !leaf.isNumber && currentText.length > 90;
                const answerIndexField = ["answer", "correct", "correctAnswerIndex"].includes(leaf.path[leaf.path.length - 1] ?? "");
                return (
                  <div key={id}>
                    <label htmlFor={"f-" + id} className="text-sm font-medium text-[#3D4A5E]">{label}</label>
                    {leaf.isNumber ? (
                      <input
                        id={"f-" + id} type="number" min={answerIndexField ? 0 : undefined} max={answerIndexField ? 3 : undefined} step={answerIndexField ? 1 : "any"} value={currentText}
                        onChange={(e) => { setDraft((current) => current ? updateByPath(current, leaf.path, e.target.value, true) : current); }}
                        className="mt-1 w-full rounded-xl border border-[#D9DEE6] px-3 py-2 outline-none focus:border-[#0E7C7B]"
                      />
                    ) : long ? (
                      <textarea
                        id={"f-" + id} rows={4} value={currentText}
                        onChange={(e) => { setDraft((current) => current ? updateByPath(current, leaf.path, e.target.value, false) : current); }}
                        className="mt-1 w-full rounded-xl border border-[#D9DEE6] px-3 py-2 leading-relaxed outline-none focus:border-[#0E7C7B]"
                      />
                    ) : (
                      <input
                        id={"f-" + id} type="text" value={currentText}
                        onChange={(e) => { setDraft((current) => current ? updateByPath(current, leaf.path, e.target.value, false) : current); }}
                        className="mt-1 w-full rounded-xl border border-[#D9DEE6] px-3 py-2 outline-none focus:border-[#0E7C7B]"
                      />
                    )}
                  </div>
                );
              })}
            </div>}
          </section>
        ))}
        {draft && sections.length === 0 && <p className="mt-6 rounded-xl bg-white p-5 text-sm text-[#71809A]">No editable fields match that search.</p>}

        <div className="sticky bottom-4 mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-[#D9DEE6] bg-white p-4 shadow-lg">
          <button type="button" onClick={() => void onSave()} disabled={busy || !draft} className="inline-flex items-center gap-2 rounded-full bg-[#0E7C7B] px-5 py-2.5 font-semibold text-white transition hover:bg-[#0B6564] disabled:opacity-50">
            <Save className="h-4 w-4" /> {busy ? "Working…" : "Save changes"}
          </button>
          <button type="button" onClick={() => void onReset()} disabled={busy} className="inline-flex items-center gap-2 rounded-full border border-[#D9DEE6] px-5 py-2.5 font-semibold text-[#10243E] transition hover:border-[#10243E] disabled:opacity-50">
            <RotateCcw className="h-4 w-4" /> Back to original wording
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#71809A]">
          Numbers in the charts come from the “chart numbers” section. The comparison table is edited separately, so keep its figures in line with the charts.
        </p>
      </main>
    </div>
  );
}
