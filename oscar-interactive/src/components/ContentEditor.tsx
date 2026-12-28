import { useEffect, useState } from "react";
import { ArrowLeft, Lock, RotateCcw, Save, LogOut } from "lucide-react";

import { DEFAULT_CONTENT, type SiteContentData } from "@/lib/content";
import { getContent, resetContent, saveContent, verifyPassword } from "@/lib/content.functions";

const SESSION_KEY = "oi-edit-password";

const SECTION_TITLES: Record<string, string> = {
  hubTriviaSummary: "Main page — Oscar’s Trivia box summary",
  hubExamRaceSummary: "Main page — Exam Race box summary",
  examRaceCopy: "Exam Race — in-game wording",
  hubBankSummary: "Main page — Bank review box summary",
  homeHeroIntro: "Main page — big intro under the heading",
  homeProjectsIntro: "Main page — line above the project boxes",
  comingSoonText: "Main page — “The next project” box text",
  aboutPara1: "Main page — About paragraph 1",
  aboutPara2Before: "Main page — About paragraph 2 (before the Oscar’s Trivia link)",
  aboutPara2After: "Main page — About paragraph 2 (after the Oscar’s Trivia link)",
  aboutBankBefore: "Main page — About bank paragraph (before the bank review link)",
  aboutBankAfter: "Main page — About bank paragraph (after the bank review link)",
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
    Object.entries(value).forEach(([k, v]) => collectLeaves(v, [...path, k], out));
  }
}

function leafLabel(path: string[]): string {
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

  const sections = Object.keys(DEFAULT_CONTENT).map((key) => {
    const leaves: Leaf[] = [];
    if (draft) collectLeaves(draft[key as keyof SiteContentData], [key], leaves);
    return { key, leaves };
  });

  return (
    <div className="min-h-[100dvh] bg-[#F6F7F9] font-sans text-[#1B2A3F]">
      <header className="bg-[#10243E] text-white">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <p className="font-bold">Site editor <span className="ml-2 text-sm font-normal text-[#8FA3BC]">only you can see this page</span></p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <a href="/" className="inline-flex items-center gap-1.5 rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]"><ArrowLeft className="h-4 w-4" /> Main page</a>
            <a href="/bank-review" className="rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]">Bank review</a>
            <a href="https://triviaoscar.rork.app/edit" className="rounded-full border border-white/35 px-3 py-1.5 font-semibold transition hover:bg-white hover:text-[#10243E]">Oscar’s Trivia wording</a>
            <button type="button" onClick={onSignOut} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-[#10243E] transition hover:bg-[#E8EDF3]"><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <p className="leading-relaxed text-[#3D4A5E]">
          Change the homepage, bank review and Exam Race wording below, then press <strong>Save changes</strong>. For the separate Oscar’s Trivia game, use the “Oscar’s Trivia wording” link above; it opens its private editor.
          Tip: save your edits, then open the page you changed in another tab to check it looks right.
        </p>
        {message && <p className="mt-4 rounded-xl bg-[#E9F4F3] px-4 py-3 text-sm font-medium text-[#0B4F4E]" role="status">{message}</p>}

        {draft && sections.map(({ key, leaves }) => (
          <section key={key} className="mt-8 rounded-2xl border border-[#D9DEE6] bg-white p-5">
            <h2 className="font-bold text-[#10243E]">{SECTION_TITLES[key] ?? key}</h2>
            <div className="mt-4 space-y-4">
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
            </div>
          </section>
        ))}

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
