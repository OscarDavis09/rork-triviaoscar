import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Lock, RotateCcw, Save, LogOut, Search, ChevronDown, ChevronRight } from "lucide-react";

import { DEFAULT_CONTENT, type SiteContentData } from "@/lib/content";
import { getContent, resetContent, saveContent, verifyPassword } from "@/lib/content.functions";

const SESSION_KEY = "oi-trivia-edit-password";

const SECTION_TITLES: Record<string, string> = {
  gameTitle: "Game \u2014 title at the top",
  dailyTitle: "Game \u2014 Daily Challenge heading (one line per row)",
  dailyButtonText: "Game \u2014 Daily Challenge button",
  dailyDoneText: "Game \u2014 text after your daily score",
  categoriesHeading: "Game \u2014 categories heading",
  categoriesHint: "Game \u2014 line under the categories",
  footerLine: "Game \u2014 line above “About” (the question count follows it)",
  aboutHeading: "Game \u2014 “About” heading",
  aboutPara1: "Game \u2014 About paragraph (before the question count)",
  aboutPara2: "Game \u2014 About paragraph (after the question count)",
  howHeading: "Game \u2014 “How to play” heading",
  howPara: "Game \u2014 How to play paragraph",
  progressHeading: "Game \u2014 Progress heading",
  progressPara: "Game \u2014 Progress paragraph",
  gameCopy: "Game — gameplay buttons, tabs, stats, awards and rankings",
  gameData: "Game — categories, game modes and achievement names/descriptions",
  questionBank: "Question bank — every question, answer option and explanation",
};

const KEY_LABELS: Record<string, string> = {
  stb: "Secure Trust",
  mtro: "Metro Bank",
  arbb: "Arbuthnot",
  nim: "Net interest margin chart",
  cir: "Cost-to-income chart",
  cet1: "CET1 chart",
  label: "Label",
  value: "Value",
  sub: "Note underneath",
  title: "Heading",
  short: "Short label",
  rules: "Mode rules",
  detail: "Description",
  text: "Question text",
  answers: "Answer options",
  explanation: "Explanation",
  difficulty: "Difficulty",
  category: "Category",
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
      collectLeaves(v, [...path, k], out);
    });
  }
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
    setAuthed(true);
    setMessage("");
    const current = await getContent();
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

  async function onSave() {
    if (!draft) return;
    setBusy(true);
    try {
      const res = await saveContent({ data: { password, content: draft } });
      setMessage(res.ok ? "Saved — the live site now shows your changes." : "Not saved: " + res.error);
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
        setDraft(await getContent());
        setMessage("Back to the original wording.");
      } else {
        setMessage("Not reset: " + res.error);
      }
    } finally {
      setBusy(false);
    }
  }

  function onSignOut() {
    sessionStorage.removeItem(SESSION_KEY);
    setPassword("");
    setAuthed(false);
    setDraft(null);
    setMessage("");
  }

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

  const sections = useMemo(() => Object.keys(DEFAULT_CONTENT).map((key) => {
    const leaves: Leaf[] = [];
    if (draft) collectLeaves(draft[key as keyof SiteContentData], [key], leaves);
    const title = SECTION_TITLES[key] ?? key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
    const filtered = search.trim()
      ? leaves.filter((leaf) => `${title} ${leafLabel(leaf.path.slice(1))} ${leaf.text}`.toLowerCase().includes(search.toLowerCase()))
      : leaves;
    return { key, title, leaves: filtered, total: leaves.length };
  }).filter((section) => section.leaves.length > 0), [draft, search]);

  return (
    <div className="min-h-[100dvh] bg-[#F6F7F9] font-sans text-[#1B2A3F]">
      <header className="bg-[#10243E] text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <p className="font-bold">Site editor <span className="ml-2 text-sm font-normal text-[#8FA3BC]">only you can see this page</span></p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <a href="https://oscarinteractive.com/" className="inline-flex items-center gap-1.5 rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]"><ArrowLeft className="h-4 w-4" /> Main page</a>
            <a href="https://oscarinteractive.com/edit" className="rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]">Unified editor</a>
            <a href="/" className="rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]">Trivia game</a>
            <button type="button" onClick={onSignOut} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-[#10243E] transition hover:bg-[#E8EDF3]"><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <p className="leading-relaxed text-[#3D4A5E]">
          Change any wording or number below, then press <strong>Save changes</strong>. The live site updates straight away.
          Tip: save your edits, then open the page you changed in another tab to check it looks right.
        </p>
        {message && <p className="mt-4 rounded-xl bg-[#E9F4F3] px-4 py-3 text-sm font-medium text-[#0B4F4E]" role="status">{message}</p>}

        {draft && (
          <div className="mt-6 rounded-2xl border border-[#D9DEE6] bg-white p-4">
            <label htmlFor="editor-search" className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#10243E]"><Search className="h-4 w-4" /> Search every editable field</label>
            <input id="editor-search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search wording, headings, figures…" className="w-full rounded-xl border border-[#D9DEE6] px-4 py-3 outline-none focus:border-[#0E7C7B]" />
            <p className="mt-2 text-xs text-[#71809A]">Showing {sections.reduce((sum, section) => sum + section.leaves.length, 0)} matching fields across {sections.length} sections.</p>
          </div>
        )}

        {draft && sections.map(({ key, title, leaves, total }) => (
          <section key={key} className="mt-5 overflow-hidden rounded-2xl border border-[#D9DEE6] bg-white">
            <button type="button" onClick={() => setExpanded((prev) => ({ ...prev, [key]: !(prev[key] ?? (search.trim() ? true : key !== "questionBank")) }))} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC]">
              <span><span className="block font-bold text-[#10243E]">{title}</span><span className="mt-1 block text-xs text-[#71809A]">{search ? `${leaves.length} matching` : `${total} editable fields`}</span></span>
              {(expanded[key] ?? (search.trim() ? true : key !== "questionBank")) ? <ChevronDown className="h-5 w-5 shrink-0" /> : <ChevronRight className="h-5 w-5 shrink-0" />}
            </button>
            {(expanded[key] ?? !search.trim()) && <div className="space-y-4 border-t border-[#E7EBF0] p-5">
              {leaves.map((leaf) => {
                const label = leafLabel(leaf.path.slice(1));
                const id = leaf.path.join(".");
                const long = !leaf.isNumber && leaf.text.length > 90;
                return (
                  <div key={id}>
                    <label htmlFor={"f-" + id} className="text-sm font-medium text-[#3D4A5E]">{label}</label>
                    {leaf.isNumber ? (
                      <input
                        id={"f-" + id} type="number" step="any" value={leaf.text}
                        onChange={(e) => { const next = structuredClone(draft); setByPath(next, leaf.path, e.target.value, true); setDraft(next); }}
                        className="mt-1 w-full rounded-xl border border-[#D9DEE6] px-3 py-2 outline-none focus:border-[#0E7C7B]"
                      />
                    ) : long ? (
                      <textarea
                        id={"f-" + id} rows={4} value={leaf.text}
                        onChange={(e) => { const next = structuredClone(draft); setByPath(next, leaf.path, e.target.value, false); setDraft(next); }}
                        className="mt-1 w-full rounded-xl border border-[#D9DEE6] px-3 py-2 leading-relaxed outline-none focus:border-[#0E7C7B]"
                      />
                    ) : (
                      <input
                        id={"f-" + id} type="text" value={leaf.text}
                        onChange={(e) => { const next = structuredClone(draft); setByPath(next, leaf.path, e.target.value, false); setDraft(next); }}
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
          The unified editor at oscarinteractive.com/edit lets you edit Trivia questions, answer options and explanations alongside the rest of the website. This page remains available as a legacy editor.
        </p>
      </main>
    </div>
  );
}
